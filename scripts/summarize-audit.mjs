import fs from "node:fs";
const folder = "docs/audits";
const files = fs.readdirSync(folder).filter(name => name.startsWith("final-lighthouse-"));
let output = "# Production Lighthouse measurements\n\nSingle-run local Lighthouse 13.9.1 measurements using installed Edge and software WebGL. Mobile uses Lighthouse simulated throttling. These are laboratory results, not real-user measurements. All runs precede the final container-query-only diagram reflow fix. The earlier observer baseline and after samples are in baseline.json and after.json. No pre-change Lighthouse scores were collected.\n\n";
output += "| Mode / page | Performance | Accessibility | Best Practices | SEO | FCP ms | LCP ms | TBT ms | CLS |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- |\n";
for (const file of files) {
 const result = JSON.parse(fs.readFileSync(folder + "/" + file, "utf8"));
 const score = name => Math.round(result.categories[name].score * 100);
 const metric = name => Math.round(result.audits[name].numericValue);
 output += "| " + file.replace("final-lighthouse-", "").replace(".json", "") + " | " +
 [score("performance"), score("accessibility"), score("best-practices"), score("seo"), metric("first-contentful-paint"), metric("largest-contentful-paint"), metric("total-blocking-time"), result.audits["cumulative-layout-shift"].numericValue].join(" | ") + " |\n";
}
output += "\n## Transferred resources\n\nSizes are bytes reported by Lighthouse, including HTML. Inline SVG is part of the document.\n\n| Mode / page | JavaScript | Fonts | Images | CSS | Document | Other | Total |\n| --- | --- | --- | --- | --- | --- | --- | --- |\n";
for (const file of files) {
 const result = JSON.parse(fs.readFileSync(folder + "/" + file, "utf8"));
 const resources = result.audits["resource-summary"].details.items;
 const bytes = type => resources.find(item => item.resourceType === type)?.transferSize ?? 0;
 output += "| " + file.replace("final-lighthouse-", "").replace(".json", "") + " | " + ["script","font","image","stylesheet","document","other","total"].map(bytes).join(" | ") + " |\n";
}
output += "\nThe mobile homepage trace reports an unattributed 10,000ms task. Its root cause remains unresolved. Do not interpret the score as a proven code regression or a physical-device result. The first mobile reports named lighthouse-mobile-* were collected during overlapping audit work and are retained only as diagnostic evidence. Final reports were run sequentially after the other browser checks completed.\n";
fs.writeFileSync("docs/audits/PERFORMANCE.md", output);
