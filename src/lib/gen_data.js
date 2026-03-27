const crypto = require("crypto");
const cfg = require("../config");

let cached = null;

function mk_chunk() {
  if (!cached) {
    cached = crypto.randomBytes(cfg.chunk_size);
  }
  return cached;
}

module.exports = { mk_chunk };
