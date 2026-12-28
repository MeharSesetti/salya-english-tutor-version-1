export default {
  async fetch(request, env, ctx) {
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
  <!-- Three.js canvas will be inserted by the app script -->
  <script src="https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js"></script>
  <script src="app.js"></script>
</body>
</html>`;

    return new Response(html, {
      headers: {
        "content-type": "text/html; charset=utf-8",
        // Allow the Three.js CDN and block unsafe inline scripts
        "content-security-policy":
          "script-src 'self' https://cdn.jsdelivr.net; object-src 'none'"
      }
    });
  }
};