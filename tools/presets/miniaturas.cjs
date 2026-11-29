/* Regenerate the catalog tiles from the shipped invitation, using Playwright and local Chrome. */
"use strict";
const fs = require("node:fs/promises");
const path = require("node:path");
const {pathToFileURL} = require("node:url");
const {chromium} = require("playwright");

(async () => {
  const dist = path.resolve(__dirname, "../../dist");
  const target = path.join(dist, "presets/miniaturas");
  await fs.mkdir(target, {recursive:true});
  const browser = await chromium.launch({channel:"chrome"});
  try {
    const page = await browser.newPage({viewport:{width:420,height:860}, deviceScaleFactor:1});
    await page.goto(pathToFileURL(path.join(dist,"muestra/index.html")).href);
    const ids = await page.locator("#presets option").evaluateAll(options => options.map(o => o.value));
    for (const id of ids) {
      await page.selectOption("#presets", id);
      await page.evaluate(() => document.fonts.ready);
      const cover = page.locator(".cover");
      const capture = await cover.screenshot({animations:"disabled"});
      const data = await cover.evaluate(async (el, source) => {
        const image = new Image(); image.src = "data:image/png;base64," + source;
        await image.decode();
        const canvas = document.createElement("canvas"); canvas.width=240; canvas.height=210;
        const c = canvas.getContext("2d"), scale=Math.min(canvas.width/image.width,canvas.height/image.height);
        c.fillStyle=getComputedStyle(el).backgroundColor; c.fillRect(0,0,canvas.width,canvas.height);
        c.imageSmoothingQuality="high";
        const w=image.width*scale,h=image.height*scale;
        c.drawImage(image,(canvas.width-w)/2,(canvas.height-h)/2,w,h);
        return canvas.toDataURL("image/webp",.8).split(",")[1];
      }, capture.toString("base64"));
      await fs.writeFile(path.join(target,id+".webp"),Buffer.from(data,"base64"));
    }
    console.log(ids.length+" miniaturas actualizadas.");
  } finally { await browser.close(); }
})().catch(error=>{console.error(error);process.exitCode=1;});
