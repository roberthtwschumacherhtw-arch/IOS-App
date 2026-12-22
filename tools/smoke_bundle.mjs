// Derselbe Test gegen die ausgelieferte index.html.
process.argv.push('bundle');
await import('./smoke.mjs');
