-- Fondamenta: estensione vettoriale (servirà alla ricerca nei canti), utente dell'app, registro delle chiamate ai modelli.
CREATE EXTENSION IF NOT EXISTS vector;

-- La password sta qui come hash BCrypt, mai in chiaro.
CREATE TABLE app_user (
    id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    username      text        NOT NULL UNIQUE,
    password_hash text        NOT NULL,
    role          text        NOT NULL CHECK (role IN ('ADMIN', 'USER')),
    enabled       boolean     NOT NULL DEFAULT true,
    created_at    timestamptz NOT NULL DEFAULT now()
);

-- Una riga per ogni chiamata: è il contatore del tetto giornaliero.
CREATE TABLE ai_call (
    id            bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    purpose       text        NOT NULL,
    provider      text        NOT NULL CHECK (provider IN ('anthropic', 'openai')),
    model         text        NOT NULL,
    input_tokens  integer,
    output_tokens integer,
    created_at    timestamptz NOT NULL
);
CREATE INDEX ai_call_time ON ai_call (created_at);
