// Fails the build when the content corpus breaks a rule (see validateCorpus in src/lib/content.ts).
// Rules include: at most three "Top changes" blocks per change page, anchors that resolve, an example label on every placeholder.
import { pathToFileURL } from "node:url";
import { corpus, validateCorpus } from "../src/lib/content";
import type { Corpus } from "../src/content/types";

/** Returns the process exit code: 0 when the content is valid, 1 when it is not. */
export function runContentCheck(c: Corpus, log: Pick<Console, "log" | "error"> = console): number {
  const problems = validateCorpus(c);
  if (problems.length > 0) {
    log.error(`Content check failed with ${problems.length} problem(s):`);
    for (const p of problems) log.error(`- ${p}`);
    return 1;
  }
  log.log(`Content check passed: ${c.series.length} series, ${c.editions.length} editions, ${c.changePages.length} change pages.`);
  return 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exit(runContentCheck(corpus));
}
