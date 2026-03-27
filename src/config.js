module.exports = {
  port: parseInt(process.env.PORT) || 3000,
  host: process.env.HOST || "0.0.0.0",
  default_dl_mb: parseInt(process.env.DL_SIZE_MB) || 25,
  max_dl_mb: parseInt(process.env.MAX_DL_MB) || 100,
  chunk_size: parseInt(process.env.CHUNK_SIZE) || 65536,
};
