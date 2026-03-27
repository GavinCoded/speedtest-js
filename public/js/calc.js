const BITS_PER_BYTE = 8;
const BYTES_PER_MB = 1024 * 1024;

export function to_mbps(bytes, secs) {
  return (bytes * BITS_PER_BYTE) / (secs * BYTES_PER_MB);
}

export function to_bytes(mb) {
  return mb * BYTES_PER_MB;
}

export function elapsed_s(t0) {
  return (performance.now() - t0) / 1000;
}

export function elapsed_ms(t0) {
  return performance.now() - t0;
}
