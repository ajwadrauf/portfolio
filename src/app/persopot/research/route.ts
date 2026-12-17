import { readFile } from "node:fs/promises";
import { join } from "node:path";
import records from "./records.json";
import images from "./images.json";

// The supplied study owns its document, keyboard controls and viewer.
// Render one static document so its styles and listeners stay on this route.
export const dynamic = "force-static";

export async function GET() {
  const template = await readFile(join(process.cwd(), "src/app/persopot/research/study.html"), "utf8");
  const html = template.replace(/\{\{(records|images)\}\}/g, (_, id) =>
    JSON.stringify(id === "records" ? records : images).replaceAll("<", "\\u003c")
  );
  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8" } });
}
