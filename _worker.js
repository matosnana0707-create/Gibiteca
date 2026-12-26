export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // libarchive.js requires its Worker script to be served from this origin.
    if (url.pathname === "/worker-bundle.js") {
      const upstream = await fetch(
        "https://cdn.jsdelivr.net/npm/libarchive.js@2.0.2/dist/worker-bundle.js",
        { headers: { Accept: "application/javascript, */*" } }
      );

      if (!upstream.ok) {
        return new Response("Não foi possível carregar o leitor de quadrinhos.", {
          status: 502,
          headers: { "Content-Type": "text/plain; charset=utf-8" }
        });
      }

      const headers = new Headers(upstream.headers);
      headers.set("Content-Type", "application/javascript; charset=utf-8");
      headers.set("Access-Control-Allow-Origin", url.origin);
      headers.set("Cross-Origin-Resource-Policy", "same-origin");
      headers.set("X-Content-Type-Options", "nosniff");
      headers.set("Cache-Control", "public, max-age=86400");

      return new Response(request.method === "HEAD" ? null : upstream.body, {
        status: upstream.status,
        headers
      });
    }

    // Pages serves the remaining files from the repository's output directory.
    return env.ASSETS.fetch(request);
  }
};