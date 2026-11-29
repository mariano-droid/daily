var DEF=[["sleep","Noc a ráno"],["work","Práce a povinnosti"],["win","Malá vítězství"],["sum","Den v kostce"],["feel","Pocity"]];
var FIELDS=DEF;
function LOC(){return LANG==="sk"?"sk-SK":"cs-CZ"}
function MNf(){return [0,1,2,3,4,5,6,7,8,9,10,11].map(function(i){return cap(new Date(2000,i,1).toLocaleDateString(LOC(),{month:"long"}))})}
var MOODS=["😄","😊","😐","😔","😠"];
var PL={daily:"Denní plány",weekly:"Týdenní plány",monthly:"Měsíční plány",long:"Roční plány"};
var PLK=["daily","weekly","monthly","long"];
var ndCZ="|Karina|Radmila,Radomil|Diana|Dalimil|Baltazar,Kašpar,Melichar|Vilma|Čestmír|Vladan|Břetislav|Bohdana|Pravoslav|Edita|Radovan|Alice|Ctirad|Drahoslav|Vladislav,Vladislava|Doubravka|Sebastián,Ilona|Běla|Slavomír,Slavomíra|Zdeněk|Milena|Miloš|Zora|Ingrid|Otýlie|Zdislava|Robin,Erna|Marika"
+"/Hynek|Nela|Blažej|Jarmila|Dobromila|Vanda|Veronika|Milada|Apolena|Mojmír|Božena|Slavěna,Slávka|Věnceslav,Věnceslava|Valentýn,Valentýna|Jiřina|Ljuba|Miloslava|Gizela|Patrik|Oldřich|Eleonora,Lenka|Petr|Svatopluk|Matyáš,Matěj|Liliana|Dorota|Alexandr|Lumír|Horymír"
+"/Bedřich,Bedřiška|Anežka|Kamil|Stela|Kazimír|Miroslav|Tomáš|Gabriela,Zoltán|Františka|Viktorie|Anděla|Řehoř|Růžena|Rút,Matylda|Ida|Herbert,Elena|Vlastimil,Vlastimila|Eduard|Josef,Josefa|Světlana|Radek|Leona|Ivona|Gabriel|Marián|Emanuel|Dita|Soňa|Taťána|Ernest,Arnošt|Kvido"
+"/Hugo|Erika|Richard|Ivana|Miroslava,Mirka|Vendula,Venuše|Heřman,Hermína|Ema|Dušan|Darja|Izabela|Julius|Aleš|Vincenc|Anastázie|Irena|Rudolf|Valérie|Rostislav|Marcela|Alexandra|Evženie|Vojtěch|Jiří|Marek|Oto|Jaroslav|Vlastislav|Robert|Blahoslav"
+"/|Zikmund|Alexej,Alex|Květoslav|Klaudie|Radoslav|Stanislav||Ctibor|Blažena|Svatava|Pankrác|Servác|Bonifác|Sofie,Žofie|Přemysl|Aneta|Nataša|Ivo|Zbyšek|Monika|Emil|Vladimír,Vladimíra|Vanesa,Jana|Viola|Filip|Valdemar|Vilém|Maxim,Maxmilián|Ferdinand|Kamila"
+"/Laura|Jarmil|Kevin,Tamara|Dalibor|Dobroslav,Dobroslava|Norbert|Slavoj,Iveta|Medard|Stanislava|Margita,Gita|Bruno|Antonie|Antonín|Herta,Roland|Vít|Zbyněk|Adolf|Milan,Milana|Leoš,Leo|Květuše,Květa|Alois,Aloisie|Pavla|Zdeňka|Jan|Ivan|Adrian,Adriana|Ladislav,Ladislava|Lubomír|Pavel,Petr|Šárka"
+"/Jaroslava|Patricie|Radomír,Radomíra|Prokop|Metoděj,Cyril||Bohuslava|Nora|Drahoslava,Drahuše|Amálie,Libuše|Helga,Olga|Bořek|Markéta|Karolína|Jindřich|Luboš|Martina|Drahomír,Drahomíra|Čeněk|Ilja|Vítězslav,Vítězslava|Magda,Magdaléna|Libor|Kristýna|Jakub|Anita,Anna|Věroslav|Alina,Viktor|Marta|Bořivoj|Ignác"
+"/Oskar|Gustav|Miluše|Dominik,Dominika|Kristián|Oldřiška|Lada|Soběslav|Roman|Vavřinec|Zuzana|Klára|Alena|Alan|Hana|Jáchym|Petra|Helena,Jelena|Ludvík|Bernard|Johana|Bohuslav|Sandra|Bartoloměj|Radim|Luděk|Otakar|Augustýn|Evelína|Vladěna|Pavlína"
+"/Samuel,Linda|Adéla|Bronislav,Bronislava|Jindřiška,Rozálie|Boris|Boleslav|Regína|Mariana|Daniela|Irma|Denis,Denisa|Marie|Lubor|Radka|Jolana|Ludmila,Lidmila|Naďa,Naděžda|Kryštof|Zita|Oleg|Matouš|Darina|Berta|Jaromír,Jaromíra|Zlata,Zlatuše|Andrea|Jonáš|Václav,Václava|Michal,Michael|Jeroným"
+"/Igor|Oliver,Olívie|Bohumil|František|Eliška|Hanuš|Justýna|Věra|Štefan,Sára|Marina|Andrej|Marcel|Renáta|Agáta|Tereza,Terezie|Havel,Galina|Hedvika|Lukáš|Michaela,Michala|Vendelín|Brigita|Sabina|Teodor|Nina|Beáta|Erik|Šarlota,Zoe||Sylva,Silvie|Tadeáš|Štěpánka"
+"/Felix|Tobiáš|Hubert|Karel,Karla|Miriam|Liběna|Saskie|Bohumír,Bohumíra|Bohdan|Evžen|Martin|Benedikt|Tibor|Sáva|Leopold|Otmar|Mahulena,Gertruda|Romana|Alžběta|Nikola|Albert|Cecílie|Klement|Emílie|Kateřina|Artur|Xenie|René|Zina|Ondřej"
+"/Iva|Blanka|Svatoslav|Barbora|Jitka|Mikuláš|Ambrož,Benjamín|Květoslava|Vratislav|Julie|Danuše,Dana|Simona|Lucie|Lýdie|Radan,Radana|Albína|Daniel|Miloslav|Ester|Dagmar|Natálie|Šimon|Vlasta|Eva,Adam||Štěpán|Žaneta|Bohumila|Judita|David|Silvestr";
var ndSK="|Alexandra,Sandra,Karina|Daniela|Drahoslav|Andrea,Artur|Antónia|Bohuslava|Severín|Alexej,Alex,Alexia|Daša|Malvína|Ernest,Ernestína|Rastislav|Radovan,Radovana|Dobroslav,Dobroslava|Kristína|Nataša|Bohdana|Mário,Sára,Zara|Dalibor,Sebastián|Vincent|Zora,Zoran|Miloš|Timotej,Timon,Tímea|Gejza|Tamara|Bohuš|Alfonz|Gašpar|Ema|Emil"
+"/Tatiana,Táňa|Erich,Erik,Erika|Blažej|Veronika|Agáta|Dorota|Vanda|Zoja|Zdeno,Zdenko|Gabriela|Dezider|Perla|Arpád|Valentín|Pravoslav|Ida,Liana|Miloslava|Jaromír,Jaromíra|Vlasta|Lívia,Aladár|Eleonóra|Etela|Roman,Romana|Matej|Frederik,Frederika|Viktor|Alexander|Zlatica|Radomír"
+"/Albín|Anežka|Bohumil,Bohumila|Kazimír|Fridrich|Radoslav,Radoslava|Tomáš|Alan,Alana|Františka|Branislav,Bronislav,Bruno|Angela,Angelika|Gregor|Vlastimil|Matilda|Svetlana|Boleslav|Ľubica|Eduard|Jozef|Víťazoslav|Blahoslav|Beňadik,Benedikt|Adrián|Gabriel|Marián|Emanuel|Alena|Soňa|Miroslav|Vieroslava|Benjamín"
+"/Hugo|Zita|Richard|Izidor|Miroslava|Irena|Zoltán|Albert|Milena|Igor|Július|Estera|Aleš|Justín,Justína|Fedor|Dana,Danica|Rudolf|Valér|Jela|Marcel|Ervín|Slavomír|Vojtech|Juraj|Marek,Marko,Markus|Jaroslava|Jaroslav|Jarmila|Leo,Lea|Anastázia"
+"/|Žigmund|Galina|Florián|Lesana,Lesia|Hermína|Monika|Ingrida|Roland|Viktória|Blažena|Pankrác|Servác|Bonifác|Žofia,Sofia|Svetozár|Gizela|Viola|Gertrúda|Bernard|Zina|Júlia,Juliána|Želmíra|Ela,Vanesa|Urban|Dušan|Iveta|Viliam|Vilma|Ferdinand|Petrana,Petronela,Nela"
+"/Žaneta|Oxana,Xénia|Karolína,Kevin|Lenka|Laura|Norbert|Róbert|Medard|Stanislava|Margaréta,Gréta|Jesika|Zlatko|Anton|Vasil|Vít|Bianka,Blanka|Adolf|Vratislav|Alfréd|Valéria|Alojz|Paulína,Paula,Pavla|Sidónia|Ján|Olívia,Tadeáš|Adriána|Ladislav,Ladislava|Beáta|Peter,Pavol,Petra|Melánia"
+"/Diana|Berta|Miloslav|Prokop|Cyril,Metod|Patrik,Patrícia|Oliver|Ivan|Lujza|Amália|Milota|Nina|Margita|Kamil,Lara|Henrich|Drahomír,Drahomíra|Bohuslav|Kamila|Šarlota,Dušana|Eliáš,Iľja|Daniel|Magdaléna|Oľga|Vladimír|Jakub|Anna,Hana,Aneta|Božena|Krištof|Marta|Libuša|Ignác"
+"/Božidara|Gustáv|Jerguš|Dominik,Dominika|Hortenzia|Jozefína|Štefánia|Oskar|Ľubomíra|Vavrinec|Zuzana|Darina,Dárius,Dária|Ľubomír|Mojmír|Marcela|Leonard|Milica|Elena,Helena|Lýdia|Anabela|Jana,Johana,Noema|Tichomír|Filip|Bartolomej|Ľudovít|Samuel|Silvia|Augustín|Nikola,Nikolaj|Ružena|Nora"
+"/Drahoslava|Linda,Rebeka|Belo|Rozália|Regína|Alica|Marianna|Miriama|Martina|Oleg|Bystrík|Mária,Mia|Ctibor,Tobiáš,Tobias|Ľudomil|Jolana|Ľudmila|Olympia,Melisa|Eugénia|Konštantín|Ľuboslav,Ľuboslava|Matúš|Móric|Zdenka|Ľubor,Ľuboš|Vladislav|Edita|Cyprián,Damián|Václav|Michal,Michael,Michaela|Jarolím"
+"/Arnold|Levoslav|Stela|František|Viera|Natália|Eliška,Elisa|Brigita|Dionýz|Slavomíra|Valentína|Maximilián,Maxim,Max|Koloman|Boris|Terézia,Tereza|Vladimíra|Hedviga|Lukáš|Kristián|Vendelín|Uršuľa|Sergej|Alojzia|Kvetoslava|Aurel|Demeter|Sabína|Dobromila|Klára,Kiara|Šimon,Simon,Simona|Aurélia"
+"/Denis,Denisa||Hubert|Karol|Imrich|Renáta|René|Bohumír|Teodor,Teo|Tibor|Martin,Maroš|Svätopluk,Jonáš|Stanislav|Irma|Leopold|Agnesa|Klaudia|Eugen|Alžbeta,Liliana|Félix|Elvíra|Cecília|Klement|Emília|Katarína|Kornel|Milan|Henrieta|Vratko|Andrej,Ondrej"
+"/Edmund|Bibiána,Viviána|Oldrich|Barbora,Barbara|Oto|Mikuláš,Nikolas|Ambróz|Marína|Izabela|Radúz|Hilda|Otília|Lucia|Branislava,Bronislava|Ivica|Albína|Kornélia|Sláva,Slávka|Judita|Dagmara|Bohdan,Noel|Adela|Nadežda,Naďa|Adam,Eva||Štefan|Filoména|Ivana,Ivona|Milada|Dávid|Silvester";
var OY=null;
function over(){var y=OY||Y;OY=y;var cnt={},days=0,rows="",ks={},best=0,run=0,prev=-9,cur=0;
for(var m=0;m<12;m++){var n=new Date(y,m+1,0).getDate(),r='<div class="ym"><span class="yl">'+MNf()[m].slice(0,3)+'</span><div class="yr">';
for(var d=1;d<=n;d++){var e=S.entries[K(y,m,d)]||{},c="";
if(e.mood){c=" m"+MOODS.indexOf(e.mood);cnt[e.mood]=(cnt[e.mood]||0)+1}
if(e.mood||hasText(e)){days++;if(!c)c=" mw"}
r+='<button class="yd'+c+'" data-a="open:'+y+":"+m+":"+d+'" aria-label="'+d+'"></button>'}
rows+=r+'</div></div>'}
Object.keys(S.entries).forEach(function(k){var e=S.entries[k];if(e.mood||hasText(e))ks[Math.round(Date.UTC(+k.slice(0,4),+k.slice(5,7)-1,+k.slice(8))/864e5)]=1});
Object.keys(ks).map(Number).sort(function(a,b){return a-b}).forEach(function(x){run=x===prev+1?run+1:1;if(run>best)best=run;prev=x});
var t=Math.round(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())/864e5),p=ks[t]?t:t-1;while(ks[p]){cur++;p--}
var tm=MOODS.filter(function(m){return cnt[m]}).sort(function(a,b){return cnt[b]-cnt[a]})[0];
$("app").innerHTML='<div class="bar"><button data-a="oy:-1" '+(y<=2026?"disabled":"")+' aria-label="Předchozí rok">‹</button><h2>'+y+'</h2><button data-a="oy:1" aria-label="Další rok">›</button></div>'+rows
+'<p class="sum">'+MOODS.map(function(m,i){return '<i class="lg m'+i+'"></i>'+m}).join(" &nbsp; ")+' &nbsp; <i class="lg mw"></i> Zápis bez nálady</p>'
+'<p class="sum">Dnů se zápisem: <b>'+days+'</b></p><p class="sum">Série dní v řadě: <b>'+cur+'</b></p><p class="sum">Nejdelší série: <b>'+best+'</b></p><p class="sum">Nejčastější nálada: <b>'+(tm||"–")+'</b></p>'}
function pND(s){return s.split("/").map(function(m){return m.split("|").map(function(d){return d?d.split(","):[]})})}
var NDC=pND(ndCZ),NDS=pND(ndSK);
function nd(c,m,d){var a=(c==="sk"?NDS:NDC)[m];return(a&&a[d-1])||[]}
function cust(y,m,d){return(S.custom||[]).map(function(c,i){return{m:c.m,d:c.d,t:c.t,y:c.y,i:i}}).filter(function(c){return c.m===m&&c.d===d&&(c.y===undefined||c.y===y)})}
function ndBlock(){var c=nd("cz",D.m,D.d),s=nd("sk",D.m,D.d),cu=cust(D.y,D.m,D.d),h='<div class="nds">';
if(c.length)h+='<p>🇨🇿 <b>'+esc(c.join(", "))+'</b></p>';
if(s.length)h+='<p>🇸🇰 <b>'+esc(s.join(", "))+'</b></p>';
cu.forEach(function(x){h+='<p>'+(x.y?"📌":"🎂")+' '+esc(x.t)+' <button class="x" data-a="delc:'+x.i+'" aria-label="Smazat">✕</button></p>'});
return h+'<div class="fr"><input class="in" id="ce" placeholder="Přidat narozeniny nebo připomínku…"><button data-a="addc">Přidat</button></div><label style="display:flex;align-items:center;gap:6px;margin:6px 0 0;font-weight:400;color:var(--ink)"><input type="checkbox" id="co" style="width:auto;margin:0">Jen tento rok</label></div>'}
var MIN=2026*12+11; /* nejdřív prosinec 2026 */
var mem={};
function ld(k){try{return localStorage.getItem(k)}catch(e){return mem[k]||null}}
function sv(k,v){try{localStorage.setItem(k,v)}catch(e){mem[k]=v}}
function parse(s,d){try{return s?JSON.parse(s):d}catch(e){return d}}
var S=parse(ld("den27-data"),{entries:{},long:""});
if(!S.entries)S.entries={};
if(typeof S.long!=="string")S.long="";
function mig(){Object.keys(S.entries).forEach(function(k){var e=S.entries[k];if(e.wake&&e.wake.trim())e.sleep=(e.sleep&&e.sleep.trim()?e.sleep.trim()+"\n":"")+e.wake;delete e.wake})}
mig();
FIELDS=(S.fields&&S.fields.length)?S.fields:DEF;
