# Multi-room Chat — messagerie web

Projet de messagerie avec une interface React, une API Express et des échanges Socket.IO. Il réunit deux parcours distincts : les conversations individuelles enregistrées dans MongoDB et des salons thématiques publics, dont les messages restent éphémères.

> Projet de démonstration à exécuter en local. Aucun service public n'est fourni et cette version n'est pas prête pour une utilisation en production. L'interface existante est en anglais ; cette documentation décrit son fonctionnement et ses limites.

## Aperçu réel

![Écran de connexion exécuté localement, sans compte connecté](docs/apercu-connexion.webp)

Capture du véritable écran `/login`, sans compte, messages ajoutés ni serveur simulé. Le frontend seul suffit pour consulter cet écran et les réglages ; l'authentification nécessite le backend et MongoDB. La capture montre le rendu actuel, y compris les limites de style décrites plus bas.

## Fonctionnalités présentes

- **Comptes** : inscription, connexion et déconnexion ; mots de passe hachés avec bcrypt et session JWT dans un cookie HTTP-only, valable sept jours.
- **Conversations individuelles** : liste des autres utilisateurs inscrits, historique MongoDB, envoi de texte et d'images. L'API protège ces routes par authentification.
- **Profil** : consultation du nom et de l'adresse e-mail, remplacement de la photo via Cloudinary.
- **Salons** : sélection parmi `Maths`, `Physics`, `WEB`, `UML`, `Administration systeme` et `DATA-BASE`, puis navigation vers `/chat/:roomName`. La page émet bien `joinRoom`, `sendMessage` et `leaveRoom` vers le serveur ; celui-ci diffuse `message` au salon concerné.
- **Réglages** : choix d'un nom de thème conservé dans `localStorage` et aperçu statique. Les messages de cet aperçu sont des textes de présentation inclus dans le code, pas une conversation réelle.

### Ce que les salons ne font pas

Ils ne sont pas reliés au modèle MongoDB `Message` : pas d'historique après rechargement, d'auteur identifié, de pièces jointes, de modération ni de contrôle d'accès. `/rooms` et `/chat/:roomName` sont accessibles sans connexion. La liste est prédéfinie dans l'interface, mais le serveur accepte aussi d'autres noms de salon ; ce n'est pas une gestion de salons privés.

## Stack et architecture

| Couche | Technologies du dépôt |
| --- | --- |
| Interface | React 19, React Router 7, Zustand 5, Axios, React Hot Toast, Lucide |
| Développement frontend | Vite 6, Tailwind CSS 2, daisyUI 1, PostCSS |
| Serveur | Node.js, Express 4, Socket.IO 4, dotenv, cookie-parser, CORS |
| Données et fichiers | MongoDB avec Mongoose 8 ; Cloudinary pour les images |
| Authentification | bcryptjs 3 et jsonwebtoken 9 |

```text
frontend/src/
  pages/          Connexion, inscription, profil, réglages, accueil et salons
  components/     Navigation, contacts et conversation individuelle
  store/          État auth, chat et thème avec Zustand
  lib/axios.js    Adresse de l'API et envoi des cookies
backend/src/
  index.js        Démarrage HTTP et montage des routes
  routes/         /api/auth et /api/messages
  controllers/    Authentification, profils, utilisateurs et messages
  middleware/     Vérification du JWT pour les routes protégées
  models/         User et Message, sans modèle de salon
  lib/            MongoDB, Cloudinary, cookies JWT et serveur Socket.IO
docs/             Capture de l'application réelle
```

Les conversations individuelles passent par REST pour lire et enregistrer les messages ; une notification Socket.IO est prévue pour le destinataire. Les salons suivent un autre chemin, exclusivement Socket.IO, sans persistance. Le composant de salon utilisé par le routeur est `frontend/src/pages/chatRoom.jsx` ; un autre composant de même nom existe dans `components/`, mais n'est pas utilisé par ce routeur.

## Installation locale

### Prérequis

- Node.js **22 LTS** conseillé et npm ; Vite 6 nécessite au minimum Node 18. Aucun fichier du dépôt ne fixe une version Node. La préparation de cet aperçu utilise Node 24.22.0 et npm 11.19.1.
- Un serveur MongoDB local démarré, ou une URI MongoDB personnelle pour les comptes et les messages individuels.
- Un compte Cloudinary seulement pour les photos et les images. Le texte et les salons ne nécessitent pas ces identifiants.

Depuis la racine du dépôt :

```bash
npm ci --prefix backend --no-audit --no-fund
npm ci --prefix frontend --no-audit --no-fund
cp backend/.env.example backend/.env
```

Modifier `backend/.env` avant de lancer le serveur. Ne pas exécuter le script de peuplement `backend/src/seeds/user.seed.js` pour cette démonstration : créer ses propres comptes depuis l'interface.

### Variables d'environnement

Toutes les variables ci-dessous sont lues par le **backend**. Le fichier est chargé depuis le répertoire de lancement ; les commandes suivantes démarrent donc Node dans `backend/`.

| Variable | Configuration locale |
| --- | --- |
| `PORT` | `5002`, valeur attendue par les adresses frontend et le proxy Vite |
| `NODE_ENV` | `development`, nécessaire pour les cookies sans HTTPS en local |
| `MONGODB_URI` | Par exemple `mongodb://127.0.0.1:27017/multi_room_chat`, ou votre URI personnelle |
| `JWT_SECRET` | Remplacer le texte d'exemple par un secret long et aléatoire |
| `CLOUDINARY_CLOUD_NAME` | Nom de votre compte Cloudinary, si envoi d'images |
| `CLOUDINARY_API_KEY` | Clé de votre compte, si envoi d'images |
| `CLOUDINARY_API_SECRET` | Secret de votre compte, si envoi d'images |

Pour générer une valeur de `JWT_SECRET` à copier dans le fichier :

```bash
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Aucune variable `VITE_*` n'est lue par cette version. En développement, les URL sont codées pour `http://localhost:5002` et CORS autorise `http://localhost:5192` côté REST et Socket.IO. Conserver ces ports et utiliser **localhost**, pas une adresse réseau ni `127.0.0.1` dans le navigateur. Le fichier `.gitignore` existant exclut déjà les fichiers nommés `.env`, y compris `backend/.env` ; ne pas y publier de secrets.

### Démarrage : deux terminaux

Terminal 1, depuis la racine :

```bash
cd backend
npm run dev
```

Attendre le message de connexion à MongoDB : l'affichage du port HTTP seul ne prouve pas que la base est connectée. Le serveur journalise les erreurs MongoDB mais continue à écouter.

Terminal 2, depuis la racine :

```bash
cd frontend
npm run dev
```

Ouvrir **http://localhost:5192/login**. Vite réserve strictement le port `5192` : s'il est occupé, arrêter l'autre service plutôt que changer le port sans adapter CORS.

Pour un aperçu visuel sans base de données ni identifiants, le terminal frontend suffit : `/login`, `/signup` et `/settings` restent consultables. L'appel initial de vérification de session échouera sans backend ; il ne crée pas de session de démonstration et ne permet pas de se connecter.

## Parcours de démonstration

### Interface publique

1. Ouvrir `/login` : voir les champs de connexion et le lien **Create account**.
2. Ouvrir **Settings** : voir le sélecteur de thèmes et son aperçu statique. Le changement de nom de thème est sauvegardé localement ; l'application visuelle des thèmes n'est pas garantie par la configuration CSS actuelle.
3. Revenir à **Home** : sans session, la navigation renvoie vers `/login`.

### Salons éphémères — backend requis, sans compte

1. Avec le backend démarré, ouvrir `/rooms` dans deux fenêtres.
2. Sélectionner **WEB** dans chacune et cliquer **Join Room**.
3. Écrire soi-même un message dans l'une, puis cliquer **Send** : le serveur le diffuse aux clients présents dans ce salon.
4. Recharger la page : l'historique est perdu, car ces messages ne sont pas enregistrés. Utiliser un autre salon pour constater la séparation des diffusions.

Ce parcours décrit le câblage existant ; il n'a pas été validé de bout en bout lors de la réalisation de l'aperçu. La reconnexion automatique et les changements répétés de salon présentent les limites indiquées ci-dessous.

### Comptes et historique — MongoDB requis

1. Créer deux comptes personnels via **Create account**, avec deux adresses distinctes et des mots de passe d'au moins six caractères.
2. Utiliser deux profils de navigateur séparés, ou une fenêtre normale et une fenêtre privée : deux onglets ordinaires partagent le cookie de session.
3. Depuis **Home**, sélectionner l'autre utilisateur dans **Contacts** et envoyer un texte.
4. Dans l'autre session, ouvrir la conversation ; recharger ou la rouvrir si nécessaire pour relire l'historique enregistré. Ne pas prendre l'indicateur « Online » comme preuve de présence réelle.
5. Avec ses propres identifiants Cloudinary configurés, essayer une petite image ou une photo de profil. Sans eux, ne pas présenter ces envois comme fonctionnels.

Ce parcours authentifié nécessite vos services et n'a pas été exécuté pour produire la capture publique.

## Compilation et périmètre des vérifications

```bash
npm run build --prefix frontend
```

La commande compile le frontend dans `frontend/dist/`. Elle ne vérifie ni MongoDB, ni Cloudinary, ni les échanges authentifiés. Le dépôt ne définit pas de script de tests automatisés. Le script `lint` existe, mais sa configuration et ses dépendances sont indépendants de la compilation ; il n'est pas présenté ici comme une validation réussie.

Vérification réalisée pour cet aperçu : installation des deux dossiers avec `npm ci --ignore-scripts --no-audit --no-fund`, puis **compilation frontend réussie** avec Vite 6.2.2. La compilation signale des données Browserslist anciennes et l'absence de chemins de purge Tailwind ; le CSS généré atteint environ 3,12 Mo avant compression. Ces avertissements ne bloquent pas la compilation. Dans le navigateur, l'écran de connexion, la saisie des champs, l'affichage du mot de passe et l'accès aux réglages ont été vérifiés. Le backend n'était pas lancé pour ces vérifications visuelles : les requêtes de session et Socket.IO ont donc échoué avec `ERR_CONNECTION_REFUSED`, sans empêcher ces écrans publics de s'afficher. Aucun test complet, audit de dépendances ou déploiement public n'a été effectué.

Trois imports ont été corrigés uniquement pour respecter la casse réelle des fichiers sous Linux : le salon dans `App.jsx`, puis l'en-tête et le champ de message dans `ChatContainer.jsx`. Aucune logique métier n'a été refondue pour l'aperçu.

Le script `build` à la racine lance aussi des `npm install` ; pour une installation reproductible, préférer les `npm ci` puis la compilation frontend ci-dessus. `npm run preview --prefix frontend` ne lance pas l'API : ce n'est pas un déploiement complet.

## Limites techniques et sécurité

- **Temps réel individuel incomplet** : le frontend envoie `userId` dans la requête de connexion Socket.IO, alors que le serveur attend un événement `userConnected`. Le serveur n'émet pas non plus `getOnlineUsers`, attendu par le frontend. L'identification des destinataires et l'état de présence ne sont donc pas raccordés ; ne pas promettre une réception instantanée individuelle. La persistance REST constitue un chemin séparé.
- **Salons publics non authentifiés** : pas de vérification JWT sur Socket.IO, d'autorisation par salon ni de validation serveur du contenu. L'événement `userConnected` accepte aussi un identifiant fourni par le client sans vérification. Ne pas partager de données sensibles.
- **Cycle de vie des salons** : le socket est créé au chargement du module ; les écouteurs `message` ne sont pas retirés au démontage. Des retours sur la page peuvent dupliquer l'affichage et une reconnexion ne réinscrit pas explicitement le client dans son salon.
- **Styles hétérogènes** : le frontend combine Tailwind 2/daisyUI 1 avec une configuration `tailwind.config.mjs` et des classes de versions plus récentes. Le rendu observé ne montre pas l'ensemble des styles de composants et de thèmes attendus. La capture ne les masque pas.
- **Images** : `express.json()` garde sa limite par défaut, environ 100 Ko pour le corps JSON ; une image encodée en base64 peut être rejetée avant Cloudinary. La validation serveur des fichiers et des messages reste limitée.
- **Données de compte** : le contrôleur de mise à jour du profil renvoie le document utilisateur sans exclusion explicite du champ `password` haché. La liste des contacts expose les autres comptes inscrits, dont leurs adresses e-mail. Ne pas utiliser de données réelles sensibles dans cette version.
- **Durcissement absent** : pas de limitation de débit, de vérification d'adresse e-mail, de récupération de mot de passe, de révocation serveur des JWT ni de pagination de l'historique. Le mot de passe minimal est de six caractères.
- **Pas de configuration de production complète** : adresses locales codées en dur pour les salons, CORS fixe et chemins des fichiers statiques dépendant du répertoire de lancement. Les cookies deviennent `secure` hors développement. Le mode `production` dans le serveur n'est pas une garantie de déploiement fonctionnel ou sécurisé.

Le dépôt est donc présenté comme un projet d'apprentissage et une base de démonstration locale, pas comme un service public opérationnel.
