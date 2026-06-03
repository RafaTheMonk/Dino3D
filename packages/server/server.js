// Servidor MVP zero-dependência (Node nativo). Serve a página do cliente e expõe
// o endpoint de combate usando o @dinos/core já portado. Sem Docker, sem npm install.
//   node packages/server/server.js   ->   http://localhost:3001
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { dinossauros, getDino, tierDe, combate } from "../core/src/index.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 3001;
const CLIENT = join(__dirname, "..", "client");
const ASSETS = join(__dirname, "..", "..", "assets");

const MIME = { ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
  ".gif": "image/gif", ".webp": "image/webp", ".json": "application/json" };

function json(res, code, data) {
  res.writeHead(code, { "content-type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(data));
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  // API: lista de dinos
  if (url.pathname === "/api/dinos") {
    return json(res, 200, dinossauros.map((d) => ({
      nome: d.nome, emoji: d.emoji, tipo: d.tipo, traco: d.traco,
      forca: d.forca, tier: tierDe(d.forca),
    })));
  }

  // API: resolve um combate ?a=Nome&b=Nome
  if (url.pathname === "/api/combate") {
    const A = getDino(url.searchParams.get("a"));
    const B = getDino(url.searchParams.get("b"));
    if (!A || !B) return json(res, 400, { erro: "passe ?a=<nome>&b=<nome> validos" });
    const r = combate({ ...A }, { ...B });
    return json(res, 200, {
      a: { nome: A.nome, emoji: A.emoji, poder: r.poderA, notas: r.la.notas },
      b: { nome: B.nome, emoji: B.emoji, poder: r.poderB, notas: r.lb.notas },
      vencedor: r.vencedor === "A" ? A.nome : B.nome,
    });
  }

  // Estático: assets (sprites). Protege contra path traversal.
  if (url.pathname.startsWith("/assets/")) {
    const rel = decodeURIComponent(url.pathname.slice("/assets/".length));
    const file = join(ASSETS, rel);
    if (!file.startsWith(ASSETS)) { res.writeHead(403); return res.end("forbidden"); }
    try {
      const buf = await readFile(file);
      const ext = file.slice(file.lastIndexOf(".")).toLowerCase();
      res.writeHead(200, { "content-type": MIME[ext] || "application/octet-stream",
        "cache-control": "public, max-age=86400" });
      return res.end(buf);
    } catch { res.writeHead(404); return res.end("asset nao encontrado"); }
  }

  // Estático: index.html do cliente
  if (url.pathname === "/" || url.pathname === "/index.html") {
    try {
      const html = await readFile(join(CLIENT, "index.html"));
      res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
      return res.end(html);
    } catch {
      res.writeHead(404); return res.end("index.html nao encontrado");
    }
  }

  res.writeHead(404); res.end("not found");
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Endpoint no ar: http://localhost:${PORT}`);
  console.log(`  GET /                 -> arena (navegador)`);
  console.log(`  GET /api/dinos        -> lista`);
  console.log(`  GET /api/combate?a=T-Rex&b=Megalodon`);
});
