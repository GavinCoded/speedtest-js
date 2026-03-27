const { Router } = require("express");
const { mk_chunk } = require("../lib/gen_data");
const cfg = require("../config");

const router = Router();

router.get("/", (req, res) => {
  const size = Math.min(parseInt(req.query.size) || cfg.default_dl_mb, cfg.max_dl_mb);
  const bytes = size * 1024 * 1024;
  const chunk = mk_chunk();

  res.set("Content-Type", "application/octet-stream");
  res.set("Content-Length", bytes);
  res.set("Cache-Control", "no-store");

  let sent = 0;

  const send_next = () => {
    while (sent < bytes) {
      const remaining = bytes - sent;
      const to_send = remaining < chunk.length
        ? chunk.slice(0, remaining)
        : chunk;
      const ok = res.write(to_send);
      sent += to_send.length;
      if (!ok) {
        res.once("drain", send_next);
        return;
      }
    }
    res.end();
  };

  send_next();
});

module.exports = router;
