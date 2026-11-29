var TRSK={"Deník":"Denník","Kalendář":"Kalendár","Hledat":"Hľadať","Nastavení":"Nastavenia","Út":"Ut","Čt":"Št","Pá":"Pi",
"Nálady v měsíci:":"Nálady v mesiaci:","Zatím žádná nálada v tomto měsíci.":"Zatiaľ žiadna nálada v tomto mesiaci.","Připomínky:":"Pripomienky:",
"Zálohu jsi nedělal víc než měsíc.":"Zálohu si nerobil viac ako mesiac.","Udělat zálohu":"Urobiť zálohu",
"Předchozí rok":"Predchádzajúci rok","Předchozí měsíc":"Predchádzajúci mesiac","Další měsíc":"Ďalší mesiac","Další rok":"Ďalší rok","Předchozí den":"Predchádzajúci deň","Další den":"Ďalší deň","Měsíc":"Mesiac",
"Ukládá se samo.":"Ukladá sa samo.","Přidat narozeniny nebo připomínku…":"Pridať narodeniny alebo pripomienku…","Přidat":"Pridať","Smazat":"Zmazať","Všechny kolonky":"Všetky kolónky","Kolonka":"Kolónka","Zrušit filtr":"Zrušiť filter","Zadej hledaný text, vyber kolonku nebo období.":"Zadaj hľadaný text, vyber kolónku alebo obdobie.","Nalezeno:":"Nájdené:","Přehled":"Prehľad","Jen tento rok":"Len tento rok","Jiný záznam":"Iný záznam","‹ Zpět":"‹ Späť","Název":"Názov","Sem piš…":"Sem píš…","Zatím tu nic není. Sem si můžeš zapsat cokoliv, co se nehodí do dne ani do plánů.":"Zatiaľ tu nič nie je. Sem si môžeš zapísať čoľvek, čo sa nehodí do dňa ani do plánov.","Smazat tento záznam?":"Zmazať tento záznam?","Čtení":"Čítanie","Návyky v měsíci:":"Návyky v mesiaci:","Dnů se zápisem:":"Dní so zápisom:","Série dní v řadě:":"Séria dní po sebe:","Nejdelší série:":"Najdlhšia séria:","Nejčastější nálada:":"Najčastejšia nálada:","Název návyku":"Názov návyku","Nový návyk (např. Voda)":"Nový návyk (napr. Voda)","Návyky odškrtáváš na stránce dne.":"Návyky odškrtávaš na stránke dňa.",
"Spánek a probuzení":"Spánok a prebudenie","Práce a povinnosti":"Práca a povinnosti","Malá vítězství":"Malé víťazstvá","Den v kostce":"Deň v kocke","Práce":"Práca","Co se mi povedlo":"Čo sa mi podarilo","Shrnutí dne":"Zhrnutie dňa",
"Denní plány":"Denné plány","Týdenní plány":"Týždenné plány","Měsíční plány":"Mesačné plány","Roční plány":"Ročné plány",
"Co chci dělat každý den, rutiny, návyky…":"Čo chcem robiť každý deň, rutiny, návyky…","Co chci stihnout tento týden…":"Čo chcem stihnúť tento týždeň…","Cíle a úkoly na tento měsíc…":"Ciele a úlohy na tento mesiac…","Cíle, sny a plány na celý rok i déle…":"Ciele, sny a plány na celý rok aj dlhšie…",
"Klepni na název a rozbalí se. Ukládá se samo.":"Klepni na názov a rozbalí sa. Ukladá sa samo.",
"Hledat ve všech záznamech":"Hľadať vo všetkých záznamoch","Nic nenalezeno.":"Nič sa nenašlo.",
"Vzhled":"Vzhľad","Podle telefonu":"Podľa telefónu","Světlý":"Svetlý","Nastavit heslo":"Nastaviť heslo","Změnit heslo":"Zmeniť heslo","Odebrat heslo":"Odobrať heslo",
"Heslo jen zamyká otevření aplikace, záznamy v prohlížeči nešifruje.":"Heslo len zamyká otvorenie aplikácie, záznamy v prehliadači nešifruje.",
"Kolonky v deníku":"Kolónky v denníku","Název kolonky":"Názov kolónky","Skrýt kolonku":"Skryť kolónku","Nová kolonka (např. Sport)":"Nová kolónka (napr. Šport)",
"Název kolonky přepíšeš přímo. Skrytá kolonka zmizí, zápisy v ní ale zůstanou uložené.":"Názov kolónky prepíšeš priamo. Skrytá kolónka zmizne, zápisy v nej ale zostanú uložené.",
"Zápisy v ní zůstanou uložené.":"Zápisy v nej zostanú uložené.",
"Zkopírovat zálohu":"Skopírovať zálohu","Zkopírovaný text si ulož třeba do poznámek.":"Skopírovaný text si ulož napríklad do poznámok.","Obnovit ze zálohy":"Obnoviť zo zálohy",
"Poslední záloha:":"Posledná záloha:","Zatím jsi zálohu nedělal.":"Zatiaľ si zálohu nerobil.",
"Heslo musí mít aspoň 4 znaky.":"Heslo musí mať aspoň 4 znaky.","Heslo bylo odebráno.":"Heslo bolo odobraté.",
"Záloha je označená a zkopírovaná. Pokud ne, podrž na textu a zvol Kopírovat.":"Záloha je označená a skopírovaná. Ak nie, podrž na texte a zvoľ Kopírovať.",
"Odemknout":"Odomknúť","Zapomenuté heslo":"Zabudnuté heslo","Špatné heslo.":"Nesprávne heslo.",
"Obnova nahradí všechny současné záznamy. Pokračovat?":"Obnova nahradí všetky súčasné záznamy. Pokračovať?",
"Záloha není platná. Vlož celý text zálohy.":"Záloha nie je platná. Vlož celý text zálohy.",
"Smazat všechny záznamy a heslo? Nejde to vrátit zpět.":"Zmazať všetky záznamy a heslo? Nedá sa to vrátiť späť."};
function T(s){return LANG==="sk"&&TRSK[s]?TRSK[s]:s}
function trNode(n){if(LANG!=="sk")return;
if(n.nodeType===3){var k=n.nodeValue.trim();if(TRSK[k])n.nodeValue=n.nodeValue.replace(k,TRSK[k]);return}
if(n.nodeType!==1)return;
["placeholder","aria-label"].forEach(function(a){var v=n.getAttribute(a);if(v&&TRSK[v])n.setAttribute(a,TRSK[v])});
for(var c=n.firstChild;c;c=c.nextSibling)trNode(c)}
new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(trNode)})}).observe(document.body,{childList:true,subtree:true});
trNode(document.body);
theme();
if(cfg.pw)lockScreen();else start();

