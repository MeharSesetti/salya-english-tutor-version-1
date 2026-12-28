export default {
  async fetch(request, env, ctx) {
    // Serve the same HTML for every path (SPA‑style)
    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Salya English Tutor – Web Version</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <style>
    body {margin:0; overflow:hidden; background:#111;}
    canvas {display:block;}
  </style>
</head>
<body>
  <script src="https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js"></script>
  <script src="app.js"></script>
</body>
</html>`;

    return new Response(html, {
      headers: { "content-type": "text/html; charset=utf-8" }
    });
  }
};