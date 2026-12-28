\getenv monitoring_password MONITORING_DB_PASSWORD

CREATE USER monitoring WITH PASSWORD :'monitoring_password';
GRANT pg_monitor TO monitoring;
