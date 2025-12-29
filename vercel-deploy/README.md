# 🏗️ Gestione Cantiere - Sistema con AI

Sistema professionale di gestione cantieri edili con analisi automatica documenti tramite Claude AI.

## ✨ Caratteristiche

- 📊 **Gestione completa**: Pagamenti, Lavorazioni, Database, Costi, Ricavi
- 🤖 **Analisi AI automatica**: Estrazione dati da PDF, Excel, Word, Immagini
- 💾 **Storage locale**: Tutti i dati nel browser (localStorage)
- 📱 **Responsive**: Funziona su desktop, tablet e mobile
- 🔒 **Sicuro**: API key protetta lato server

## 🚀 Deploy su Vercel (GRATIS)

### 1️⃣ Prerequisiti

- Account GitHub (gratuito): https://github.com
- Account Vercel (gratuito): https://vercel.com
- API Key Anthropic (gratis $5): https://console.anthropic.com

### 2️⃣ Setup Repository

1. Vai su https://github.com/new
2. Nome repository: `gestione-cantiere`
3. Visibilità: Public o Private
4. Click "Create repository"

### 3️⃣ Carica il codice

```bash
# Clona questo progetto
git clone <url-del-tuo-repo>
cd gestione-cantiere

# Copia tutti i file da questa cartella
# (api/, public/, package.json, vercel.json)

# Commit e push
git add .
git commit -m "Initial commit"
git push origin main
```

### 4️⃣ Deploy su Vercel

1. Vai su https://vercel.com/new
2. Importa il repository GitHub
3. Click "Import"
4. **IMPORTANTE**: Aggiungi Environment Variable:
   - Name: `ANTHROPIC_API_KEY`
   - Value: la tua chiave da console.anthropic.com
5. Click "Deploy"

### 5️⃣ FATTO! 🎉

Il tuo sito sarà online su: `https://tuo-progetto.vercel.app`

## 🔑 Ottenere API Key Anthropic

1. Vai su https://console.anthropic.com
2. Crea account (gratis)
3. Vai su "API Keys"
4. Click "Create Key"
5. Copia la chiave (inizia con `sk-ant-...`)

💰 **Crediti gratis**: $5 (~100-250 analisi)

## 📖 Come usare

1. Apri il sito deployato
2. **Carica Fattura/Preventivo** → Scegli file
3. ⏳ Attendi analisi automatica (10-30 secondi)
4. ✅ Dati estratti e salvati automaticamente!

### Formati supportati

- 📄 **PDF** - Fatture, preventivi, computi
- 📊 **Excel** (.xlsx, .xls) - Listini, preventivi
- 📝 **Word** (.docx) - Documenti
- 🖼️ **Immagini** (.jpg, .png) - Foto di fatture

## 🛠️ Sviluppo Locale

```bash
# Installa dipendenze
npm install

# Avvia in locale
npm run dev

# Apri http://localhost:3000
```

### Environment Variables Locali

Crea file `.env.local`:

```
ANTHROPIC_API_KEY=sk-ant-api03-...
```

## 📁 Struttura Progetto

```
gestione-cantiere/
├── api/
│   └── analyze.js        # API serverless per analisi
├── public/
│   └── index.html        # Frontend completo
├── package.json          # Dipendenze
├── vercel.json          # Configurazione Vercel
└── README.md            # Questa guida
```

## 💡 Troubleshooting

### Errore "API key mancante"
→ Aggiungi `ANTHROPIC_API_KEY` su Vercel → Settings → Environment Variables

### Errore "Failed to fetch"
→ Verifica che il deploy sia completato su Vercel

### Errore "Crediti esauriti"
→ Aggiungi crediti su console.anthropic.com/settings/billing

## 📊 Costi

- **Vercel**: Gratis (100GB bandwidth/mese)
- **Anthropic API**: 
  - $5 gratis al signup
  - ~$0.02-0.05 per analisi
  - $5 = 100-250 file

## 🆘 Supporto

- Documentazione Vercel: https://vercel.com/docs
- Documentazione Anthropic: https://docs.anthropic.com
- GitHub Issues: [Crea issue sul repo]

## 📜 Licenza

MIT License - Usa liberamente per progetti personali e commerciali

---

Made with ❤️ and Claude AI
