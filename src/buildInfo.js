// Build metadata surfaced in the UI.
// The date is captured when the process starts, and can be overridden with the
// BUILD_DATE env var so deploys can stamp the actual build time.
const startupDate = new Date().toISOString().slice(0, 10);

function getBuildDate() {
  return process.env.BUILD_DATE || startupDate;
}

module.exports = { getBuildDate };
