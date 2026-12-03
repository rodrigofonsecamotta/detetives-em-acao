<script>
(async function(){
const out=[];const errs=[];
window.addEventListener("error",e=>errs.push(e.message+" @"+e.lineno));
const w=ms=>new Promise(r=>setTimeout(r,ms));
const q=s=>document.querySelector(s);
const click=async s=>{const el=q(s);if(!el){out.push("FALTA: "+s);return false;}el.click();await w(30);return true;};
const SOL={
 apito:{lab:{c1:"lama",a1:"inv"},card:{sus:"bia",pista:"vestiario",logic:"a"}},
 bolo:{lab:{c1:"glace",a1:"inv",a2:"lib"},card:{sus:"theo",pista:"cozinha",logic:"a"}},
 atlas:{lab:{c1:"cartao",op:"E",c2:"ficou",a1:"inv",a2:"lib"},bad:{op:"OU"},card:{sus:"rafa",pista:"estante",logic:"a"}},
 tinta:{lab:{c1:"avental",op:"OU",c2:"tenis",a1:"inv",a2:"lib"},bad:{op:"E"},card:{sus:"clara",pista:"almox",logic:"a"}},
 pipoca:{lab:{c1:"cuidou",a1:"perg",c2:"passou",a2:"hora",a3:"lib"},bad:{c1:"passou",c2:"cuidou"},card:{sus:"yuri",pista:"cantina",logic:"a"}},
 trofeu:{lab:{c1:"bone",op:"OU",c2:"mochila",a1:"inv",a2:"outra"},bad:{op:"E"},card:{sus:"ana",pista:"sala",evid:"informatica",logic:"a"}}
};
async function fill(lab){for(const [slot,val] of Object.entries(lab)){await click(`[data-slot="${slot}"]`);await click(`[data-chip="${val}"]`);}}
await click("[data-teacher]");
for(const id of Object.keys(SOL)){
  const s=SOL[id];const r=[id];
  await click(`[data-case="${id}"]`);
  await click('.btn[data-go="explorar"]');await w(50);
  const rooms=[...document.querySelectorAll("[data-room]")].map(b=>b.dataset.room);
  for(const k of rooms){await click(`[data-room="${k}"]`);
    if(q("#sheet [data-lock]")){const vals=[...document.querySelectorAll("#sheet [data-lock]")].map(b=>b.dataset.val);let tries=0;
      for(const v of vals){await click(`#sheet [data-lock][data-val="${v}"]`);tries++;if(q("#sheet .clue-big"))break;}
      r.push(k+":"+(q("#sheet .clue-big")?"ok"+tries:"X"));}
    if(q("#sheet [data-run-puz]")){await click("#sheet [data-run-puz]");r.push("puzFalso:"+(q("#sheet .fb.bad")?"ok":"X"));
      const tg=[...document.querySelectorAll("[data-toggle]")].map(b=>b.dataset.toggle);
      for(const t of tg){await click(`[data-toggle="${t}"]`);if(id==="pipoca")break;}
      await click("#sheet [data-run-puz]");r.push("puz:"+(q("#sheet .fb.ok")?"ok":"X "+((q("#sheet .fb")||{}).textContent)));}
    await click("#sheet [data-close]");
  }
  r.push("inv:"+document.querySelectorAll(".item:not(.empty)").length+"/"+rooms.length);
  await click('.btn[data-go="laboratorio"]');await w(50);
  if(s.bad){await fill(Object.assign({},s.lab,s.bad));await click("[data-lab-run]");r.push("labErrado:"+(q(".fb.bad")?"ok":"X"));await click("[data-lab-clear]");}
  await fill(s.lab);await click("[data-lab-run]");r.push("lab:"+(q(".fb.ok")?"ok":"X "+(q(".fb")||{}).textContent));
  await click('.btn[data-go="interrogatorio"]');await w(50);
  for(const who of [...document.querySelectorAll("[data-who]")].map(b=>b.dataset.who)){await click(`[data-who="${who}"]`);
    const ids=[...document.querySelectorAll('[data-val="V"]')].map(b=>b.dataset.mark);for(const m of ids)await click(`[data-mark="${m}"][data-val="V"]`);}
  await click("[data-check]");r.push("inter:"+document.querySelectorAll(".explain").length+"expl,"+document.querySelectorAll(".pola .done").length+"feitos");
  await click('.btn[data-go="deducao"]');await w(50);for(const b of [...document.querySelectorAll('[data-dchoice][data-val="keep"]')])await click(`[data-dchoice="${b.dataset.dchoice}"][data-val="keep"]`);
  await click("[data-ded-run]");const nw=document.querySelectorAll(".dcard.wrong").length;r.push("dedErradas:"+nw);
  for(const card of [...document.querySelectorAll(".dcard.wrong [data-val=out]")].map(b=>b.dataset.dchoice))await click(`[data-dchoice="${card}"][data-val="out"]`);
  await click("[data-ded-run]");r.push("ded:"+(q(".fb.ok")?"ok":"X "+(q(".fb")||{}).textContent));
  await click('.btn[data-go="provas"]');await w(50);
  await click('[data-conclude]');r.push("vazio:"+(q(".fb.bad")?"ok":"X"));
  for(const [f,v] of Object.entries(s.card))await click(`[data-card="${f}"][data-val="${v}"]`);
  await click("[data-conclude]");r.push("cartao:"+(q(".stampbig")?"ok":"X "+[...document.querySelectorAll(".ferr,.fb.bad")].map(e=>e.textContent).join("|")));
  await click('[data-go="central"]');await w(50);
  out.push(r.join("  "));
}
out.push("resolvidos: "+document.querySelectorAll(".ccard .badge[style*=ok]").length);
out.push("imagens quebradas: "+[...document.images].filter(i=>i.complete&&!i.naturalWidth).map(i=>i.src).join(",")||"0");
out.push("ERROS JS: "+(errs.join(" | ")||"nenhum"));
const pre=document.createElement("pre");pre.id="RESULT";pre.textContent=out.join("\n");document.body.appendChild(pre);
})();
</script>
