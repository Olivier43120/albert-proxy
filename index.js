export default {
  async fetch(request, env, ctx) {
    // Gestion CORS pour pré-vol (OPTIONS)
    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type",
          "Access-Control-Max-Age": "86400"
        }
      });
    }

    if (request.method !== "POST") {
      return new Response(JSON.stringify({ error: "Méthode non autorisée" }), {
        status: 405,
        headers: { 
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*" 
        }
      });
    }

    // Lecture du body
    const body = await request.json();

    // Appel Albert API
    const apiResponse = await fetch("https://albert.api.etalab.gouv.fr/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer sk-eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoxMTg3MSwidG9rZW5faWQiOjIwODA3LCJleHBpcmVzIjoxODA3MDg3NjQ4fQ.Rtz4-gBoDW-sVLdhkPHJpEkaiVnlVJYkTtXZgbkg_7k"
      },
      body: JSON.stringify({
        model: "albert-large",
        messages: body.messages,
        max_tokens: 600
      })
    });

    const data = await apiResponse.text();

    // Réponse au navigateur
    return new Response(data, {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*"
      }
    });
  }
};