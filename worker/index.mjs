const CANONICAL = 'srimahabodhi.com';
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if ((url.hostname === CANONICAL && url.protocol !== 'https:') || url.hostname === 'www.' + CANONICAL) {
      url.protocol = 'https:';
      url.hostname = CANONICAL;
      url.port = '';
      return Response.redirect(url.toString(), 301);
    }
    const english = url.pathname === '/en' || url.pathname.startsWith('/en/');
    const errorRoute = /^(?:\/en)?\/404(?:\.html)?\/?$/.test(url.pathname);
    const errorPage = () => env.ASSETS.fetch(new URL(english ? '/en/404/' : '/404', url));
    let response = errorRoute ? await errorPage() : await env.ASSETS.fetch(request);
    if (!errorRoute && english && response.status === 404 && request.method === 'GET') {
      const localized = await errorPage();
      if (localized.ok) response = new Response(localized.body, { status: 404, headers: localized.headers });
    }
    if (response.status === 404 || errorRoute) {
      const headers = new Headers(response.headers);
      headers.set('X-Robots-Tag', 'noindex');
      return new Response(response.body, { status: 404, headers });
    }
    return response;
  }
};
