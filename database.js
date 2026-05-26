const db = require("./db.js");

// ------------------------------------
// HENTEFUNKSJONER
// ------------------------------------

function hentAlleArtister() {
  return db.prepare("SELECT * FROM Artist;").all();
}

function hentAlleAlbum() {

  return db.prepare("SELECT * FROM Album;").all();
}

function hentAlleSanger() {
  return db.prepare("SELECT * FROM Sang;").all();
}

function hentAlleSpillelister() {
  return db.prepare("SELECT * FROM Spilleliste;").all();
}

// ------------------------------------
// SØKEFUNKSJONER
// Alle søkefunksjonene får inn et data-objekt.
// For eksempel: { query: "kygo" }
// ------------------------------------

function sokEtterSang(data) {
  const term = `%${String(data.query || "").trim()}%`;
  return db.prepare("SELECT * FROM Sang WHERE navn LIKE ?;").all(term);
}

function sokEtterArtist(data) {
  const term = `%${String(data.query || "").trim()}%`;
  return db.prepare("SELECT * FROM Artist WHERE navn LIKE ?;").all(term);
}

function sokEtterSangEllerArtist(data) {
  const term = `%${String(data.query || "").trim()}%`;
  return {
    sanger: db.prepare("SELECT * FROM Sang WHERE navn LIKE ?;").all(term),
    artister: db.prepare("SELECT * FROM Artist WHERE navn LIKE ?;").all(term)
  };
}

// ------------------------------------
// TOPPLISTER OG SORTERING
// ------------------------------------

function hentTopplisteSanger() {
  return db.prepare("SELECT * FROM Sang ORDER BY navn ASC LIMIT 10;").all();
}

// ------------------------------------
// LEGG TIL, OPPDATER OG FJERN
// Disse funksjonene får inn et data-objekt fra frontend.
// ------------------------------------

function leggTilArtist(data) {
  const stmt = db.prepare("INSERT INTO Artist (navn, etternavn) VALUES (?, ?);");
  const result = stmt.run(String(data.navn || "").trim(), data.etternavn || null);
  return { artist_id: result.lastInsertRowid };
}

function oppdaterSang(data) {
  const sangId = Number(data.sang_id || data.id);
  if (!sangId) return { error: "Missing sang_id" };

  const felter = [];
  const values = [];

  if (data.navn !== undefined) {
    felter.push("navn = ?");
    values.push(String(data.navn).trim());
  }
  if (data.sjanger !== undefined) {
    felter.push("sjanger = ?");
    values.push(data.sjanger || null);
  }
  if (data.album_id !== undefined) {
    felter.push("album_id = ?");
    values.push(data.album_id || null);
  }

  if (!felter.length) return { error: "Ingen felt å oppdatere" };

  values.push(sangId);
  const stmt = db.prepare(`UPDATE Sang SET ${felter.join(", ")} WHERE sang_id = ?;`);
  const result = stmt.run(...values);
  return { changes: result.changes };
}

function fjernSang(data) {
  const sangId = Number(data.sang_id || data.id);
  if (!sangId) return { error: "Missing sang_id" };
  return db.prepare("DELETE FROM Sang WHERE sang_id = ?;").run(sangId);
}

// ------------------------------------
// SPILLELISTE-FUNKSJONER
// ------------------------------------

function leggTilSangISpilleliste(data) {
  const listeId = Number(data.liste_id || data.id);
  const sangId = Number(data.sang_id);
  if (!listeId || !sangId) return { error: "Missing liste_id or sang_id" };
  const stmt = db.prepare("INSERT OR IGNORE INTO sang_liste (liste_id, sang_id) VALUES (?, ?);");
  const result = stmt.run(listeId, sangId);
  return { changes: result.changes };
}

function fjernSangFraSpilleliste(data) {
  const listeId = Number(data.liste_id || data.id);
  const sangId = Number(data.sang_id);
  if (!listeId || !sangId) return { error: "Missing liste_id or sang_id" };
  const stmt = db.prepare("DELETE FROM sang_liste WHERE liste_id = ? AND sang_id = ?;");
  const result = stmt.run(listeId, sangId);
  return { changes: result.changes };
}

module.exports = {
  hentAlleArtister,
  hentAlleAlbum,
  hentAlleSanger,
  hentAlleSpillelister,

  sokEtterSang,
  sokEtterArtist,
  sokEtterSangEllerArtist,

  hentTopplisteSanger,

  leggTilArtist,
  oppdaterSang,
  fjernSang,

  leggTilSangISpilleliste,
  fjernSangFraSpilleliste
};