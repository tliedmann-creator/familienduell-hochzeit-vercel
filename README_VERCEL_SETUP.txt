FAMILIENDUELL HOCHZEIT – VERCEL READY

Diese Version ist für Vercel vorbereitet. Deine Firebase-Konfiguration ist bereits in public/config.js enthalten.

WICHTIG:
Firestore muss in Firebase aktiviert sein und diese Regeln brauchen gesetzt zu sein:

rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /games/{gameId}/responses/{docId} {
      allow create: if true;
      allow read: if true;
      allow update, delete: if false;
    }
  }
}

DEPLOY ÜBER VERCEL – OHNE TERMINAL:

1. ZIP entpacken.
2. Auf github.com ein neues Repository erstellen, z. B. familienduell-hochzeit.
3. Den gesamten Inhalt dieses Ordners hochladen:
   - public/
   - vercel.json
   - README_VERCEL_SETUP.txt
4. Auf vercel.com anmelden.
5. New Project → GitHub Repository importieren.
6. Framework Preset: Other
7. Build Command: leer lassen
8. Output Directory: public
9. Deploy klicken.

Danach bekommst du eine Vercel-URL.

WICHTIGE SEITEN:
- /survey.html     Gäste-Befragung und QR-Code-Ziel
- /game.html       Spielshow
- /admin.html      QR-Code, Live-Auswertung, CSV-Export
- /moderator.html  Moderation

TIPP:
Öffne nach dem Deploy /admin.html. Dort wird automatisch ein QR-Code für /survey.html angezeigt.
