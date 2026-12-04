import { chmodSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { TextDecoder } from "node:util";

try {
  const bytes = readFileSync(new URL("./bill.txt", import.meta.url));
  const text = new TextDecoder("utf-8", {
    fatal: true,
    ignoreBOM: true,
  }).decode(bytes);

  if (!text.endsWith("\n") || text.endsWith("\n\n")) {
    throw new Error("bill.txt must end with exactly one LF.");
  }

  const message = text.slice(0, -1);
  if (/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/u.test(message)) {
    throw new Error("bill.txt must be a single line without control or separator characters.");
  }

  if (message.trim().length === 0) {
    throw new Error("bill.txt must contain a nonempty message.");
  }

  const wordCount = message.trim().split(/\s+/u).length;
  if (wordCount > 20) {
    throw new Error(`bill.txt contains ${wordCount} words; the limit is 20.`);
  }

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (outputDir !== undefined) {
    if (outputDir.length === 0) {
      throw new Error("MAKEFUN_OUTPUT_DIR must not be empty when set.");
    }

    if (!statSync(outputDir).isDirectory()) {
      throw new Error("MAKEFUN_OUTPUT_DIR must name an existing directory.");
    }

    const artifactPath = join(outputDir, "entry.txt");
    writeFileSync(artifactPath, bytes, { mode: 0o644 });
    chmodSync(artifactPath, 0o644);
  }

  writeFileSync(1, bytes);
} catch (error) {
  process.exitCode = 1;
  const detail = error instanceof Error ? error.message : String(error);
  writeFileSync(2, `api-bill: ${detail}\n`);
}
