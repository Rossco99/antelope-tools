#!/bin/sh
# Runs once, when a network's database is first created (docker-entrypoint-initdb.d).
# hapi and Hasura connect as an ordinary role that owns the database but is
# not a superuser: it cannot change server settings (ALTER SYSTEM) or run
# programs (COPY ... FROM PROGRAM). The superuser "postgres" keeps its own
# password and is only used inside this container.
set -eu

psql -v ON_ERROR_STOP=1 --username "$POSTGRES_USER" --dbname "$POSTGRES_DB" \
  -v app_user="$APP_DB_USER" -v app_password="$APP_DB_PASSWORD" <<'SQL'
CREATE ROLE :"app_user" LOGIN PASSWORD :'app_password'
  NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION NOBYPASSRLS;
SELECT format('ALTER DATABASE %I OWNER TO %I', current_database(), :'app_user') \gexec
SQL
