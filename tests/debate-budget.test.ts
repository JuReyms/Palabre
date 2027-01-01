/** @file Mesure hors ligne du contexte réellement reçu sur stdin, synthèse comprise. */
import assert from "node:assert/strict";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { loadProjectFiles } from "../src/context.js";
import { runDebate } from "../src/orchestrator.js";
import type { PalabreConfig } from "../src/types.js";

test("Débat : mesurer chaque envoi complet au plafond des fichiers", async (t) => {
  const dir = await mkdtemp(join(tmpdir(), "palabre-budget-"));
  t.after(() => rm(dir, { recursive: true, force: true }));

  // Trois fichiers de 64 Kio. Les caractères multioctets distinguent octets et longueur JS.
  const paths: string[] = [];
  for (const letter of ["é", "à", "ç"]) {
    const path = `fichier-${paths.length}.txt`;
    await writeFile(join(dir, path), letter.repeat(32 * 1024));
    paths.push(path);
  }
  const files = await loadProjectFiles(paths, dir);
  const fileBytes = files.reduce((sum, file) => sum + file.sizeBytes, 0);
  assert.equal(fileBytes, 192 * 1024);

  // Chaque processus ne reçoit son chemin de capture que par argv, hors du prompt.
  function probe(name: string): PalabreConfig["agents"][string] {
    return {
      type: "cli",
      command: process.execPath,
      args: ["-e", `
        const fs = require("node:fs");
        const chunks = [];
        process.stdin.on("data", chunk => chunks.push(chunk));
        process.stdin.on("end", () => {
          fs.writeFileSync(process.argv[1], Buffer.concat(chunks));
          console.log(process.argv[2] + " : " + "réponse ".repeat(512));
        });
      `, join(dir, name), name],
      promptMode: "stdin",
      role: "reviewer"
    };
  }

  const topic = "Comparer les trois fichiers fictifs";
  const result = await runDebate({
    agents: { alpha: probe("alpha"), beta: probe("beta"), bilan: probe("bilan") }
  }, {
    mode: "debate", language: "fr", topic, files,
    agentA: "alpha", agentB: "beta", turns: 2, earlyStopOnAgreement: false,
    summaryEnabled: true, summaryAgent: "bilan", pullModels: false, plainOutput: true,
    session: {
      startedAt: "2026-01-01T00:00:00.000Z", localDate: "2026-01-01",
      timeZone: "Europe/Paris", cwd: "/projet-fictif"
    }
  });
  assert.equal(result.failure, undefined);
  assert.deepEqual(
    result.messages.map((message) => message.content),
    ["alpha", "beta"].map((name) => `${name} : ${"réponse ".repeat(512)}`.trimEnd())
  );
  assert.equal(result.summary?.agent, "bilan");

  let total = 0;
  for (const [index, name] of ["alpha", "beta", "bilan"].entries()) {
    const bytes = await readFile(join(dir, name));
    const prompt = bytes.toString("utf8");
    assert.ok(prompt.includes(topic));
    assert.ok(prompt.includes("/projet-fictif"));
    for (const file of files) assert.ok(prompt.includes(file.content), file.path);
    const history = result.messages.slice(0, index);
    for (const message of history) assert.ok(prompt.includes(message.content), message.agent);
    const historyBytes = history.reduce((sum, message) => sum + Buffer.byteLength(message.content), 0);
    assert.ok(bytes.length > fileBytes + historyBytes);
    total += bytes.length;
    t.diagnostic(`${name} : ${bytes.length} octets UTF-8, dont ${fileBytes} de fichiers et ${historyBytes} de réponses précédentes`);
  }
  t.diagnostic(`Total transmis : ${total} octets UTF-8`);
});
