// Build metadata surfaced to the site. BUILD_DATE is set at deploy time;
// it falls back to the server's current date for local runs.
function getBuildDate() {
  return process.env.BUILD_DATE || new Date().toISOString().slice(0, 10);
}

module.exports = { getBuildDate };
