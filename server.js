const app = require("./src/app");
const os = require("os");
const cfg = require("./src/config");

app.listen(cfg.port, cfg.host, () => {
  const nets = os.networkInterfaces();
  const addrs = Object.values(nets)
    .flat()
    .filter((n) => n.family === "IPv4" && !n.internal);

  console.log("speedtest-js running on:");
  console.log(`  local:   http://localhost:${cfg.port}`);
  addrs.forEach((a) =>
    console.log(`  network: http://${a.address}:${cfg.port}`),
  );
});
