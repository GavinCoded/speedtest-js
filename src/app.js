const express = require("express");
const path = require("path");
const routes = require("./routes");

const app = express();

app.use(express.static(path.join(__dirname, "../public")));

app.use((req, res, next) => {
  res.set("Access-Control-Allow-Origin", "*");
  res.set("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.set("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.sendStatus(204);
  next();
});

app.use("/api", routes);

module.exports = app;
