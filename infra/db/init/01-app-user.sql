\set createdb NOCREATEDB
\getenv auth_password AUTH_DB_PASSWORD
\getenv user_password USER_DB_PASSWORD

CREATE USER auth_service WITH PASSWORD :'auth_password' :createdb;
CREATE DATABASE auth_service OWNER auth_service;
REVOKE CONNECT ON DATABASE auth_service FROM PUBLIC;

CREATE USER user_service WITH PASSWORD :'user_password' :createdb;
CREATE DATABASE user_service OWNER user_service;
REVOKE CONNECT ON DATABASE user_service FROM PUBLIC;
