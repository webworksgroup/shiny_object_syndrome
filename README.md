# Objet Brillant

Une app pour entrepreneurs qui aide à rester concentré sur **un seul projet à la fois**
au lieu de céder au syndrome de l'objet brillant (envie permanente de démarrer une nouvelle
idée dès qu'elle apparaît).

## Comment ça marche

- **Un seul projet actif** avec une durée d'engagement minimum (par défaut 90 jours) et une
  barre de progression bien visible.
- **Coffre à idées** : quand une nouvelle idée surgit, elle est capturée (titre, description,
  score d'excitation / alignement / effort) au lieu d'interrompre le projet en cours.
- **Sas de décompression** : pour promouvoir une idée du coffre en projet actif, il faut passer
  une checklist de recul (l'idée est-elle toujours pertinente ? l'engagement est-il tenu ?)
  qui rend le changement de cap conscient plutôt qu'impulsif.
- **Journal** : trace automatiquement les captures d'idées, les changements de projet et les
  réflexions manuelles.
- **Stats** : streak actuel, meilleur streak, nombre de changements de cap, projets terminés
  vs abandonnés — pour visualiser objectivement le pattern dans le temps.

Toutes les données sont stockées localement dans le navigateur (`localStorage`), avec export /
import JSON depuis les réglages.

## Développement

```bash
npm install
npm run dev      # serveur de développement
npm run build    # build de production
npm run lint     # lint
```

Stack : React + TypeScript + Vite + Tailwind CSS v4.
