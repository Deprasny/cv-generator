import { readFileSync, writeFileSync, mkdirSync, existsSync } from "fs";
import { resolve, dirname } from "path";
import Handlebars from "handlebars";
import puppeteer from "puppeteer";

const ROOT = dirname(new URL(import.meta.url).pathname);

// Register Handlebars helpers
Handlebars.registerHelper("join", (arr, separator) => {
  if (Array.isArray(arr)) return arr.join(separator);
  return "";
});

Handlebars.registerHelper("stripProtocol", (url) => {
  return url.replace(/^https?:\/\//, "");
});

Handlebars.registerHelper("autolink", (text) => {
  const linked = text.replace(
    /(?:https?:\/\/)?(?:www\.)?[a-zA-Z0-9-]+\.[a-zA-Z0-9-]+\.(go\.id|com|org|net|io|dev|id|co\.id|info|app|co\.kr|kr)(\/[^\s,)]*)?/g,
    (match) => {
      const href = match.startsWith("http") ? match : `https://${match}`;
      const display = match.replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/.*$/, "");
      return `<a href="${href}">${display}</a>`;
    }
  );
  return new Handlebars.SafeString(linked);
});

async function generate() {
  // Read inputs
  const resumeData = JSON.parse(
    readFileSync(resolve(ROOT, "resume.json"), "utf-8")
  );
  const templateSource = readFileSync(
    resolve(ROOT, "template.hbs"),
    "utf-8"
  );
  const cssContent = readFileSync(resolve(ROOT, "style.css"), "utf-8");

  // Compile template
  const template = Handlebars.compile(templateSource);
  let html = template(resumeData);

  // Inline the CSS for PDF generation
  html = html.replace(
    '<link rel="stylesheet" href="style.css">',
    `<style>${cssContent}</style>`
  );

  // Ensure output directory exists
  const outputDir = resolve(ROOT, "output");
  if (!existsSync(outputDir)) {
    mkdirSync(outputDir, { recursive: true });
  }

  // Write HTML
  const htmlPath = resolve(outputDir, "resume.html");
  writeFileSync(htmlPath, html);
  console.log(`HTML generated: ${htmlPath}`);

  // Generate PDF with Puppeteer
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();
  await page.setViewport({ width: 816, height: 1056 });
  await page.setContent(html, { waitUntil: "networkidle0" });

  const pdfPath = resolve(outputDir, "resume.pdf");
  await page.pdf({
    path: pdfPath,
    format: "Letter",
    landscape: false,
    margin: { top: "0", right: "0", bottom: "0", left: "0" },
    printBackground: true,
    preferCSSPageSize: true,
  });

  await browser.close();
  console.log(`PDF generated: ${pdfPath}`);
}

generate().catch((err) => {
  console.error("Error generating resume:", err);
  process.exit(1);
});
