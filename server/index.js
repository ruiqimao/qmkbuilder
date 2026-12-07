const Express = require('express');

// Get environment variables.
const envPORT = process.env.PORT || 80;
const envSTATIC = process.env.STATIC || null;
if (envSTATIC === null) {
  console.error('No STATIC environment variable specified');
  process.exit(1);
}

// Create the express app.
const app = Express();

// Serve static content.
//
// NOTE: The /build route (server-side firmware compilation) has been removed.
// The compilation service executed arbitrary user-submitted C code and was
// shut down permanently for security reasons. The frontend now only offers
// client-side source (.zip) downloads.
app.use(Express.static(envSTATIC));

// Start listening.
app.listen(envPORT, () => console.log('Listening on port ' + envPORT + '...'));

// Exit on SIGINT and SIGTERM.
process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);
function shutdown() {
  // TODO: This is not a clean shutdown.
  process.exit(0);
}