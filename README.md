Cette application Express + TypeScript suit une architecture MVC : 
- Route : définit POST /utilisateur et appelle le middleware + contrôleur. 
- Middleware : vérifie que nom et email sont présents et valides. 
- Contrôleur : génère un id unique, ajoute des champs, puis appelle le modèle. 
- Modèle : lit et écrit dans le fichier data/utilisateurs.json pour stocker l’utilisateur.