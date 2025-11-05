# FC Paradiso - Sito Ufficiale

Sito web ufficiale della squadra di calcio FC Paradiso, costruito con Next.js 14, React e Tailwind CSS.

## 🚀 Deploy su Vercel

Questo progetto è ottimizzato per il deploy su Vercel:

1. Fai il push del codice su GitHub
2. Importa il progetto su [Vercel](https://vercel.com)
3. Vercel rileverà automaticamente Next.js e configurerà il build

Oppure usa il Vercel CLI:

```bash
npm install -g vercel
vercel
```

## 🛠️ Sviluppo Locale

```bash
# Installa le dipendenze
npm install

# Avvia il server di sviluppo
npm run dev

# Build per produzione
npm run build

# Avvia il server di produzione
npm start
```

Apri [http://localhost:3000](http://localhost:3000) nel browser.

## 📁 Struttura del Progetto

```
fc-paradiso/
├── app/                    # App Router di Next.js
│   ├── page.tsx           # Home page
│   ├── squadra/           # Pagina rosa giocatori
│   ├── calendario/        # Pagina calendario partite
│   ├── classifica/        # Pagina classifica
│   ├── contatti/          # Pagina contatti
│   ├── layout.tsx         # Layout principale
│   └── globals.css        # Stili globali
├── components/            # Componenti React riutilizzabili
│   ├── Navigation.tsx     # Barra di navigazione
│   ├── Footer.tsx         # Footer
│   ├── Hero.tsx           # Sezione hero
│   ├── NextMatch.tsx      # Prossima partita
│   ├── Stats.tsx          # Statistiche
│   └── Squad.tsx          # Anteprima squadra
└── public/                # File statici
```

## 🎨 Caratteristiche

- ✅ Design moderno e responsive
- ✅ Navigazione mobile-friendly
- ✅ Pagine per squadra, calendario, classifica e contatti
- ✅ Animazioni e transizioni fluide
- ✅ Ottimizzato per SEO
- ✅ Pronto per il deploy su Vercel

## 🎯 Tecnologie

- **Next.js 14** - Framework React con App Router
- **React 19** - Libreria UI
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling utility-first
- **Vercel** - Hosting e deploy

## 📝 Personalizzazione

Per personalizzare il sito:

1. Modifica i colori in `tailwind.config.ts`
2. Aggiorna i dati dei giocatori nelle pagine
3. Sostituisci il logo e le immagini in `public/`
4. Modifica i contenuti nelle pagine in `app/`

## 📄 Licenza

Questo progetto è stato creato per FC Paradiso.
