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


UPDATE EINER BEREITS VERÖFFENTLICHTEN VERSION

Wenn dein GitHub-Repository und Vercel bereits verbunden sind:

1. ZIP entpacken.
2. Im GitHub-Repository die vorhandenen Dateien ersetzen.
3. Besonders wichtig:
   - public/app.js
   - public/survey.html
   - public/config.js
4. Änderungen mit "Commit changes" speichern.
5. Vercel veröffentlicht die neue Version automatisch.

ÄNDERUNGEN IN DIESER VERSION
- Nur noch fünf Fragen.
- Keine Links zu Start oder Spielshow in der Gästebefragung.
- Neue Spiel-ID, damit alte Testantworten nicht mit den neuen Fragen vermischt werden.


VERSION 4 – PROFI-ERWEITERUNGEN

Neu:
- Animierter Intro-Bildschirm
- Verbesserte Sounds
- Antwort-Alias-Zusammenfassung
- Smartphone-Moderatorsteuerung
- Finale mit Siegeranzeige und Konfetti
- Live-Antwortvorschau für Moderator
- Bestehende Vercel-/GitHub-Struktur bleibt unverändert

WICHTIG: Firestore-Regeln ergänzen

rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /games/{gameId}/responses/{docId} {
      allow create: if true;
      allow read: if true;
      allow update, delete: if false;
    }
    match /games/{gameId}/control/{docId} {
      allow read, write: if true;
    }
  }
}

Die control-Regel ist für die Live-Moderatorsteuerung notwendig.
