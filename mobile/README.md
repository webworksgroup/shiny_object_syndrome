# Objet Brillant — app mobile

Version React Native (Expo) de l'app, pensée pour iOS en priorité (Android viendra plus tard
via le même code grâce à Expo).

## Lancer l'app sur ton iPhone (aucun Mac requis)

1. Installe l'app **Expo Go** depuis l'App Store sur ton iPhone.
2. Sur ton ordinateur :
   ```bash
   cd mobile
   npm install
   npx expo start
   ```
3. Scanne le QR code affiché dans le terminal avec l'appareil photo de ton iPhone.

Toutes les dépendances utilisées sont compatibles Expo Go — pas besoin de build personnalisé à
ce stade.

## Structure

- `src/app/` — écrans et navigation (Expo Router, routage par fichiers)
  - `onboarding.tsx` — création du projet actif
  - `(tabs)/` — Tableau de bord, Coffre, Journal, Stats, Réglages
  - `new-idea.tsx`, `switch-project.tsx` — modales
- `src/hooks/useAppState.tsx` — état global de l'app (projets, idées, journal), persisté en
  local via `AsyncStorage`
- `src/lib/` — logique pure (dates, calcul des défis/badges) : identique à la version web
- `src/components/` — composants UI réutilisables

## Prochaines étapes

- Comptes + synchronisation (Supabase)
- Fonctionnalités sociales : amis spectateurs, accountability partner, classement

## Commandes utiles

```bash
npx expo start          # serveur de dev
npx expo start --web    # aperçu rapide dans un navigateur
npx tsc --noEmit        # typecheck
npx expo lint           # lint
npx expo-doctor         # diagnostic du projet
```
