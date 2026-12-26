import worker from './worker.js';
Deno.serve((req, info) => {
  const headers = new Headers(req.headers);
  headers.set('cf-connecting-ip', info?.remoteAddr?.hostname || 'x');
  return worker.fetch(new Request(req, { headers }), Deno.env.toObject());
});
