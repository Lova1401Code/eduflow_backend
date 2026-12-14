-- 1. Mettre à jour le mot de passe de l'utilisateur existant
ALTER USER "user" WITH PASSWORD 'password';

-- 2. Créer la base de données en lui attribuant cet utilisateur
CREATE DATABASE eduflow_db OWNER "user";

-- 3. Accorder tous les privilèges sur cette base
GRANT ALL PRIVILEGES ON DATABASE eduflow_db TO "user";
