# 🚀 GUIDA DEPLOYMENT - Passo per Passo

## 📋 Checklist Pre-Deploy

- [ ] Account GitHub creato
- [ ] Account Vercel creato  
- [ ] API Key Anthropic ottenuta
- [ ] File scaricati tutti

---

## STEP 1: Crea Repository GitHub

### 1.1 Vai su GitHub

```
https://github.com/new
```

### 1.2 Compila il form

- **Repository name**: `gestione-cantiere`
- **Description**: "Sistema gestione cantieri con AI"
- **Visibility**: Public (o Private se hai GitHub Pro)
- ✅ Add README file: NO (lo abbiamo già)
- Click **"Create repository"**

### 1.3 Copia l'URL del repository

Esempio: `https://github.com/tuo-username/gestione-cantiere.git`

---

## STEP 2: Carica i file

### OPZIONE A: Via Web (facile)

1. Nel repository appena creato, click **"uploading an existing file"**
2. Trascina TUTTI i file e cartelle:
   - Cartella `api/`
   - Cartella `public/`
   - File `package.json`
   - File `vercel.json`
   - File `README.md`
   - File `.gitignore`
3. Commit message: "Initial commit"
4. Click **"Commit changes"**

### OPZIONE B: Via Git (avanzato)

```bash
# Scarica questi file sul tuo PC
# Apri terminale nella cartella

git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/tuo-username/gestione-cantiere.git
git push -u origin main
```

---

## STEP 3: Deploy su Vercel

### 3.1 Accedi a Vercel

```
https://vercel.com/login
```

- Click **"Continue with GitHub"**
- Autorizza Vercel ad accedere a GitHub

### 3.2 Importa Repository

1. Click **"Add New..."** → **"Project"**
2. Trova `gestione-cantiere` nella lista
3. Click **"Import"**

### 3.3 Configura Environment Variables

⚠️ **IMPORTANTE - Non saltare questo step!**

1. Espandi **"Environment Variables"**
2. Aggiungi variabile:
   - **Name**: `ANTHROPIC_API_KEY`
   - **Value**: `sk-ant-api03-...` (la tua chiave)
3. **Non** spuntare "Add to all environments" (usa default)

### 3.4 Deploy

1. Click **"Deploy"**
2. Attendi 1-2 minuti
3. ✅ Quando vedi "🎉 Congratulations!", è pronto!

### 3.5 Visita il sito

Click **"Visit"** oppure vai su:
```
https://gestione-cantiere-[random].vercel.app
```

---

## STEP 4: Testa l'applicazione

### 4.1 Verifica caricamento

1. Il sito si apre correttamente?
2. Vedi l'intestazione "GESTIONE CANTIERE"?

✅ **SI** → Continua
❌ **NO** → Vedi Troubleshooting

### 4.2 Test Analisi AI

1. Click **"📤 Carica Fattura"**
2. Scegli un PDF di prova
3. Attendi 10-30 secondi
4. Dovresti vedere: "✅ ANALISI COMPLETATA!"

✅ **SI** → PERFETTO! Tutto funziona
❌ **NO** → Vedi Troubleshooting sotto

---

## 🐛 TROUBLESHOOTING

### Problema: Sito non si apre

**Causa**: Deploy fallito

**Soluzione**:
1. Vai su Vercel → Il tuo progetto
2. Tab "Deployments"
3. Click sull'ultimo deployment
4. Guarda i log di build
5. Cerca errori in rosso

### Problema: "API key mancante"

**Causa**: Environment variable non configurata

**Soluzione**:
1. Vercel → Il tuo progetto → **Settings**
2. **Environment Variables** (menu a sinistra)
3. Verifica che `ANTHROPIC_API_KEY` sia presente
4. Se manca, aggiungila
5. **Important**: Click **"Redeploy"** dopo aver aggiunto

### Problema: "Failed to fetch"

**Causa**: Backend API non raggiungibile

**Soluzione**:
1. Vercel → Il tuo progetto → **Functions**
2. Verifica che `/api/analyze` sia presente
3. Se manca, controlla che la cartella `api/` sia stata caricata
4. Ricarica i file mancanti

### Problema: "Crediti esauriti"

**Causa**: Hai finito i $5 gratis

**Soluzione**:
1. Vai su https://console.anthropic.com/settings/billing
2. Aggiungi carta di credito
3. Aggiungi crediti (minimo $5)

### Problema: Analisi lenta (>60 secondi)

**Causa**: File troppo grande

**Soluzione**:
- Riduci dimensione file (<5MB)
- Comprimi PDF prima di caricare
- Per file molto grandi, usa metodo manuale

---

## 🔄 AGGIORNAMENTI FUTURI

### Come aggiornare il sito

1. Modifica i file localmente
2. Carica su GitHub (push o upload web)
3. Vercel ricompila automaticamente! ⚡

---

## 🎉 COMPLETATO!

Il tuo sistema è ora **ONLINE e FUNZIONANTE**!

URL: `https://gestione-cantiere-[random].vercel.app`

### Prossimi passi:

1. ⭐ Salva l'URL nei preferiti
2. 📱 Aggiungi alla home screen del telefono
3. 🔗 Condividi con il team
4. 📊 Inizia a caricare documenti!

---

## 📞 Hai problemi?

1. Rileggi questa guida passo-passo
2. Controlla i log su Vercel
3. Verifica console del browser (F12)
4. Crea issue su GitHub con screenshot dell'errore

---

**Buon lavoro! 🏗️**
