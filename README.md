# L'Italia a Tavola — Sistema Prenotazioni (Demo)

Sistema di prenotazione per la serata di gala **L'Italia a Tavola**, Piazza dei Signori — Vicenza, 16 settembre 2026.

Powered by **DHG Srl — Dimitri Hospitality Group**.

---

## Come pubblicare questa demo online (passo-passo)

Segui queste istruzioni per mettere la demo online e condividerla con il tuo gruppo operativo.
Tempo stimato: **30-40 minuti** al primo utilizzo, 5 minuti per le prossime pubblicazioni.

Alla fine avrai un link tipo `italia-a-tavola.vercel.app` da condividere su WhatsApp/email con chi vuoi.

---

### Passo 1 — Crea un account GitHub (se non ce l'hai)

GitHub è un servizio gratuito dove viene salvato il codice dell'app.

1. Vai su **https://github.com** e clicca **"Sign up"**
2. Inserisci la tua email, una password e scegli uno username (es. `demitri-dhg`)
3. Verifica l'email cliccando il link che ricevi

Fatto. Non ti servirà più aprire GitHub una volta fatto il setup.

---

### Passo 2 — Carica il progetto su GitHub

#### Metodo A — Il più semplice (via browser)

1. Una volta loggato su GitHub, clicca il **"+"** in alto a destra → **"New repository"**
2. Inserisci:
   - **Repository name**: `italia-a-tavola-demo`
   - Lascia **"Public"** selezionato
   - NON selezionare "Add a README file"
3. Clicca **"Create repository"**
4. Nella pagina successiva vedrai in alto una scritta **"uploading an existing file"** — cliccala
5. Trascina TUTTO il contenuto della cartella `italia-a-tavola-app` (non la cartella stessa, i file al suo interno!) dentro l'area di upload
   - Assicurati di trascinare: `src/`, `public/`, `package.json`, `vite.config.js`, `index.html`, `.gitignore`, `README.md`
   - NON caricare la cartella `node_modules/` — se c'è, va ignorata
6. In basso, nel campo "Commit changes", scrivi: `Primo caricamento app demo`
7. Clicca il bottone verde **"Commit changes"**

Il codice è ora su GitHub.

#### Metodo B — GitHub Desktop (se preferisci un'app grafica)

Se hai familiarità o preferisci, puoi scaricare [GitHub Desktop](https://desktop.github.com/) e usarlo per fare l'upload. Funziona allo stesso modo.

---

### Passo 3 — Pubblica l'app con Vercel

Vercel è il servizio (gratuito) che trasforma il codice in un sito web pubblico.

1. Vai su **https://vercel.com/signup**
2. Scegli **"Continue with GitHub"** — così Vercel si collega direttamente al tuo GitHub
3. Autorizza Vercel a leggere i tuoi repository (è sicuro)
4. Una volta dentro, clicca **"Add New... → Project"**
5. Nell'elenco dei tuoi repository cerca `italia-a-tavola-demo` e clicca **"Import"**
6. Nella schermata di configurazione:
   - **Framework Preset**: lascia `Vite` (si rileva da solo)
   - Tutto il resto: non toccare nulla
7. Clicca **"Deploy"**
8. Aspetta 1-2 minuti — vedrai un'animazione di costruzione

Alla fine comparirà una schermata di congratulazioni con il tuo URL pubblico, tipo:
```
https://italia-a-tavola-demo.vercel.app
```

**Questo è il link che puoi condividere con chiunque.**

---

### Passo 4 — Condividere la demo con il gruppo operativo

Copia il link `https://italia-a-tavola-demo.vercel.app` e mandalo via:

- **WhatsApp** al gruppo dei ristoratori
- **Email** alla tua mailing list interna
- **QR code** (generabile gratis su https://www.qr-code-generator.com se vuoi stamparlo)

Chiunque abbia il link può aprirlo da computer, tablet o smartphone — non serve registrarsi, scaricare nulla, fare login.

---

### Nota importante — Come funzionano i dati nella demo

Ogni persona che apre il link **vede il proprio elenco di prenotazioni**, salvato nel browser (localStorage). Questo è voluto: la demo serve a mostrare l'app, non a raccogliere dati reali condivisi.

Quando deciderete di passare all'evento vero, il tecnico sostituirà il localStorage con un database centrale (Supabase o Airtable) e tutti vedranno le stesse prenotazioni in tempo reale.

---

## Come provare la demo

Dal link pubblico trovi **tre bottoni**, uno per ogni ruolo:

### 1. Pagina Pubblica (il cliente)
Prenotazione come se fosse un visitatore qualunque. Compila cognome, email, telefono, numero persone → "pagamento" simulato → codice di conferma.

### 2. Area Ristoratori (accesso con password)
Credenziali di prova inserite nella stessa pagina di login. Test suggerito:
- Ristorante: **Dimitri Atelier**
- Password: **prioli**

Dentro: dashboard personale, inserimento nuova prenotazione, scelta tra "incasso al ristorante" o "invio link di pagamento".

### 3. Pannello Organizzatore
Dashboard completa con tutte le prenotazioni di tutti i canali, filtri, export CSV.

---

## Come aggiornare la demo in futuro

Se vuoi modificare qualcosa (testi, prezzi, aggiungere ristoranti), puoi:

1. Tornare su GitHub → cartella `src/App.jsx` → cliccare la matita per modificare direttamente online
2. Salvare le modifiche (commit)
3. Vercel rileva automaticamente il cambio e ripubblica l'app entro 1-2 minuti

Oppure chiedermi di preparare una nuova versione e ricaricarla.

---

## Struttura del progetto

```
italia-a-tavola-app/
├── package.json          Dipendenze e script
├── vite.config.js        Configurazione build
├── index.html            Pagina HTML principale
├── .gitignore            File da ignorare
├── README.md             Questa guida
├── public/
│   └── favicon.svg       Icona della pagina
└── src/
    ├── main.jsx          Punto di ingresso React
    └── App.jsx           L'intera applicazione
```

---

## Problemi comuni e come risolverli

**"Vercel mi dice errore durante il deploy"**
Verifica di aver caricato anche il file `package.json` su GitHub — è il file più importante.

**"Il link Vercel non si apre"**
Aspetta 2-3 minuti dopo il deploy, a volte ci mette un attimo. Se persiste, vai nella dashboard Vercel → progetto → "Deployments" → controlla se c'è un errore.

**"Ho fatto una modifica ma la demo non è cambiata"**
Dopo ogni modifica su GitHub, Vercel ripubblica automaticamente. Controlla la dashboard Vercel: se vedi "Building..." sta ancora lavorando, aspetta. Se vedi "Ready", l'aggiornamento è pubblicato — prova a fare Ctrl+F5 nel browser per forzare il ricaricamento.

---

## Passaggio alla produzione (post-demo)

Quando la demo viene approvata dal gruppo, per il go-live reale serviranno:

1. **Database centrale** (Supabase o Airtable) per sostituire localStorage
2. **Stripe** collegato per pagamenti veri con carta di credito
3. **Servizio email** (SendGrid o Resend) per conferme e link di pagamento
4. **Dominio personalizzato** (es. `italiaatavola.it` al posto di `.vercel.app`)
5. **Pagina legale** (termini, privacy, cookie policy)

Tempo stimato per trasformare la demo in produzione: 5-8 giorni di lavoro tecnico.

---

**Demitri Mattiello**
Dimitri Hospitality Group Srl
Altavilla Vicentina — Vicenza
