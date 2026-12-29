(()=>{
if(window.self!==window.top)return;
const host=document.createElement('div');
document.body.append(host);
const root=host.attachShadow({mode:'open'});
root.innerHTML=`
<style>
:host{position:fixed;right:clamp(12px,2vw,28px);bottom:calc(16px + var(--bar,0px));z-index:42;font:15px/1.45 Arial,sans-serif;color:#181915;text-align:left}
*{box-sizing:border-box}[hidden]{display:none!important}
button,input{font:inherit;color:inherit}button,a{cursor:pointer;touch-action:manipulation}
button{border:0;background:transparent;min-height:40px;padding:8px 11px;border-radius:22px;font-weight:bold}
button:hover,a:hover{filter:brightness(.91);text-decoration:underline}
:focus-visible{outline:3px solid #d78030;outline-offset:1px}
#launch,section{box-shadow:0 10px 38px #19120738,0 2px 6px #0002;border:1px solid #d7bc91}
#launch{background:#191a16;color:white;display:flex;align-items:center;gap:9px;padding:12px 18px;border-radius:34px}
svg{display:block;width:23px;height:23px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
#launch svg{color:#efc38a}
section{background:#f6f4ee;width:min(398px,calc(100vw - 28px));height:min(610px,calc(100dvh - 38px - var(--bar,0px)));border-radius:23px;overflow:hidden;display:flex;flex-direction:column}
header,form,footer{display:flex;align-items:center;gap:7px;flex-shrink:0}
header{background:#191a16;color:white;padding:13px 12px}
b{color:#edc188;font-size:18px}header div{flex:1}
small{display:block;font-size:12px}
#close{font-size:24px;padding:0 10px}
#log{flex:1;overflow:auto;overscroll-behavior:contain;padding:16px;min-height:50px}
p{padding:12px 14px;background:white;border-radius:16px 16px 16px 4px;margin:0 15px 10px 0;white-space:pre-line;overflow-wrap:anywhere}
.me{background:#282a24;color:white;margin:14px 0 10px auto;width:fit-content;max-width:90%;border-radius:16px 16px 4px 16px}
#log button,#log a{display:inline-block;color:#543918;border:1px solid #c9ab7f;background:#fffaf0;margin:3px 4px 2px 0;font-size:14px;text-decoration:none;padding:9px 12px;border-radius:22px;font-weight:bold}
form{padding:10px 12px 6px;border-top:1px solid #dedacd}
input{flex:1;min-width:0;border:1px solid #cdc8bb;padding:11px 13px;border-radius:22px;font-size:16px}
form button{padding:10px;background:#e8bc83}
#mic{background:#e5e1d6}#mic[aria-pressed=true]{background:#952f24;color:white}
footer{padding:0 13px 8px;justify-content:space-between;font-size:13px}
footer a{color:inherit}footer button{padding:5px}
#status{font-size:13px;padding:0 15px}#status:empty{display:none}
@media(max-height:520px){:host(:has(section:not([hidden]))){bottom:6px}section{height:calc(100dvh - 12px)}header{padding:4px 10px}footer{padding-bottom:0}}
</style>
<button id="launch" aria-expanded="false" aria-controls="chat"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 18l-2 4 7-3h6a6 6 0 006-6V9a6 6 0 00-6-6H8a6 6 0 00-6 6v4q0 3 3 5M8 9h8M8 13h5"/></svg>SYNC fragen</button>
<section hidden id="chat" role="dialog" aria-label="SYNC Kundenchat">
<header><div><b>SYNC</b> · Kundenchat<small>Automatischer Assistent von Sync &amp; AI</small></div><button id="reset" aria-label="Verlauf löschen und neu starten">Neu</button><button id="close" aria-label="Chat schließen">×</button></header>
<div id="log" role="log" aria-live="polite" tabindex="0"></div>
<form><input maxlength="500" placeholder="Deine Frage …" aria-label="Deine Frage" autocomplete="off" required>
<button id="mic" type="button" aria-label="Spracheingabe starten" aria-pressed="false" title="Spracheingabe"><svg viewBox="0 0 24 24"><rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v4M9 22h6"/></svg></button>
<button aria-label="Senden"><svg viewBox="0 0 24 24"><path d="M12 21V3M4 11l8-8 8 8"/></svg></button></form>
<div role="status" id="status"></div>
<footer><button id="sound" aria-pressed="false">Ton aus</button><button id="contact">Dominik fragen</button><a href="https://webdesign.realsyncdynamicsai.de/datenschutz.html" target="_blank" rel="noopener">Datenschutz</a></footer>
</section>`;
const $=s=>root.querySelector(s), log=$('#log'), input=$('input'), mic=$('#mic'), sound=$('#sound'), status=$('#status');
const bar=document.querySelector('.mobile-contact');
if(bar){const resize=()=>host.style.setProperty('--bar',bar.offsetHeight+'px');resize();new ResizeObserver(resize).observe(bar)}
const contact=['Dominik Steiner ist in Neuhaus am Rennweg für dich da. Ruf ihn unter 0176 40132161 an oder schreib an support@realsyncdynamicsai.de. Dein Chatverlauf wird nicht mitgeschickt.',{'Anrufen':'tel:+4917640132161','E-Mail':'mailto:support@realsyncdynamicsai.de','WhatsApp öffnen ↗':'https://wa.me/4917640132161'}];
const care='Die Betreuung ist freiwillig. Sie kostet ab 49 € im Monat, beim Business-Paket ab 79 €. Standard-Hosting ist dabei. Ohne Betreuung stimmen wir Hosting und Domain separat ab. Domainkosten, Laufzeit und Kündigung stehen im persönlichen Angebot.';
const essential='Essential kostet einmalig 998 €. Du bekommst eine individuell gestaltete Landingpage für Handy, Tablet und Desktop mit Kontaktmöglichkeiten, Bildgestaltung und SEO-Grundoptimierung.';
const business='Business kostet einmalig 1.998 €. Enthalten sind bis zu fünf Unterseiten, individuelles Design, Texte und Bilder, lokale Suchmaschinenoptimierung, Animationen und ein Kontaktformular.';
const offer=()=>Date.now()<Date.parse('2027-02-01T00:00:00+01:00')?'Für Neukunden mit kleinem Betrieb in Thüringen kostet eine mobil optimierte Landingpage mit direktem Kundenkontakt bis 31. Januar 2027 einmalig 499 €. Regulär geht es bei 998 € los.':'Die 499-€-Aktion ist abgelaufen. Der reguläre Einstieg liegt bei 998 € einmalig.';
const voice=['Ein KI-Telefonassistent kann Rückrufwünsche aufnehmen, wenn du gerade nicht ans Telefon kommst. Du kannst dir Beispiele anhören. Ein Pilot ist auf Anfrage möglich. Preis, Funktionen und Verfügbarkeit klärt Dominik mit dir.',{'Sprachdemos ↗':'https://voice.realsyncdynamicsai.de/#demos'}];
const examples={'Designs ansehen':'/#portfolio'};
let topic='';
function reply(raw){
 const q=raw.toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').replace(/[-.]/g,' ');
 const has=r=>r.test(q), price=has(/kostet|kosten(?!los)|preis|teuer|wie viel|wieviel|budget|was zahle/);
 const result=(key,...a)=>{topic=key;return a};
 if(mittel&&!has(/499|aktion|essential|business|telefon|bot|kontakt|dominik|3d|film|video|voice|datenschutz|whats|shop/)){
 if(has(/betreu|hosting|wartung|monate|zwoelf|danach/))return ['Zwölf Monate technische Betreuung sind beim Mittelstandspaket dabei. Danach kannst du Hosting, Wartung und Betreuung individuell vereinbaren. Kosten und Umfang werden vor der Buchung geklärt.'];
 if((price&&!topic)||has(/1 ?498|inklusive|enthalten|paket|website|webseite/))return ['Das Mittelstandspaket startet bei einmalig 1.498 €. Es umfasst individuelles Design, vereinbarte 3D-Elemente, Werbevideo, Einrichtung und zwölf Monate technische Betreuung. Umfang und Korrekturen stehen im Angebot.',{'Projekt anfragen':'https://landingpagemittelstand.realsyncdynamicsai.de/kontakt/'}];
 }
 if(has(/kontaktier|erreich|telefonnummer|anrufen|e ?mail|persoenlich|mensch|dominik|rueckruf|angebot anfragen|projekt anfragen|termin vereinbaren|^kontakt/)&&!has(/assistent|agent|bot/))return contact;
 if(has(/datenschutz|dsgvo|speicher|privat|mithoer/))return ['Textfragen verarbeitet SYNC hier im Browser. Beim Neuladen verschwindet der Verlauf. Für Sprache können Browser oder Betriebssystem externe Dienste nutzen. Bitte gib keine vertraulichen Daten ein.',{'Datenschutz':'/datenschutz.html'}];
 if(has(/rechnung|zahlung|raten|anzahlung|erstattung|rabatt|garantie|oeffnungszeit|auftragsstatus/))return ['Dazu habe ich keine verbindliche Auskunft. Dominik kann dir persönlich weiterhelfen.',contact[1]];
 if(has(/steuer|brutto|netto|mwst/))return ['Die Website nennt Endpreise für gewerbliche Kunden. Es wird keine Umsatzsteuer gesondert ausgewiesen.'];
 if(has(/check|analyse|pruefen|bestehende|schon eine|bereits eine|alte website|relaunch/))return ['Du kannst einen kostenlosen Webseitencheck anfragen. Halte die Adresse deiner Seite und dein wichtigstes Ziel bereit, etwa mehr Anfragen.',{'Check anfragen':'/#webseitencheck'}];
 if(has(/mikrofon|sprich|sprechen|vorlesen|sprachsteuer/))return ['Tippe auf das Mikrofon und stelle deine Frage. Nach einer Sprechpause antworte ich. Mit „Ton an“ oder „Ton aus“ steuerst du das Vorlesen. Welche Funktionen verfügbar sind, hängt vom Browser ab.'];
 if(has(/whats ?app/) && !has(/bot|agent|automatis/))return ['Hier kannst du Dominik direkt bei WhatsApp schreiben. Der Chatverlauf bleibt hier.',{'WhatsApp öffnen ↗':contact[1]['WhatsApp öffnen ↗']}];
 if(has(/voice|telefonassistent|telefonbot|anrufe|sprachassistent|telefon agent|ki am telefon|telefon assistent/)||topic==='voice'&&price&&!has(/web|seite|paket|betreuung/))return result('voice',...voice);
 if(has(/3d|3 d|zwilling|rundgang/))return result('3d','Ein digitaler 3D-Zwilling startet bei 1.690 € und wird separat angeboten. Kunden können Räume oder Produkte im Browser drehen und über Infopunkte etwa Maße und Materialien entdecken.',{'Mehr erfahren':'/#erweitern'});
 if(has(/film|video|motion|youtube/))return result('film','Ein Werbefilm kann deinen Betrieb und deine Arbeit zeigen. Er wird separat kalkuliert. Für ein Angebot helfen Motiv, Länge und das gewünschte Format.',{'Filme ansehen':'/#filme','YouTube ↗':'https://www.youtube.com/@RealSyncDynamicsAITV'});
 if(has(/shop|bestell|buchung|reservier|kalender|chatbot|whats ?app|\bki\b|software|schnittstelle/))return result('extra','Solche Erweiterungen werden individuell geplant und separat kalkuliert. Was sollen deine Kunden damit erledigen? Beschreibe Dominik kurz den gewünschten Ablauf.',contact[1]);
 if(has(/wie lange dauert|fertig|lieferzeit|wie schnell|wann.*online|zeitrahmen/))return ['Der Zeitbedarf hängt von Umfang und vorhandenen Inhalten ab. Nenne Dominik deinen Wunschtermin und die Zahl der Seiten. Er prüft, was machbar ist.',contact[1]];
 if(has(/ablauf|schritte|wie (geht|laeuft|funktioniert)|anfangen|starten|benoetig|braucht ihr|mitbringen|technik/))return ['Erzähl uns von deinem Betrieb, deinen Leistungen und deinem Ziel. Wenn du schon ein Logo oder Fotos hast, halte sie bereit. Wir stimmen das Design ab, setzen die Seite um und prüfen Links und Kontaktwege. Nach deiner Freigabe geht sie online.',{'Projekt anfragen':'/#kontakt'}];
 const monthly=has(/monat|betreu|hosting|domain|kuendig|laufzeit|pflicht|abo\b|wartung|laufend|folgekosten/);
 if(monthly&&!has(/499|einmalig|aktion/))return [care];
 if(has(/vergleich|unterschied|pakete|essential.*business|business.*essential/))return result('compare',essential+'\n\n'+business,{'Pakete ansehen':'/#angebot'});
 if(has(/business|1 ?998|unterseiten|mehrere seiten/))return result('business',business);
 if(has(/essential|\b998/))return result('essential',essential);
 if(has(/seo|google|suchmaschine|gefunden/))return ['Essential enthält die SEO-Grundoptimierung, Business zusätzlich lokale SEO. Eine bestimmte Platzierung bei Google kann ich dir nicht versprechen.'];
 if(has(/beispiel|referenz|vorlage|designs|portfolio|farbe|logo/))return ['Die Designstudien zeigen mögliche Auftritte mit Beispielinhalten. Farben, Schriften, Bilder und Kontaktwege stimmen wir auf deinen Betrieb ab.',examples];
 if(has(/friseur|barber|handwerk|kfz|werkstatt|restaurant|gastronom|imbiss|doener|salon|baecker|hotel|branche/)&&!price)return result('web',has(/restaurant|gastronom|imbiss|doener|hotel/)?'Für Gäste sind Speisekarte, Öffnungszeiten, Anfahrt und ein gut erreichbarer Anrufknopf besonders hilfreich. Onlinebestellungen planen wir separat.':'Für deinen Betrieb würde ich Leistungen, Arbeitsbeispiele und einen direkten Kontaktknopf in den Mittelpunkt stellen. Schau dir die Branchenbeispiele an.',examples);
 if(has(/wer bist|wer seid|wo sitzt|standort|woher|adresse|unternehmen|ueber euch/)&&!price)return ['Sync & AI ist eine Marke von RealSync Dynamics AI aus Neuhaus am Rennweg in Thüringen. Ich bin SYNC, der automatische Fragenhelfer. Dein persönlicher Ansprechpartner ist Dominik Steiner.',contact[1]];
 if(has(/was macht ihr|was bietet|^leistungen|was kannst|was koennt|produkte/))return ['Wir gestalten Websites für kleine Betriebe. Dazu kommen auf Wunsch Werbefilme, 3D-Modelle und Pilotprojekte mit KI-Telefonassistenten. Du kannst mich nach Preisen, Betreuung und Ablauf fragen.',{'Angebote ansehen':'/#angebot'}];
 if(has(/was ist.*landingpage/))return ['Eine Landingpage bündelt dein Angebot auf einer Seite. Besucher sehen, was du anbietest, und können direkt anrufen oder eine Anfrage stellen.'];
 if(has(/499|aktion|neukund|thueringen|bayern|gueltig|webseite|website|homepage|landingpage|webdesign|einmalig/)||price&&(!topic||topic==='web')||topic==='web'&&has(/inklusive|enthalten|dabei|drin/))return result('web',offer()+' '+(monthly?care:'Betreuung ist optional und beginnt bei 49 € pro Monat.'),{'Preise ansehen':'/#angebot','Anfragen':'/#kontakt'});
 if(topic&&has(/enthalten|dabei|inklusive|drin|kostet das|wie viel|was kostet es/))return reply(({film:'Werbefilm','3d':'3D',business:'Business',essential:'Essential',compare:'Pakete',extra:'Erweiterung Software',voice:'Voice',web:'Webseite'})[topic]);
 if(has(/^dank/))return ['Gern! Möchtest du noch etwas wissen?'];
 if(has(/^(hallo|hi\b|hey|guten|servus|moin)/))return ['Hallo! Was möchtest du über unsere Angebote wissen?'];
 return ['Dazu habe ich keine gesicherte Antwort. Frag mich zum Beispiel nach Website-Preisen, Hosting oder einem Telefonassistenten. Für alles Weitere erreichst du Dominik direkt.',contact[1]];
}
const web='https://webdesign.realsyncdynamicsai.de';
const mittel=location.hostname.startsWith('landingpagemittelstand.');
function message(text,links,user=false){
 const p=document.createElement('p');p.textContent=text;if(user)p.className='me';log.append(p);
 for(const [label,url] of Object.entries(links||{})){
 const link=document.createElement('a');link.textContent=label;link.href=url.startsWith('/')?web+url:url;link.target='_blank';link.rel='noopener noreferrer';log.append(link)}
 log.scrollTop=log.scrollHeight;
}
const synth=window.speechSynthesis, Rec=window.SpeechRecognition||window.webkitSpeechRecognition;
let audio=false,approved=false,rec=null,last='',spoken=null;
function silence(){if(spoken){spoken=null;synth.cancel()}}
function speak(){
 silence();if(!audio||!last)return;
 const u=new SpeechSynthesisUtterance(last.replaceAll('€',' Euro ').replace('Sync & AI','Sync und A I'));
 u.lang='de-DE';u.rate=.98;
 const voices=synth.getVoices().filter(v=>/^de[-_]/i.test(v.lang));
 const v=voices.find(v=>/natural|premium|neural/i.test(v.name))||voices.find(v=>/de-DE/i.test(v.lang));
 if(v)u.voice=v;
 spoken=u;u.onerror=()=>{if(spoken===u)status.textContent='Vorlesen ist gerade nicht verfügbar.'};u.onend=()=>{if(spoken===u)spoken=null};synth.speak(u)
}
function stop(){if(rec){const r=rec;rec=null;r.abort()}mic.setAttribute('aria-pressed','false');mic.setAttribute('aria-label','Spracheingabe starten');status.textContent='';silence()}
function ask(q){
 q=q.trim();if(!q)return;stop();message(q,null,true);input.value='';
 const [answer,links]=reply(q);last=answer;message(answer,links);speak()
}
function start(){
 stop();log.replaceChildren();topic='';input.value='';
 last='Hallo, ich bin SYNC. Was möchtest du über unsere Angebote wissen? Du kannst schreiben oder das Mikrofon nutzen.';
 message(last);
 for(const label of ['Was kostet eine Website?',mittel?'Nach 12 Monaten?':'Ist Betreuung Pflicht?','KI-Telefonassistent','Wie läuft das ab?']){
 const btn=document.createElement('button');btn.textContent=label;btn.onclick=()=>ask(label);log.append(btn)}
 log.scrollTop=0
}
function allow(){return approved||(approved=confirm('Für Spracheingabe und Vorlesen können Browser oder Betriebssystem Audio bzw. Antworttexte an externe Sprachdienste senden. Bitte keine sensiblen Daten nennen. Sprachfunktionen für diesen Besuch erlauben?'))}
function setAudio(on){audio=on;sound.textContent=on?'Ton an':'Ton aus';sound.setAttribute('aria-pressed',String(on));if(!on)silence()}
sound.disabled=!synth;if(!synth)sound.textContent='Kein Ton';
sound.onclick=()=>{if(audio)setAudio(false);else if(allow()){stop();setAudio(true);speak()}};
mic.onclick=()=>{
 if(!Rec){status.textContent='Keine Spracherkennung in diesem Browser. Bitte tippe deine Frage ein.';return}
 if(rec){stop();return}
 if(!allow())return;stop();if(synth&&sound.dataset.used!=='yes')setAudio(true);
 try{
 const r=rec=new Rec();r.lang='de-DE';r.continuous=false;r.interimResults=false;
 mic.setAttribute('aria-pressed','true');mic.setAttribute('aria-label','Aufnahme beenden');status.textContent='Ich höre zu … Zum Abbrechen erneut tippen.';
 r.onresult=e=>{if(rec===r)ask(e.results[0][0].transcript.slice(0,500))};
 r.onerror=e=>{if(rec===r){stop();status.textContent=e.error==='not-allowed'?'Mikrofon gesperrt. Bitte gib es im Browser frei oder tippe deine Frage.':'Sprache nicht erkannt. Versuch es erneut oder tippe deine Frage.'}};
 r.onend=()=>{if(rec===r){rec=null;stop()}};r.start()
 }catch{stop();status.textContent='Spracheingabe nicht verfügbar. Bitte tippe deine Frage.'}
};
sound.addEventListener('click',()=>sound.dataset.used='yes');
$('form').onsubmit=e=>{e.preventDefault();ask(input.value)};
$('#contact').onclick=()=>ask('Dominik kontaktieren');
$('#reset').onclick=start;
function open(on){$('#chat').hidden=!on;$('#launch').hidden=on;$('#launch').setAttribute('aria-expanded',String(on));if(!on)stop();(on?$('#close'):$('#launch')).focus({preventScroll:true})}
$('#launch').onclick=()=>open(true);$('#close').onclick=()=>open(false);
root.addEventListener('keydown',e=>{if(e.key==='Escape')open(false)});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
start();
})();
