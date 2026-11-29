function settings(){
var th=cfg.theme;
$("app").innerHTML='<h3>Vzhled</h3><div class="row">'
+[["","Podle telefonu"],["light","Světlý"],["dark","Tmavý"]].map(function(o){return '<button data-a="theme:'+o[0]+'" style="'+(th===o[0]?"background:var(--sel);border-color:var(--acc)":"")+'">'+o[1]+'</button>'}).join("")+'</div>'
+'<h3>Jazyk</h3><div class="row">'+[["cs","Čeština"],["sk","Slovenčina"]].map(function(o){return '<button data-a="lang:'+o[0]+'" style="'+(LANG===o[0]?"background:var(--sel);border-color:var(--acc)":"")+'">'+o[1]+'</button>'}).join("")+'</div>'
+'<h3>Heslo</h3><input class="in" id="pw" type="password" placeholder="Nové heslo (min. 4 znaky)" autocomplete="new-password"><div class="row"><button data-a="setpw">'+(cfg.pw?"Změnit heslo":"Nastavit heslo")+'</button>'+(cfg.pw?'<button data-a="rmpw">Odebrat heslo</button>':"")+'</div><p class="note" id="msg">Heslo jen zamyká otevření aplikace, záznamy v prohlížeči nešifruje.</p>'
+'<h3>Kolonky v deníku</h3>'+FIELDS.map(function(f,i){return '<div class="fr"><input class="in" data-fi="'+i+'" aria-label="Název kolonky"><button data-a="delf:'+i+'" aria-label="Skrýt kolonku">✕</button></div>'}).join("")+'<div class="fr"><input class="in" id="nf" placeholder="Nová kolonka (např. Sport)"><button data-a="addf">Přidat</button></div><p class="note">Název kolonky přepíšeš přímo. Skrytá kolonka zmizí, zápisy v ní ale zůstanou uložené.</p>'
+'<h3>Záloha</h3><p class="note" style="margin:0">'+bkInfo()+'</p><textarea class="in" id="bk" readonly rows="4" style="overflow:auto;height:100px;background-image:none"></textarea><div class="row"><button data-a="copy">Zkopírovat zálohu</button></div><p class="note">Zkopírovaný text si ulož třeba do poznámek.</p>'
+'<h3>Obnova</h3><textarea class="in" id="rs" rows="4" placeholder="Sem vlož zálohu" style="overflow:auto;height:100px;background-image:none"></textarea><div class="row"><button data-a="restore">Obnovit ze zálohy</button></div>';
$("bk").value=JSON.stringify({v:1,data:S});
$("app").querySelectorAll("[data-fi]").forEach(function(inp){var i=+inp.dataset.fi;inp.value=T(FIELDS[i][1]);inp.oninput=function(){var a=FIELDS.map(function(f){return f.slice()});a[i][1]=inp.value;setF(a);$("bk").value=JSON.stringify({v:1,data:S})}})}

function goIdx(i){if(i<MIN)i=MIN;Y=Math.floor(i/12);M=i%12;render()}
var act={
tab:function(x){V=x;if(x==="notes")NID=null;render()},
mon:function(x){goIdx(Y*12+M+Number(x))},
yr:function(x){goIdx(Y*12+M+12*Number(x))},
open:function(y,m,d){D={y:+y,m:+m,d:+d};Y=+y;M=+m;V="day";render()},
today:function(){if(nowIdx()>=MIN){D={y:now.getFullYear(),m:now.getMonth(),d:now.getDate()};Y=D.y;M=D.m;V="day";render()}},
step:function(x){var t=new Date(D.y,D.m,D.d+Number(x));if(t.getFullYear()*12+t.getMonth()<MIN)return;D={y:t.getFullYear(),m:t.getMonth(),d:t.getDate()};Y=D.y;M=D.m;render()},
mood:function(m){var k=K(D.y,D.m,D.d),e=S.entries[k]||{};save(k,"mood",e.mood===m?"":m);day()},
theme:function(x){cfg.theme=x;saveCfg();theme();settings()},
lang:function(x){cfg.lang=x;LANG=x;saveCfg();document.documentElement.lang=x;document.querySelector("#main h1").textContent="Deník";render()},
addc:function(){var v=$("ce").value.trim();if(!v)return;var o={m:D.m,d:D.d,t:v};if($("co").checked)o.y=D.y;(S.custom=S.custom||[]).push(o);persist();day()},
delc:function(i){if(S.custom){S.custom.splice(+i,1);persist()}day()},
oy:function(x){OY=Math.max(2026,(OY||Y)+Number(x));render()},
qclr:function(){$("qf").value="";$("qa").value="";$("qb").value="";runSearch()},
nnew:function(){var n={id:"n"+Date.now().toString(36),t:"",b:"",u:Date.now()};(S.notes=S.notes||[]).push(n);NID=n.id;persist();render();$("nt").focus()},
nopen:function(id){V="notes";NID=id;render()},
nback:function(){var L=S.notes||[];S.notes=L.filter(function(x){return x.id!==NID||x.t.trim()||x.b.trim()});NID=null;persist();render()},
ndel:function(){if(!confirm(T("Smazat tento záznam?")))return;S.notes=(S.notes||[]).filter(function(x){return x.id!==NID});NID=null;persist();render()},
addf:function(){var v=$("nf").value.trim();if(!v)return;setF(FIELDS.concat([["c"+Date.now().toString(36),v]]));settings()},
delf:function(i){i=+i;if(FIELDS.length<=1)return;if(!confirm(T("Skrýt kolonku")+" „"+FIELDS[i][1]+"“? "+T("Zápisy v ní zůstanou uložené.")))return;setF(FIELDS.filter(function(f,j){return j!==i}));settings()},
setpw:async function(){var v=$("pw").value;if(v.length<4){$("msg").textContent="Heslo musí mít aspoň 4 znaky.";return}cfg.pw=await hash(v);saveCfg();settings();$("msg").textContent="Heslo je nastavené."},
rmpw:function(){cfg.pw=null;saveCfg();settings();$("msg").textContent="Heslo bylo odebráno."},
copy:function(){cfg.bk=Date.now();saveCfg();var t=$("bk");t.select();try{document.execCommand("copy")}catch(e){}
if(navigator.clipboard)navigator.clipboard.writeText(t.value).catch(function(){});
$("msg").textContent="Záloha je označená a zkopírovaná. Pokud ne, podrž na textu a zvol Kopírovat."},
restore:function(){try{var o=JSON.parse($("rs").value);if(!o.data||typeof o.data.entries!=="object")throw 0;
if(!confirm(T("Obnova nahradí všechny současné záznamy. Pokračovat?")))return;S=o.data;if(typeof S.long!=="string")S.long="";mig();migL();FIELDS=(S.fields&&S.fields.length)?S.fields:DEF;persist();V="month";render()}
catch(e){alert(T("Záloha není platná. Vlož celý text zálohy."))}}
};
document.addEventListener("click",function(e){var b=e.target.closest("[data-a]");if(!b||b.disabled)return;var p=b.dataset.a.split(":");if(act[p[0]])act[p[0]](p[1],p[2],p[3])});

function start(){$("lock").hidden=true;$("main").hidden=false;render()}
function lockScreen(){var l=$("lock");l.hidden=false;
l.innerHTML='<form><h1>Deník</h1><input class="in" id="lp" type="password" placeholder="Heslo" autocomplete="current-password"><p class="note" id="le"></p><div class="row" style="justify-content:center"><button type="submit">Odemknout</button></div><p class="note"><a href="#" id="fg" style="color:var(--mute)">Zapomenuté heslo</a></p></form>';
l.querySelector("form").onsubmit=async function(ev){ev.preventDefault();if(await hash($("lp").value)===cfg.pw)start();else $("le").textContent="Špatné heslo."};
$("fg").onclick=function(ev){ev.preventDefault();if(confirm(T("Smazat všechny záznamy a heslo? Nejde to vrátit zpět."))){try{localStorage.removeItem("den27-data");localStorage.removeItem("den27-cfg")}catch(e){}location.reload()}}}
