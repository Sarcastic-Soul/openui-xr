import { existsSync } from "node:fs";
import { resolve } from "node:path";
import type { IncomingMessage, ServerResponse } from "node:http";
import { defineConfig, type Plugin } from "vite";

// The demo's live mode: POST /api/generate { prompt, current? } streams OpenUI Lang from OpenUI
// Gateway. With `current` (the program on screen) it asks for an edit-mode patch instead.
// The key stays on this server: THESYS_API_KEY from the environment, or from .env.local or .env
// in this folder (both gitignored). It is never sent to the browser.
const GATEWAY = "https://api.thesys.dev/v1/chat/completions";
const MODEL = process.env.OPENUI_XR_MODEL ?? "google/gemini-4-hydrogen-free";

function loadKey(): string | undefined {
  for (const name of [".env.local", ".env"]) {
    if (process.env.THESYS_API_KEY) break;
    const file = resolve(import.meta.dirname, name);
    if (!existsSync(file)) continue;
    try {
      process.loadEnvFile(file);
    } catch {
      // Not readable as an env file: try the next one.
    }
  }
  return process.env.THESYS_API_KEY;
}

async function readBody(req: IncomingMessage): Promise<string> {
  let body = "";
  for await (const chunk of req) body += chunk;
  return body;
}

function generate(): Plugin {
  const prompts = new Map<boolean, string>();
  return {
    name: "openui-xr-generate",
    configureServer(server) {
      server.middlewares.use("/api/generate", async (req: IncomingMessage, res: ServerResponse) => {
        if (req.method !== "POST") {
          res.statusCode = 405;
          return res.end();
        }
        const key = loadKey();
        if (!key) {
          res.statusCode = 503;
          return res.end("Live mode needs THESYS_API_KEY on the demo server (see README).");
        }
        let prompt = "";
        let current = "";
        try {
          const body = JSON.parse(await readBody(req));
          prompt = String(body.prompt ?? "").slice(0, 2000);
          current = typeof body.current === "string" ? body.current.slice(0, 40000) : "";
        } catch {
          res.statusCode = 400;
          return res.end("Send JSON: { prompt, current? }");
        }
        const edit = current.trim().length > 0;
        if (!prompts.has(edit)) {
          const mod = await server.ssrLoadModule("/src/server-prompt.ts");
          prompts.set(edit, mod.systemPrompt(edit) as string);
        }
        const systemPrompt = prompts.get(edit)!;
        // Edit mode: the model sees the program on screen and answers with changed statements only.
        const user = edit ? `The current UI:\n\n\`\`\`openui\n${current}\n\`\`\`\n\nChange it: ${prompt}` : prompt;
        const upstream = await fetch(GATEWAY, {
          method: "POST",
          headers: { "content-type": "application/json", authorization: `Bearer ${key}` },
          body: JSON.stringify({
            model: MODEL,
            stream: true,
            messages: [
              { role: "system", content: systemPrompt },
              { role: "user", content: user },
            ],
          }),
        }).catch((e: Error) => e);
        if (upstream instanceof Error || !upstream.ok || !upstream.body) {
          res.statusCode = 502;
          const detail = upstream instanceof Error ? upstream.message : await upstream.text().catch(() => "");
          return res.end(`Gateway error: ${detail.slice(0, 400)}`);
        }
        res.setHeader("content-type", "text/plain; charset=utf-8");
        res.setHeader("x-model", MODEL);
        res.setHeader("x-edit", edit ? "1" : "0");
        // Server-sent events from the gateway: forward only the text.
        const decoder = new TextDecoder();
        let buffer = "";
        for await (const chunk of upstream.body as unknown as AsyncIterable<Uint8Array>) {
          buffer += decoder.decode(chunk, { stream: true });
          let nl: number;
          while ((nl = buffer.indexOf("\n")) >= 0) {
            const line = buffer.slice(0, nl).trim();
            buffer = buffer.slice(nl + 1);
            if (!line.startsWith("data:")) continue;
            const data = line.slice(5).trim();
            if (data === "[DONE]") continue;
            try {
              const json = JSON.parse(data);
              if (json.error) {
                res.write(`\n// Gateway: ${json.error.message ?? "error"}\n`);
                continue;
              }
              const text = json.choices?.[0]?.delta?.content;
              if (text) res.write(text);
            } catch {
              // A partial or non-JSON line: skip it.
            }
          }
        }
        res.end();
      });
    },
  };
}

export default defineConfig({
  root: "demo",
  publicDir: "public",
  plugins: [generate()],
  build: { outDir: "dist", emptyOutDir: true, chunkSizeWarningLimit: 4000 },
  // PORT picks another port (the demo links in the README use the default).
  server: { port: Number(process.env.PORT) || 5301, strictPort: true },
  // @iwer/devui ships its own three; use one copy.
  resolve: { dedupe: ["three"] },
});
