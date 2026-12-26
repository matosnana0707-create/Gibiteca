export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Serve libarchive's worker from the same origin as the app.
    // This avoids the browser's cross-origin Worker restriction.
    if (url.pathname === "/worker-bundle.js") {
      const upstream = await fetch(
        "https://cdn.jsdelivr.net/npm/libarchive.js@2.0.2/dist/worker-bundle.js",
        { headers: { Accept: "application/javascript, */*" } }
      );

      const headers = new Headers(upstream.headers);
      headers.set("Content-Type", "application/javascript; charset=utf-8");
      headers.set("Access-Control-Allow-Origin", url.origin);
      headers.set("Cross-Origin-Resource-Policy", "same-origin");
      headers.set("Cache-Control", "public, max-age=86400");

      return new Response(upstream.body, {
        status: upstream.status,
        statusText: upstream.statusText,
        headers
      });
    }

    // All other requests are served by the static Pages asset binding.
    return env.ASSETS.fetch(request);
  }
};