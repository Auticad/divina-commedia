-- Domande ai personaggi e dialoghi su un tema. Rileggerli non consuma chiamate.
CREATE TABLE dialogo (
    id         bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    tappa      text        NOT NULL,
    tipo       text        NOT NULL CHECK (tipo IN ('DOMANDA', 'TEMA')),
    con        text,
    testo      text        NOT NULL,
    battute    jsonb       NOT NULL,
    fornitore  text        NOT NULL,
    modello    text        NOT NULL,
    creato     timestamptz NOT NULL DEFAULT now(),
    CHECK ((tipo = 'DOMANDA') = (con IS NOT NULL))
);
CREATE INDEX dialogo_tappa ON dialogo (tappa, id);
