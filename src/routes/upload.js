const { Router } = require("express");

const router = Router();

router.post("/", (req, res) => {
  let bytes = 0;
  const start = Date.now();

  req.on("data", (chunk) => {
    bytes += chunk.length;
  });

  req.on("end", () => {
    const elapsed = (Date.now() - start) / 1000;
    res.json({ bytes, elapsed });
  });
});

module.exports = router;
