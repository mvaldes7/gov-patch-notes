// Fails the build when the content corpus breaks a rule (see validateCorpus in src/lib/content.ts).
import { corpus, validateCorpus } from "../src/lib/content";

const problems = validateCorpus(corpus);
if (problems.length > 0) {
  console.error(`Content check failed with ${problems.length} problem(s):`);
  for (const p of problems) console.error(`- ${p}`);
  process.exit(1);
}
console.log(
  `Content check passed: ${corpus.series.length} series, ${corpus.editions.length} editions, ${corpus.changePages.length} change pages.`,
);
