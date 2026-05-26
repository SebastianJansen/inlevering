const express = require("express");

const {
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
  fjernSangFraSpilleliste,
} = require("./database.js");

const app = express();

const PORT = 3000;


app.use(express.json());
app.use(express.static("public"));




function sendSvar(res, data) {
  res.json({
    ok: true,
    data: data ?? [],
  });
}


function sendFeil(res, error) {
  console.error(error);
  res.status(500).json({
    ok: false,
    feilmelding: error.message,
  });
}

// Hent data

app.get("/api/artister", (req, res) => {
  try {
    sendSvar(res, hentAlleArtister());
  } catch (error) {
    sendFeil(res, error);
  }
});

app.get("/api/album", (req, res) => {
  try {
    sendSvar(res, hentAlleAlbum());
  } catch (error) {
    sendFeil(res, error);
  }
});

app.get("/api/sanger", (req, res) => {
  try {
    sendSvar(res, hentAlleSanger());
  } catch (error) {
    sendFeil(res, error);
  }
});

app.get("/api/spillelister", (req, res) => {
  try {
    sendSvar(res, hentAlleSpillelister());
  } catch (error) {
    sendFeil(res, error);
  }
});

// Sok

app.get("/api/sok/sang", (req, res) => {
  try {
    sendSvar(res, sokEtterSang(req.query));
  } catch (error) {
    sendFeil(res, error);
  }
});

app.get("/api/sok/artist", (req, res) => {
  try {
    sendSvar(res, sokEtterArtist(req.query));
  } catch (error) {
    sendFeil(res, error);
  }
});

app.get("/api/sok/sang-eller-artist", (req, res) => {
  try {
    sendSvar(res, sokEtterSangEllerArtist(req.query));
  } catch (error) {
    sendFeil(res, error);
  }
});

// Toppliste

app.get("/api/toppliste/sanger", (req, res) => {
  try {
    sendSvar(res, hentTopplisteSanger());
  } catch (error) {
    sendFeil(res, error);
  }
});

// Endre data

app.post("/api/artister", (req, res) => {
  try {
    sendSvar(res, leggTilArtist(req.body));
  } catch (error) {
    sendFeil(res, error);
  }
});

app.put("/api/sanger", (req, res) => {
  try {
    sendSvar(res, oppdaterSang(req.body));
  } catch (error) {
    sendFeil(res, error);
  }
});

app.delete("/api/sanger", (req, res) => {
  try {
    sendSvar(res, fjernSang(req.body));
  } catch (error) {
    sendFeil(res, error);
  }
});

// Spillelister

app.post("/api/spilleliste/legg-til-sang", (req, res) => {
  try {
    sendSvar(res, leggTilSangISpilleliste(req.body));
  } catch (error) {
    sendFeil(res, error);
  }
});

app.delete("/api/spilleliste/fjern-sang", (req, res) => {
  try {
    sendSvar(res, fjernSangFraSpilleliste(req.body));
  } catch (error) {
    sendFeil(res, error);
  }
});


// Serve index.html for all unknown routes (SPA fix) - must be last
const path = require("path");
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Server kjorer pa http://localhost:${PORT}`);
});
