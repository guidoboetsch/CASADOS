/* Run against a static copy under its project prefix, with a fresh browser profile. */
"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const http = require("node:http");
const path = require("node:path");
const {chromium, webkit} = require("playwright");

const root = path.resolve(__dirname, "../../dist");
const mime = {".html":"text/html; charset=utf-8",".css":"text/css",".js":"text/javascript",".webp":"image/webp"};
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  const file = path.resolve(root, "." + url.pathname.replace(/^\/CASADOS/, ""));
  if (!file.startsWith(root + path.sep)) { res.writeHead(404).end(); return; }
  try { res.setHeader("Content-Type", mime[path.extname(file)] || "application/octet-stream"); res.end(await fs.readFile(file)); }
  catch { res.writeHead(404).end(); }
});
async function download(page) {
  const done = page.waitForEvent("download");
  await page.locator("#download").click();
  const stream = await (await done).createReadStream(), chunks = [];
  for await (const part of stream) chunks.push(part);
  return Buffer.concat(chunks).toString();
}
async function run(engine, base) {
  const browser = engine === "webkit" ? await webkit.launch() : await chromium.launch({channel:"chrome"});
  try {
    const context = await browser.newContext({viewport:{width:390,height:844},acceptDownloads:true});
    const page = await context.newPage(), errors = [];
    context.on("page", p => p.on("pageerror", e => errors.push(e.message)));
    page.on("pageerror", e => errors.push(e.message));
    page.on("response", response => { if(response.status()>=400) errors.push(response.status()+" "+response.url()); });
    await page.goto(base+"index.html?estilo=mapa-de-aventura#disenos");
    assert.equal(await page.locator("#sample-label").textContent(),"Mapa de aventura");
    for (const family of await page.locator("#design-family option").allTextContents()) {
      await page.selectOption("#design-family", {label:family});
      await page.locator("#catalog-options img").evaluateAll(imgs => Promise.all(imgs.map(img => img.decode())));
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
    }
    await page.locator("#design-family").selectOption({label:"Clásicos y de época"});
    await page.getByRole("radio",{name:"Filete",exact:true}).check();
    await page.locator("#open-sample").click();
    assert.equal(await page.locator("#presets").inputValue(),"filete");
    const ids = await page.locator("#presets option").evaluateAll(options => options.map(o => o.value));
    assert.equal(new Set(ids).size,30);
    for(const width of [320,390,430,844,1440]) {
      await page.setViewportSize({width,height:width===844?390:850});
      for(const id of ids) {
        await page.selectOption("#presets",id);
        await page.evaluate(()=>document.fonts.ready);
        assert.equal((await page.locator("h1").textContent()).trim(),"Guido y María");
        assert.equal(await page.locator(".cover time").getAttribute("datetime"),"2026-11-21");
        assert.match(await page.locator(".day").textContent(),/Darwin Tortugas · Salón Laguna/);
        assert.deepEqual(await page.locator(".schedule strong").allTextContents(),["17:30","18:00","19:00","20:30","3:30"]);
        assert.equal(await page.locator(".gift-list li").count(),30);
        const issues = await page.evaluate(() => {
          const cover = document.querySelector(".cover"), clip = cover.getBoundingClientRect(), bad = [];
          if(document.documentElement.scrollWidth > innerWidth+1) bad.push("page");
          for(const el of cover.querySelectorAll(".mark,h1,time")) {
            const range = document.createRange();range.selectNodeContents(el);
            if([...range.getClientRects()].some(r=>r.width && (r.left<clip.left-1 || r.right>clip.right+1 || r.bottom>clip.bottom+1 || r.top<clip.top-1))) bad.push(el.tagName);
          }
          return bad;
        });
        assert.deepEqual(issues,[],id+" a "+width+" px");
      }
    }
    await page.locator("#presets").selectOption("lacre");
    await page.locator("#elegir").click();
    await page.locator('[name="nombres"]').fill("Pareja de prueba");
    await page.locator("#quote button[type=submit]").click();
    assert.match(await page.locator("#draft").inputValue(),/Diseño elegido: Lacre/);
    await page.goto(base+"editor/index.html?estilo=merengue");
    assert.equal(await page.locator("#design").inputValue(),"merengue");
    await page.setViewportSize({width:320,height:740});
    await page.locator("#edit-names").fill("Alejandrina Montenegro y Maximiliano Villaverde");
    for(const id of ids) {
      await page.selectOption("#design",id);
      assert.equal(await page.locator("#preview h1").textContent(),"Alejandrina Montenegro y Maximiliano Villaverde");
    }
    await page.selectOption("#design","merengue");
    await page.waitForFunction(()=>document.getElementById("saved").textContent.includes("Guardado"));
    await page.reload();
    assert.equal(await page.locator("#edit-names").inputValue(),"Alejandrina Montenegro y Maximiliano Villaverde");
    const html = await download(page), offline = await context.newPage();
    const requests = [];
    await offline.route(/^https?:/, route => {requests.push(route.request().url());return route.abort();});
    await offline.setContent(html);
    assert.equal(await offline.locator("main").getAttribute("data-design"),"merengue");
    assert.match(await offline.locator("main").getAttribute("style"),/data:image\/webp;base64/);
    assert.equal(await offline.locator("h1").textContent(),"Alejandrina Montenegro y Maximiliano Villaverde");
    assert.ok(html.includes("SIL OPEN FONT LICENSE"));
    assert.deepEqual(requests,[]);
    // A partial older draft must never pick up the example couple's venue, map or gift items.
    await page.evaluate(()=>{
      const key="kaza:invitation-studio:v1", draft=JSON.parse(localStorage.getItem(key));
      delete draft.blocks.day.venue;delete draft.blocks.day.map;delete draft.blocks.gifts.items;
      localStorage.setItem(key,JSON.stringify(draft));
    });
    await page.reload();
    assert.doesNotMatch(await page.locator("#preview").innerText(),/Darwin Tortugas|Buceo en Tailandia/);
    await page.goto(base+"rsvp/index.html?estilo=merengue");
    assert.equal(await page.locator("html").getAttribute("data-estilo"),"merengue");
    assert.deepEqual(errors,[]);
    console.log(engine+" · 30 presets × 5 anchos; colección, ficha, consulta, edición y exportación local: OK");
  } finally { await browser.close(); }
}
(async()=>{await new Promise(r=>server.listen(0,"127.0.0.1",r));try{
  await run(process.argv[2]||"chrome","http://127.0.0.1:"+server.address().port+"/CASADOS/");
}finally{server.close();}})().catch(e=>{console.error(e);process.exitCode=1;});
