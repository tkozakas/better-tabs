const fs = require("fs");
const path = require("path");

const MANIFEST = path.join(__dirname, "..", "extension", "manifest.json");

function parse(version) {
  return version.split(".").map(Number);
}

function compare(a, b) {
  const x = parse(a);
  const y = parse(b);
  for (let i = 0; i < Math.max(x.length, y.length); i++) {
    const diff = (x[i] || 0) - (y[i] || 0);
    if (diff) return diff;
  }
  return 0;
}

function nextVersion(manifestVersion, released) {
  if (!released || compare(manifestVersion, released) > 0) return manifestVersion;
  const [major, minor, patch] = parse(released);
  return `${major}.${minor || 0}.${(patch || 0) + 1}`;
}

function main() {
  const released = (process.argv[2] || "").replace(/^v/, "");
  const manifest = JSON.parse(fs.readFileSync(MANIFEST, "utf8"));
  manifest.version = nextVersion(manifest.version, released);
  fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
  process.stdout.write(manifest.version);
}

if (require.main === module) main();

module.exports = { nextVersion };
