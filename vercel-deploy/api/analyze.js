import Anthropic from '@anthropic-ai/sdk';

export default async function handler(req, res) {
  // CORS headers
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');

  // Handle preflight
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { fileData, fileType, fileName, tipo } = req.body;

    if (!fileData || !fileType || !tipo) {
      return res.status(400).json({ 
        error: 'Parametri mancanti',
        details: 'fileData, fileType e tipo sono richiesti' 
      });
    }

    // Inizializza client Anthropic
    const apiKey = process.env.ANTHROPIC_API_KEY || req.body.apiKey;
    
    if (!apiKey) {
      return res.status(401).json({ 
        error: 'API key mancante',
        details: 'Configura ANTHROPIC_API_KEY nelle variabili d\'ambiente di Vercel'
      });
    }

    const anthropic = new Anthropic({ apiKey });

    // Prepara il prompt
    const prompt = tipo === 'fattura' 
      ? generaPromptFattura() 
      : generaPromptPreventivo();

    // Prepara il contenuto
    const content = [];

    // Aggiungi il file
    if (fileType === 'application/pdf') {
      content.push({
        type: "document",
        source: {
          type: "base64",
          media_type: "application/pdf",
          data: fileData
        }
      });
    } else if (fileType.startsWith('image/')) {
      content.push({
        type: "image",
        source: {
          type: "base64",
          media_type: fileType,
          data: fileData
        }
      });
    } else {
      content.push({
        type: "document",
        source: {
          type: "base64",
          media_type: fileType,
          data: fileData
        }
      });
    }

    content.push({
      type: "text",
      text: prompt
    });

    // Chiamata a Claude
    const message = await anthropic.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 4096,
      messages: [{
        role: "user",
        content: content
      }]
    });

    // Estrai il testo
    let testoRisposta = '';
    for (const block of message.content) {
      if (block.type === 'text') {
        testoRisposta += block.text;
      }
    }

    // Parse JSON
    let jsonText = testoRisposta.trim();
    jsonText = jsonText.replace(/```json/g, '').replace(/```/g, '').trim();
    
    const datiEstratti = JSON.parse(jsonText);

    // Risposta
    return res.status(200).json({
      success: true,
      data: datiEstratti,
      fileName: fileName
    });

  } catch (error) {
    console.error('Errore analisi:', error);
    return res.status(500).json({ 
      error: 'Errore durante l\'analisi',
      details: error.message,
      stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
}

function generaPromptFattura() {
  return `Analizza questa fattura ed estrai TUTTI i dati nel seguente formato JSON:

{
  "fornitore": "Nome completo fornitore/azienda",
  "data": "gg/mm/aaaa",
  "numero": "numero fattura",
  "imponibile": 0,
  "iva": 22,
  "totale": 0,
  "voci": [
    {
      "categoria": "opere",
      "sottocategoria": "STRUTTURA",
      "descrizione": "Descrizione completa della voce",
      "quantita": 0,
      "unita": "mq",
      "prezzo": 0
    }
  ]
}

IMPORTANTE:
- Estrai TUTTE le voci presenti nel documento
- categoria: scegli tra "opere", "servizi", "materiali", "altro"
- sottocategoria: scegli tra "STRUTTURA", "IMPIANTO ELETTRICO", "IMPIANTO IDRAULICO", "MURATURE", "PITTURE", "PAVIMENTI", "RIVESTIMENTI", "CARTONGESSO", "SERRAMENTI", "SCAVI", "ISOLAMENTO", "COPERTURE", "MASSETTI", "FINITURE", "URBANIZZAZIONE", "ALTRO"
- unita: scegli tra "mq", "mc", "ml", "kg", "corpo"
- Calcola imponibile e totale se non presenti

Rispondi SOLO con il JSON, senza testo aggiuntivo.`;
}

function generaPromptPreventivo() {
  return `Analizza questo preventivo ed estrai TUTTI i dati nel seguente formato JSON:

{
  "fornitore": "Nome completo fornitore/azienda",
  "data": "gg/mm/aaaa",
  "numero": "numero preventivo",
  "imponibile": 0,
  "iva": 22,
  "totale": 0,
  "voci": [
    {
      "categoria": "opere",
      "sottocategoria": "STRUTTURA",
      "descrizione": "Descrizione completa della lavorazione",
      "quantita": 0,
      "unita": "mq",
      "prezzo": 0
    }
  ]
}

IMPORTANTE:
- Estrai TUTTE le voci/lavorazioni presenti
- categoria: scegli tra "opere", "servizi", "materiali", "altro"
- sottocategoria: scegli tra "STRUTTURA", "IMPIANTO ELETTRICO", "IMPIANTO IDRAULICO", "MURATURE", "PITTURE", "PAVIMENTI", "RIVESTIMENTI", "CARTONGESSO", "SERRAMENTI", "SCAVI", "ISOLAMENTO", "COPERTURE", "MASSETTI", "FINITURE", "URBANIZZAZIONE", "ALTRO"
- unita: scegli tra "mq", "mc", "ml", "kg", "corpo"
- Calcola imponibile totale sommando tutte le voci

Rispondi SOLO con il JSON, senza testo aggiuntivo.`;
}
