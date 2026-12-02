# ✨ Bonnes Choses

Une web app (PWA) pour noter les bonnes choses de sa journée, en quelques secondes, pensée pour être **facile à ne pas oublier** et **agréable à garder dans la durée**.

## Fonctionnalités

| Problème | Solution dans l'app | Base psychologique |
|---|---|---|
| On oublie les petites choses | **Bilan du soir guidé** : matin → après-midi → soir → gens → corps → victoires | Day Reconstruction Method (Kahneman) |
| On oublie d'ouvrir l'app | **Rappel quotidien** via le calendrier iPhone (.ics), **raccourci** `?quick=1` pour le bouton Action / Siri | Implementation intentions |
| La lassitude | Question du jour qui change, minimum = 1 chose, **pas de série** qui retombe à zéro (« X jours notés cette semaine ») | Lyubomirsky (fraîcheur), Lally 2010 (rater un jour ne casse pas l'habitude) |
| « À quoi ça sert ? » | **Souvenirs** (il y a 1 an / 1 mois / 1 semaine, au hasard), **Journée difficile**, **bilan de la semaine** | Récompense = relire |
| Écrire sans ressentir | **« Pourquoi ? »** optionnel + **savourer** 10 secondes | Three Good Things (Seligman), Taking in the Good (Hanson) |

Données stockées **uniquement sur l'appareil** (localStorage), avec export/import JSON. Fonctionne hors ligne.

## Lancer en local

```bash
python3 -m http.server 8000
```

Puis ouvrir http://localhost:8000.

## Installer sur iPhone

1. Héberger le dossier en HTTPS (GitHub Pages, Vercel, Netlify…).
2. Ouvrir l'URL dans **Safari** → Partager → **Sur l'écran d'accueil**.
3. Dans Réglages de l'app : **Ajouter le rappel à mon calendrier**.

## Structure

- `index.html` : squelette + barre d'onglets
- `app.js` : toute la logique (écrans, bilan guidé, stockage)
- `styles.css` : styles (clair/sombre automatique)
- `sw.js` : service worker (hors ligne)
- `manifest.webmanifest`, `icons/` : installation PWA

## Pistes pour la suite

- Vraies notifications push (nécessite un petit serveur)
- Synchronisation entre appareils
- Photos jointes, dictée vocale
- Version native iOS (widgets, Apple Santé, bouton Action natif)
