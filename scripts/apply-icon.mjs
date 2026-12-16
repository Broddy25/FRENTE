import fs from "node:fs";
import path from "node:path";

const src = path.resolve("assets/icon.png");
const resRoot = path.resolve("android/app/src/main/res");

if (!fs.existsSync(src) || !fs.existsSync(resRoot)) {
  process.exit(0);
}

const mipmaps = ["mipmap-mdpi", "mipmap-hdpi", "mipmap-xhdpi", "mipmap-xxhdpi", "mipmap-xxxhdpi"];
for (const dir of mipmaps) {
  const targetDir = path.join(resRoot, dir);
  if (!fs.existsSync(targetDir)) continue;
  for (const name of ["ic_launcher.png", "ic_launcher_round.png", "ic_launcher_foreground.png"]) {
    fs.copyFileSync(src, path.join(targetDir, name));
  }
}

const bgPath = path.join(resRoot, "values/ic_launcher_background.xml");
if (fs.existsSync(bgPath)) {
  fs.writeFileSync(
    bgPath,
    '<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#F3B215</color>\n</resources>\n',
    "utf8",
  );
}

console.log("Icono de La Termita aplicado al proyecto Android.");
