/* Playwright against the real static entry, also under the Pages prefix. Never sends email. */
"use strict";
const assert = require("node:assert/strict"), fs = require("node:fs/promises"), http = require("node:http");
const path = require("node:path"), {pathToFileURL} = require("node:url"), {chromium, webkit} = require("playwright");
const root = path.resolve(__dirname,"../../dist"), capture = process.env.KAZA_PORTADA_QA_DIR;
const types = {".html":"text/html; charset=utf-8",".css":"text/css",".js":"text/javascript",".webp":"image/webp"};
const server = http.createServer(async (req,res) => {
  const url = new URL(req.url,"http://localhost");
  if (req.method !== "GET" || !url.pathname.startsWith("/CASADOS/")) { res.writeHead(404).end(); return; }
  const file = path.resolve(root,url.pathname.slice("/CASADOS/".length) || "index.html");
  if (!file.startsWith(root + path.sep)) { res.writeHead(404).end(); return; }
  try { const bytes=await fs.readFile(file); res.writeHead(200,{"Content-Type":types[path.extname(file)] || "application/octet-stream"}).end(bytes); }
  catch { res.writeHead(404).end(); }
});
const links = ["Diseños","El casamiento","Conocenos","Precios","Contactanos"];
const bodyOf = href => {
  const mail = new URL(href);
  assert.equal(mail.protocol,"mailto:"); assert.equal(mail.pathname,"gboetsch93+kaza@gmail.com");
  assert.equal(mail.searchParams.get("subject"),"Consulta KAZA"); return mail.searchParams.get("body") || "";
};
async function check(engine,base) {
  const browser = engine === "webkit" ? await webkit.launch() : await chromium.launch({channel:"chrome"});
  try {
    const ctx = await browser.newContext({viewport:{width:390,height:844},reducedMotion:"reduce"});
    const errors=[], outgoing=[];
    await ctx.route(/^https?:/,route=>{
      if (new URL(route.request().url()).origin === new URL(base).origin && route.request().method() === "GET") return route.continue();
      outgoing.push(route.request().url()); return route.abort();
    });
    const p = await ctx.newPage();
    p.on("pageerror",e=>errors.push(e.message));
    p.on("response",r=>{if(r.status()>=400)errors.push(r.status()+" "+r.url());});
    const entry=await p.goto(base); assert.ok(entry && entry.ok());
    const nav=p.getByRole("navigation",{name:"Principal"}), plan=p.locator("[name=paquete]"), draft=p.locator("#draft");
    assert.equal(await p.locator("a[href*=editor]").count(),0);
    assert.equal(await p.getByText(/consult(?:ar|á) por (?:mi|tu) fecha/i).count(),0);
    assert.equal(await p.getByRole("heading",{name:"Somos María y Guido."}).count(),1);
    assert.deepEqual(await p.locator("#precios h3").allTextContents(),["Básico","Personalizado"]);
    assert.equal(await p.locator("#demo .case-link").getAttribute("href"),"https://casamientomyg.com.ar/");
    for (const width of [320,390,680,768,1440]) {
      await p.setViewportSize({width,height:850});
      const rects=[];
      for (const label of links) {
        const link=nav.getByRole("link",{name:label,exact:true}); assert.ok(await link.isVisible());
        const b=await link.boundingBox(); assert.ok(b.x>=0 && b.x+b.width<=width+1 && b.height>=44); rects.push(b);
        assert.equal(await p.locator(await link.getAttribute("href")).count(),1);
      }
      for (const [i,a] of rects.entries()) for (const b of rects.slice(i+1))
        assert.ok(a.x+a.width<=b.x+1 || b.x+b.width<=a.x+1 || a.y+a.height<=b.y+1 || b.y+b.height<=a.y+1);
      const cards=await p.locator(".plan-card").all();
      const [a,b]=await Promise.all(cards.map(card=>card.boundingBox()));
      assert.ok(width<=700 ? b.y>=a.y+a.height-1 : Math.abs(a.y-b.y)<2);
      assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
      if(capture && engine==="chrome" && (width===390 || width===1440)){
        await fs.mkdir(capture,{recursive:true}); await p.locator("#precios").screenshot({path:path.join(capture,"precios-"+width+".png")});
      }
    }
    await nav.getByRole("link",{name:"Contactanos"}).click();assert.equal(await plan.inputValue(),"");assert.ok(await p.locator("#consult-design").isHidden());
    await p.locator("[name=nombres]").fill("Pareja de prueba");await p.getByRole("button",{name:"Preparar mi consulta"}).click();
    assert.doesNotMatch(await draft.inputValue(),/Diseño elegido|Básico|Personalizado|Fecha estimada/);
    // Exercise the actual selector, including explicitly choosing the initially displayed design.
    await nav.getByRole("link",{name:"Diseños",exact:true}).click();
    await p.getByRole("radio",{name:"Cine",exact:true}).click(); assert.equal(await p.locator("#consult-style").inputValue(),"Cine");
    await p.locator("#design-family").selectOption({label:"Clásicos y de época"});await p.getByRole("radio",{name:"Filete",exact:true}).check();
    await nav.getByRole("link",{name:"Precios"}).click();
    await p.getByRole("link",{name:"Consultar precio del Básico"}).click();
    assert.ok(await p.locator("#contact-title").evaluate(el=>{const r=el.getBoundingClientRect();return r.bottom>0 && r.top<innerHeight;}));
    assert.equal(await plan.inputValue(),"basico");assert.match(await draft.inputValue(),/precio del paquete Básico/);assert.match(await draft.inputValue(),/Diseño elegido: Filete/);
    await p.locator("[name=mensaje]").fill("¿Podemos usar fotos en blanco y negro?");await p.locator("[name=fecha]").fill("2028-08-09");
    await nav.getByRole("link",{name:"Precios"}).click();await p.getByRole("link",{name:"Pedir presupuesto a medida"}).click();
    assert.equal(await plan.inputValue(),"personalizado"); const msg=await draft.inputValue();
    for(const part of ["Personalizado","Filete","09/08/2028","blanco y negro","Pareja de prueba"]) assert.ok(msg.includes(part));
    assert.ok(!msg.includes("Básico")); assert.equal(bodyOf(await p.locator("#email-draft").getAttribute("href")),msg);
    assert.equal(bodyOf(await p.locator("#contact-email").getAttribute("href")),msg);
    await p.evaluate(()=>{Object.defineProperty(navigator,"clipboard",{configurable:true,value:{writeText:async text=>{window.copiaDePrueba=text;}}});});
    await p.getByRole("button",{name:"Copiar consulta"}).click();assert.equal(await p.evaluate(()=>window.copiaDePrueba),msg);
    await p.evaluate(()=>{Object.defineProperty(navigator,"clipboard",{configurable:true,value:{writeText:async()=>{throw Error("No disponible");}}});});
    await p.getByRole("button",{name:"Copiar consulta"}).click();
    assert.deepEqual(await draft.evaluate(el=>[el.selectionStart,el.selectionEnd]),[0,msg.length]);
    assert.ok(!p.url().includes("Pareja") && !p.url().includes("negro"));
    await plan.selectOption("");assert.equal(new URL(p.url()).hash,"#contacto");assert.doesNotMatch(await draft.inputValue(),/paquete (Básico|Personalizado)/);
    await p.goto(base+"?estilo=lacre#contacto-basico");assert.equal(await plan.inputValue(),"basico");
    assert.match(bodyOf(await p.locator("#contact-email").getAttribute("href")),/Diseño elegido: Lacre/);
    for(const alias of ["nosotros","consulta"]) {await p.goto(base+"#"+alias);assert.equal(await p.locator(":target").getAttribute("id"),alias);}
    await p.goto(base+"?estilo=filete#disenos");
    await Promise.all([p.waitForURL("**/muestra/index.html?estilo=filete"),p.locator("#open-sample").click()]);
    await p.locator("#presets option[value=filete]").waitFor({state:"attached"});
    const samples=await p.locator("#presets option").evaluateAll(options=>options.map(o=>o.value));
    assert.equal(new Set(samples).size,30);
    for(const id of samples){
      await p.locator("#presets").selectOption(id);
      assert.equal(await p.locator("#invitacion").getAttribute("data-design"),id);
      assert.equal(await p.locator("#invitacion h1").textContent(),"Guido y María");
    }
    await p.locator("#presets").selectOption("lacre");
    await Promise.all([p.waitForURL("**/index.html?estilo=lacre#contacto"),p.locator("#elegir").click()]);
    assert.equal(await p.locator("#consult-style").inputValue(),"Lacre");
    await Promise.all([p.waitForURL("**/muestra/index.html?estilo=lacre"),p.locator("#open-sample").click()]);
    await Promise.all([p.waitForURL("**/rsvp/index.html?estilo=lacre"),p.getByRole("link",{name:"Ver ejemplo de confirmación"}).click()]);
    assert.equal(await p.locator("html").getAttribute("data-rsvp"),"demo");
    assert.match(await p.locator("#aviso").textContent(),/No se envía ni se guarda/);
    if(new URL(base).hostname==="127.0.0.1"){
      await p.goto(pathToFileURL(path.join(root,"index.html")).href+"#contacto-personalizado");assert.equal(await plan.inputValue(),"personalizado");
      await plan.selectOption("basico");assert.equal(await plan.inputValue(),"basico");
    }
    assert.deepEqual(errors,[]);assert.deepEqual(outgoing,[]);await ctx.close();
    const offline=await browser.newContext({javaScriptEnabled:false});const n=await offline.newPage();await n.goto(base+"#precios");
    assert.match(bodyOf(await n.locator('[data-paquete="basico"]').getAttribute("href")),/Básico/);
    assert.match(bodyOf(await n.locator('[data-paquete="personalizado"]').getAttribute("href")),/Personalizado/);
    assert.ok(await n.locator("#quote").isHidden());assert.ok(await n.locator("#contact-email").isVisible());await offline.close();
    console.log(engine+" "+base+": cinco anchos, paquetes, consulta, treinta muestras, demo de asistencia, anclas anteriores y alternativa sin JS: OK");
  } finally { await browser.close(); }
}
(async()=>{if(process.argv.includes("--public"))return check(process.argv[2],"https://guidoboetsch.github.io/CASADOS/");
  await new Promise(r=>server.listen(0,"127.0.0.1",r));try{
  await check(process.argv[2]||"chrome","http://127.0.0.1:"+server.address().port+"/CASADOS/");
}finally{server.close();}})().catch(e=>{console.error(e);process.exitCode=1;});
