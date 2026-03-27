const { Router } = require("express");
const ping = require("./ping");
const download = require("./download");
const upload = require("./upload");

const router = Router();

router.use("/ping", ping);
router.use("/download", download);
router.use("/upload", upload);

module.exports = router;
