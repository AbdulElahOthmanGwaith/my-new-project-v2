const fs = require("fs");
const path = require("path");

describe("file upload rendering safety", () => {
  const source = fs.readFileSync(path.join(__dirname, "..", "script.js"), "utf8");

  test("defines an HTML escaping helper for untrusted file names", () => {
    expect(source).toMatch(/function escapeHtml\(value\)/);
    expect(source).toMatch(/String\(value\)\.replace\(\/\[&<>"/);
  });

  test("escapes the file name before inserting it into the file item template", () => {
    expect(source).toMatch(/<span class="file-name">\$\{escapeHtml\(file\.name\)\}<\/span>/);
    expect(source).not.toMatch(/<span class="file-name">\$\{file\.name\}<\/span>/);
  });
});
