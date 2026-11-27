# Il Mio Sito Professionale - Thomas

Sito web personale multi-pagina (HTML/CSS/JS vanilla) per presentare il profilo professionale di Thomas, sistemista e sviluppatore.

## Struttura

```
Il_mio_sito_presentativo/
├── index.html              # Home
├── about.html              # Chi sono
├── portfolio.html          # Portfolio progetti
├── contact.html            # Contatti
├── genera-fatture.html     # App: Generatore di Fatture
├── calendario.html         # App: Calendario Interattivo
├── style.css               # Stili
├── main.js                 # Interattività
├── CV_Thomas.pdf           # CV scaricabile
├── LNX_logo.png, logo_fattura.jpg, logo_calendario.png
├── FotoPersonaleQuadrata.jpg, FotoPersonaleRettangolare.jpg
└── README.md
```

## Come personalizzare

### Foto e immagini
Le immagini sono nella cartella principale. Sostituisci i file per personalizzare:
- `FotoPersonaleQuadrata.jpg` / `FotoPersonaleRettangolare.jpg` - foto profilo
- `LNX_logo.png` - logo LNX Technologies
- `logo_fattura.jpg` - logo Generatore di Fatture
- `logo_calendario.png` - logo Calendario

### CV
Il CV (PDF) è `CV_Thomas.pdf` nella cartella principale ed è scaricabile dal sito. Sostituiscilo con il tuo per aggiornarlo.

### App e progetti interattivi
- `genera-fatture.html` - Generatore di Fatture (generazione, stampa, XML SDI)
- `calendario.html` - Calendario Interattivo per Famiglie

### GitHub
Per aggiungere il link GitHub al Generatore di Fatture, inserisci l'URL nel campo `data-github` della card corrispondente in `portfolio.html`.

### Colori e stile
Le variabili CSS sono definite in `:root` dentro `style.css`. Cambia i valori di `--primary`, `--accent`, ecc. per personalizzare la palette.

## Funzionalità interattive
- Menu responsive con hamburger su mobile
- Animazioni fade-in allo scroll
- Barre competenze animate
- Filtro portfolio per categoria
- Modal dettaglio progetto
- Form di contatto con validazione
- Pulsante "torna su"

## Visualizzazione locale
Apri `index.html` nel browser, oppure servi la cartella con un server locale:

```bash
# Python
python -m http.server 8000

# Node (npx)
npx serve .
```

Poi visita `http://localhost:8000`.
