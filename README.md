#Projet réalisé par :
BUATHIER Noah
BENVENUTI Gabriel
DESFOUGERES Lucas

# Utilisation de EJS

Permet de mélanger HTML et logique légère (affichage conditionnel, boucles).
Facile à intégrer avec Express (pas besoin d’un front React/Vue).
Donne un rendu côté serveur rapide et compatible sans JS avancé.
Permet d’injecter des données (quiz, messages d’erreur, statut utilisateur) directement depuis les contrôleurs.

# Séparation en deux contrôleurs
authController.ts → dédié à la logique d’authentification et gestion d’utilisateurs.
quizController.ts → responsable des opérations CRUD sur les quiz.
Ce découpage suit une logique MVC claire et permet de maintenir le code plus facilement.
Chaque contrôleur s’occupe d’un seul type de ressource.

# Scripts intégrés dans les fichiers .ejs

Certaines pages (comme play.ejs ou create-quiz.ejs) contiennent du JS directement intégré.
Ce choix est volontaire :
Pas besoin d’un build front-end complexe.
Accès direct aux éléments du DOM générés par EJS.
Simplifie le déploiement et les interactions (fetch, suppression, redirection).
Les scripts sont typés en TypeScript, puis compilés dans /views/ts/pages, accessibles via Express (app.use("/js/pages", …)).

# Middleware authenticate et authorize
authenticate vérifie le token JWT envoyé avec les requêtes API.
authorize(["admin"]) ou authorize(["user", "admin"]) contrôle les droits d’accès.
Cela garantit que certaines routes (comme la création de quiz) sont réservées aux utilisateurs connectés.

# Base MongoDB + Seed automatique

Base MongoDB choisie pour sa souplesse dans la structure des quiz (tableaux de questions).
Script seed.ts fourni pour créer :
1 admin (admin@quizapp.com)
1 user (user@quizapp.com)
2 quiz par défaut (Vrai/Faux + QCM)

1. Cloner le Projet
git clone https://github.com/Sparroz6/quiz-app-node.git
cd quiz-app-node

 2.Installer les dépendances
npm install

 3.Lancer le seed
npm run seed

 4. Démarrer le serveur
npm run dev

# Tests Pertinants à faire
-Création de quiz (limité à 10 questions max)
-Connexion/déconnexion persistante via JWT
-Affichage et suppression de quiz selon les rôles
-Sauvegarde et affichage des scores dans le profil
-Sauvegarde et affichage des quiz crées dans le profil
-Tester la route /create-admin et créer un admin (uniquement accessible en admin)
-Tester la page d'erreur 404 en mettant une mauvaise route
