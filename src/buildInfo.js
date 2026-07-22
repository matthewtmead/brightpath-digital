// Build metadata shown in the footer.
// In production BUILD_DATE is injected at deploy time; otherwise we fall
// back to the current date so local runs still show a sensible value.
function getBuildDate(env) {
  const source = env || process.env;
  return source.BUILD_DATE || new Date().toISOString().slice(0, 10);
}

module.exports = { getBuildDate };
