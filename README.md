# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.



_________________________________________________________________


## Egne utvidelser

Denne appen startet som oppgaven «React Oppgave 3: useContext()» (teksten over). Etter innlevering har jeg videreutviklet den for å gjøre den mer fullstendig og personlig, og for å ha den i porteføljen min. Alt over denne streken er den opprinnelige oppgaven. Alt under er mine egne endringer og tillegg. Commit-historikken viser hvert steg.

### Utseende og tema

- **Fantasitema:** lys modus viser en forheksende skog, mørk modus viser den samme skogen i en skummel versjon (slottet, enhjørningen og feene blir et hjemsøkt slott, en varulv og vampyrer). Elementene ligger på samme plass i begge bildene, så temaet byttes uten at komposisjonen endrer seg.
- **Bryter for tema:** knappen «Bytt tema» er erstattet av en bryter merket «MODUS» med sol og måne. Den er fortsatt en ekte `<button>` (med `role="switch"`), så den fungerer med tastatur og skjermleser.
- **Halvgjennomsiktige bokser** med egne farger for hvert tema, slik at teksten er lett å lese over bakgrunnsbildet.
- **Fast topplinje** med temabryteren og en knapp for å skjule og vise listen, slik at bildet kan sees uten forstyrrelser.

### Funksjoner

- **Lagring:** oppgavene og valgt tema lagres i `localStorage` med en egen hook, `useLocalStorage`, og er der også etter at nettleseren er lukket. Hooken tåler ødelagte data (`try`/`catch`).
- **Legg til:** med Enter eller med «+»-knappen.
- **Rediger:** blyantknappen åpner redigering på samme rad. Enter lagrer og Esc avbryter.
- **Filter:** nedtrekksmeny med Alle, Aktive, Fullførte og Forfalt. «Fjern fullførte» vises bare når minst én oppgave er krysset av.
- **Frister:** dato og valgfritt klokkeslett, som vises under teksten. Feltene for dato og tid vises bare når man klikker i tekstfeltet (`:focus-within`), både ved opprettelse og ved redigering. Plassen er reservert og feltene tones inn, slik at boksen ikke hopper (tilbakemelding fra læreren).
- **Automatisk sortering:** oppgaver med frist ligger øverst, med nærmeste frist først. Oppgaver uten frist ligger under, i den rekkefølgen man har valgt.
- **Forfalte oppgaver:** vises med klokkeikon og oransje dato. En egen hook, `useNow`, sjekker tiden hvert minutt, så en oppgave blir markert som forfalt mens siden er åpen. Fullførte oppgaver regnes aldri som forfalt.
- **Rekkefølge:** piler opp og ned vises når man velger en oppgave uten frist (og bare når filteret er «Alle»), fordi oppgaver med frist sorteres etter dato.
- **Fullførte oppgaver** blir strøket over og nedtonet.
- **Validering:** etter tilbakemelding fra læreren avviser både `addTodo` og `editTodo` i provideren tom tekst etter `trim()`, og første bokstav blir stor. Når man prøver å legge til en tom oppgave, vises en feilmelding direkte i tekstfeltet (oransje kant og teksten «Skriv noe først»). Den forsvinner når man begynner å skrive eller forlater skjemaet.

### Kodestruktur

- `context/`: `TodoContext`/`TodoProvider` og `ThemeContext`/`ThemeProvider`.
- `components/`: `AddTodo`, `TodoList`, `TodoItem`, `TodoToolbar` og `ThemeSwitcher`.
- `hooks/`: `useLocalStorage` og `useNow`.
- `utils/`: hjelpefunksjoner for datoer (`formatDue`, `getDueTimestamp` og `isTodoOverdue`).

Delt tilstand og handlinger går gjennom Context API, uten prop drilling. Den eneste propen er at `TodoItem` får selve oppgaven den skal vise.

### Teknologi

React, Vite, Context API, hooks (`useState`, `useEffect`, `useContext` og egne hooks), CSS (Flexbox, `:focus-within`) og GitHub Pages (`gh-pages`).

### Bilder

Bakgrunnsbildene er generert med AI (Gemini).