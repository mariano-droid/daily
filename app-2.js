function migL(){var O={sleep:"Spánek a probuzení",work:"Práce",win:"Co se mi povedlo",sum:"Shrnutí dne"},ch=false;(S.fields||[]).forEach(function(f){if(O[f[0]]&&f[1]===O[f[0]]){DEF.forEach(function(x){if(x[0]===f[0])f[1]=x[1]});ch=true}});if(ch)persist()}
migL();
var cfg=parse(ld("den27-cfg"),{pw:null,theme:""});
if(!cfg.first){cfg.first=Date.now();saveCfg()}
var LANG=cfg.lang||((navigator.language||"").slice(0,2)==="sk"?"sk":"cs");document.documentElement.lang=LANG;
var now=new Date(),V="month",Y,M,D={y:2026,m:11,d:1};
function nowIdx(){return now.getFullYear()*12+now.getMonth()}
if(nowIdx()>=MIN){Y=now.getFullYear();M=now.getMonth()}else{Y=2026;M=11}
var $=function(i){return document.getElementById(i)};
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function pad(n){return String(n).padStart(2,"0")}
function K(y,m,d){return y+"-"+pad(m+1)+"-"+pad(d)}
function persist(){sv("den27-data",JSON.stringify(S))}
function bkDue(){return Object.keys(S.entries).length>0&&Date.now()-(cfg.bk||cfg.first||Date.now())>30*864e5}
function bkInfo(){return cfg.bk?T("Poslední záloha:")+" "+new Date(cfg.bk).toLocaleDateString(LOC()):T("Zatím jsi zálohu nedělal.")}
function setF(a){S.fields=a;FIELDS=a;persist()}
function saveCfg(){sv("den27-cfg",JSON.stringify(cfg))}
function cap(s){return s.charAt(0).toUpperCase()+s.slice(1)}
function grow(t){t.style.height="auto";t.style.height=Math.max(t.scrollHeight,56)+"px"}
function norm(s){return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")}
function hasText(e){return FIELDS.some(function(f){return e[f[0]]&&e[f[0]].trim()})}
async function hash(s){try{var b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode("den27"+s));return Array.from(new Uint8Array(b)).map(function(x){return x.toString(16).padStart(2,"0")}).join("")}catch(e){var h=0,t="den27"+s;for(var i=0;i<t.length;i++)h=(h*31+t.charCodeAt(i))|0;return "f"+h}}
function theme(){var r=document.documentElement;if(cfg.theme)r.setAttribute("data-theme",cfg.theme);else r.removeAttribute("data-theme")}
function save(k,f,v){var e=S.entries[k]||(S.entries[k]={});e[f]=v;
if(Object.keys(e).every(function(x){return !String(e[x]).trim()}))delete S.entries[k];persist()}

function tabs(){var T=[["month","Kalendář"],["over","Přehled"],["long","Plány"],["notes","Jiný záznam"],["search","Hledat"],["set","Nastavení"]];
$("tabs").innerHTML=T.map(function(t){var on=V===t[0]||(V==="day"&&t[0]==="month");return '<button data-a="tab:'+t[0]+'" class="'+(on?"on":"")+'">'+t[1]+'</button>'}).join("")}

function render(){tabs();({month:month,day:day,over:over,long:long,notes:notes,search:search,set:settings})[V]();window.scrollTo(0,0)}

function month(){
var first=(new Date(Y,M,1).getDay()+6)%7,n=new Date(Y,M+1,0).getDate(),c="",sl="",cnt={},atMin=(Y*12+M<=MIN);
["Po","Út","St","Čt","Pá","So","Ne"].forEach(function(w){c+='<div class="wd">'+w+'</div>'});
for(var i=0;i<first;i++)c+="<div></div>";
for(var d=1;d<=n;d++){var cu=cust(Y,M,d);if(cu.length)sl+=(sl?" · ":"")+d+". <b>"+esc(cu.map(function(c){return c.t}).join(", "))+"</b>";var e=S.entries[K(Y,M,d)]||{},mk=e.mood||(hasText(e)?"•":"");
if(e.mood)cnt[e.mood]=(cnt[e.mood]||0)+1;
var t=(now.getFullYear()===Y&&now.getMonth()===M&&now.getDate()===d)?" t":"";
c+='<button class="d'+t+'" data-a="open:'+Y+":"+M+":"+d+'">'+d+(cu.length?'<i class="sv"></i>':"")+'<span>'+mk+'</span></button>'}
var sm=MOODS.filter(function(m){return cnt[m]}).map(function(m){return m+" <b>"+cnt[m]+"</b>"}).join(" &nbsp; ");
$("app").innerHTML='<div class="bar"><button data-a="yr:-1" '+(Y*12+M-12<MIN&&atMin?"disabled":"")+' aria-label="Předchozí rok">«</button><button data-a="mon:-1" '+(atMin?"disabled":"")+' aria-label="Předchozí měsíc">‹</button><h2>'+cap(new Date(Y,M,1).toLocaleDateString(LOC(),{month:"long"}))+' '+Y+'</h2><button data-a="mon:1" aria-label="Další měsíc">›</button><button data-a="yr:1" aria-label="Další rok">»</button></div>'
+(bkDue()?'<aside class="rem"><b>Čas na zálohu</b><p>Zálohu jsi nedělal víc než měsíc.</p><button data-a="tab:set">Udělat zálohu</button></aside>':"")
+'<div class="row" style="margin:0 0 10px;align-items:center">'+(nowIdx()>=MIN?'<button data-a="today">Dnes</button>':"")+'<select id="jm" class="in" style="width:auto" aria-label="Měsíc">'+MNf().map(function(n,i){return '<option value="'+i+'">'+n+'</option>'}).join("")+'</select><input id="jy" class="in" type="number" min="2026" value="'+Y+'" style="width:92px" aria-label="Rok"></div>'
+'<div class="grid">'+c+'</div>'+(sl?'<p class="sum">Připomínky: '+sl+'</p>':"")+'<p class="sum">'+(sm?"Nálady v měsíci: "+sm:"Zatím žádná nálada v tomto měsíci.")+'</p>';
var jm=$("jm"),jy=$("jy");jm.value=M;
jm.onchange=function(){goIdx(Y*12+Number(jm.value))};
jy.onchange=function(){var y=parseInt(jy.value,10);if(y>=1900&&y<=2999)goIdx(y*12+M)}}

function day(){
var k=K(D.y,D.m,D.d),e=S.entries[k]||{},dt=new Date(D.y,D.m,D.d);
var title=dt.toLocaleDateString(LOC(),{weekday:"long",day:"numeric",month:"long",year:"numeric"});
$("app").innerHTML='<div class="bar"><button data-a="step:-1" '+(D.y*12+D.m<=MIN&&D.d===1?"disabled":"")+' aria-label="Předchozí den">‹</button><h2>'+title+'</h2><button data-a="step:1" aria-label="Další den">›</button></div>'
+ndBlock()+'<div class="moods">'+MOODS.map(function(m){return '<button data-a="mood:'+m+'" class="'+(e.mood===m?"on":"")+'">'+m+'</button>'}).join("")+'</div>'
+FIELDS.map(function(f){return '<label>'+esc(f[1])+'<textarea data-f="'+f[0]+'" rows="2"></textarea></label>'}).join("")
+'<p class="note">Ukládá se samo.</p>';
$("app").querySelectorAll("textarea").forEach(function(t){t.value=e[t.dataset.f]||"";grow(t);t.oninput=function(){grow(t);save(k,t.dataset.f,t.value)}})}

function long(){
var H={daily:"Co chci dělat každý den, rutiny, návyky…",weekly:"Co chci stihnout tento týden…",monthly:"Cíle a úkoly na tento měsíc…",long:"Cíle, sny a plány na celý rok i déle…"};
$("app").innerHTML='<h2>Plány</h2>'+PLK.map(function(k){return '<details data-k="'+k+'"><summary>'+PL[k]+'</summary><textarea class="pl" placeholder="'+H[k]+'"></textarea></details>'}).join("")+'<p class="note">Klepni na název a rozbalí se. Ukládá se samo.</p>';
$("app").querySelectorAll("details").forEach(function(d){var k=d.dataset.k,t=d.querySelector("textarea");t.value=S[k]||"";
d.ontoggle=function(){if(d.open){grow(t);t.focus()}};
t.oninput=function(){grow(t);S[k]=t.value;persist()}})}

var NID=null;
function notes(){var L=S.notes||[],nt=NID?L.filter(function(x){return x.id===NID})[0]:null;
if(nt)return noteEd(nt);NID=null;
$("app").innerHTML='<h2>Jiný záznam</h2><div class="row" style="justify-content:center"><button data-a="nnew">Nový záznam</button></div>'
+(L.length?L.slice().sort(function(a,b){return b.u-a.u}).map(function(x){return '<button class="res" data-a="nopen:'+x.id+'">'+esc(x.t||"(bez názvu)")+'<small>'+esc((x.b||"").replace(/\s+/g," ").slice(0,90))+'</small></button>'}).join(""):'<p class="note">Zatím tu nic není. Sem si můžeš zapsat cokoliv, co se nehodí do dne ani do plánů.</p>')}
function noteEd(nt){
$("app").innerHTML='<div class="row" style="margin:0 0 8px"><button data-a="nback">‹ Zpět</button><button data-a="ndel">Smazat</button></div><input class="in" id="nt" placeholder="Název" autocomplete="off"><textarea id="nb" class="pl" placeholder="Sem piš…" style="margin-top:8px"></textarea><p class="note">Ukládá se samo.</p>';
var t=$("nt"),b=$("nb");t.value=nt.t||"";b.value=nt.b||"";grow(b);
function sv2(){nt.t=t.value;nt.b=b.value;nt.u=Date.now();persist()}
t.oninput=sv2;b.oninput=function(){grow(b);sv2()}}
function snip(t,s){var i=s?norm(t).indexOf(s):0;if(i<0)return null;return t.slice(Math.max(0,i-30),i+80).replace(/\s+/g," ")}
function dlab(y,m,d){return new Date(y,m,d).toLocaleDateString(LOC(),{weekday:"long",day:"numeric",month:"long",year:"numeric"})}
function search(){
$("app").innerHTML='<input class="in" id="q" type="search" placeholder="Hledat ve všech záznamech" autocomplete="off">'
+'<div class="row" style="align-items:center"><select class="in" id="qf" style="width:auto" aria-label="Kolonka"><option value="">Všechny kolonky</option>'+FIELDS.map(function(f){return '<option value="'+esc(f[0])+'">'+esc(T(f[1]))+'</option>'}).join("")+'</select></div>'
+'<div class="row" style="align-items:center"><span class="note" style="margin:0">Od</span><input class="in" id="qa" type="date" style="width:auto"><span class="note" style="margin:0">Do</span><input class="in" id="qb" type="date" style="width:auto"><button data-a="qclr">Zrušit filtr</button></div><div id="res"></div>';
["q","qf","qa","qb"].forEach(function(i){$(i).oninput=runSearch;$(i).onchange=runSearch});
$("q").focus();runSearch()}
function runSearch(){
var qv=$("q").value.trim(),fs=$("qf").value,a=$("qa").value,b=$("qb").value,s=norm(qv),out="",n=0;
if(!fs&&s){var hit=FIELDS.filter(function(f){return norm(f[1])===s||norm(T(f[1]))===s})[0];if(hit){fs=hit[0];s=""}}
var dm=qv.match(/^(\d{1,2})\.\s*(\d{1,2})\.\s*(\d{4})?$/);
if(dm){var yy=+(dm[3]||Y),mm=+dm[2]-1,dd=+dm[1],dt=new Date(yy,mm,dd);if(dt.getMonth()===mm&&dt.getDate()===dd&&yy*12+mm>=MIN)out+='<button class="res" data-a="open:'+yy+":"+mm+":"+dd+'">'+dlab(yy,mm,dd)+'</button>'}
if(!s&&!fs&&!a&&!b){$("res").innerHTML=out||'<p class="note">Zadej hledaný text, vyber kolonku nebo období.</p>';return}
Object.keys(S.entries).sort().forEach(function(k){if((a&&k<a)||(b&&k>b)||n>=100)return;var e=S.entries[k],lines="",c=0;
(fs?FIELDS.filter(function(f){return f[0]===fs}):FIELDS).forEach(function(f){var t=e[f[0]];if(!t||!t.trim())return;var sn=snip(t,s);if(sn===null)return;if(c++<3)lines+='<small><b>'+esc(T(f[1]))+':</b> '+esc(sn)+'</small>'});
if(!c)return;n++;var y=+k.slice(0,4),m=+k.slice(5,7)-1,d=+k.slice(8);out+='<button class="res" data-a="open:'+y+":"+m+":"+d+'">'+dlab(y,m,d)+lines+'</button>'});
if(!fs&&!a&&!b&&s)PLK.forEach(function(k){var sn=snip(S[k]||"",s);if(sn!==null&&(S[k]||"").trim()){n++;out+='<button class="res" data-a="tab:long">'+PL[k]+'<small>'+esc(sn)+'</small></button>'}});
if(!fs&&!a&&!b&&s)(S.notes||[]).forEach(function(x){var sn=snip((x.t||"")+" "+(x.b||""),s);if(sn!==null){n++;out+='<button class="res" data-a="nopen:'+x.id+'">'+esc(x.t||"(bez názvu)")+'<small>'+esc(sn)+'</small></button>'}});
$("res").innerHTML=(n?'<p class="note">Nalezeno: <b>'+n+'</b></p>':"")+(out||'<p class="note">Nic nenalezeno.</p>')}

