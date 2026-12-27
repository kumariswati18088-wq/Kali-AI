import worker from '../worker.js';
export default {
  fetch(req) {
    const headers = new Headers(req.headers);
    headers.set('cf-connecting-ip', req.headers.get('x-forwarded-for') || 'x');
    return worker.fetch(new Request(req, { headers }), process.env);
  }
};
