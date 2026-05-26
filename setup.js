const Database = require("better-sqlite3");
const path = require("path");

const db = new Database(path.join(__dirname, "db.db"));
db.pragma("foreign_keys = ON");

const schema = `
CREATE TABLE IF NOT EXISTS Artist (
  artist_id INTEGER PRIMARY KEY AUTOINCREMENT,
  navn TEXT NOT NULL,
  etternavn TEXT
);

CREATE TABLE IF NOT EXISTS Album (
  album_id INTEGER PRIMARY KEY AUTOINCREMENT,
  navn TEXT NOT NULL,
  utgivelsesdato DATE,
  artist_id INTEGER,
  FOREIGN KEY (artist_id) REFERENCES Artist(artist_id)
);

CREATE TABLE IF NOT EXISTS Sang (
  sang_id INTEGER PRIMARY KEY AUTOINCREMENT,
  navn TEXT NOT NULL,
  sjanger TEXT,
  album_id INTEGER,
  FOREIGN KEY (album_id) REFERENCES Album(album_id)
);

CREATE TABLE IF NOT EXISTS Spilleliste (
  liste_id INTEGER PRIMARY KEY AUTOINCREMENT,
  navn TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS sang_liste (
  liste_id INTEGER,
  sang_id INTEGER,
  PRIMARY KEY (liste_id, sang_id),
  FOREIGN KEY (liste_id) REFERENCES Spilleliste(liste_id),
  FOREIGN KEY (sang_id) REFERENCES Sang(sang_id)
);
`;

db.exec(schema);
console.log("Databasen er laget!");
db.close();