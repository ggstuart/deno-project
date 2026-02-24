import { db } from "../tools/db.js";

db.exec(`

DROP TABLE IF EXISTS items;
DROP TABLE IF EXISTS lists;

CREATE TABLE IF NOT EXISTS lists (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    label TEXT NOT NULL,
    listId INTEGER NOT NULL,
    FOREIGN KEY (listId) REFERENCES lists(id)
);

INSERT INTO lists (name) VALUES
    ('fruit'),
    ('vegetables');

INSERT INTO items (label, listId) VALUES 
    ('apples', 1),
    ('bananas', 1),
    ('cherries', 1),
    ('asparagus', 2),
    ('broccoli', 2),
    ('cabbage', 2);
`);