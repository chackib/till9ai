const API_ORIGIN = 'https://ai-agent-springboot.onrender.com';

export default {
  async fetch(request, env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname.startsWith('/api/')) {
      const upstreamUrl = new URL(url.pathname + url.search, API_ORIGIN);
      return fetch(new Request(upstreamUrl, request));
    }

    return env.ASSETS.fetch(request);
  }
} satisfies ExportedHandler<Env>;
