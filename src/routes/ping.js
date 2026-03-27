const { Router } = require("express");

const router = Router();

router.get("/", (req, res) => {
  res.json({ ts: Date.now() });
});

module.exports = router;
