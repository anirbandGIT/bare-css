// minify.js
const fs = require("fs");
const CleanCSS = require("clean-css");

// if (!fs.existsSync("dist")) fs.mkdirSync("dist");

// read the source file and minify it
const input = fs.readFileSync("src/bare.css", "utf8");
const output = new CleanCSS({ level: 2 }).minify(input);

// write a copy and a minified copy
fs.writeFileSync("dist/bare.css", input);
fs.writeFileSync("dist/bare.min.css", output.styles);

console.log("Build complete: dist/bare.css");
console.log("Build complete: dist/bare.min.css");
