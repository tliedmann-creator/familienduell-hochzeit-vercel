const QUESTIONS = [
  "Nenne etwas, das immer zwischen den Zähnen hängen bleibt.",
  "Nenne etwas, das man im Hotelzimmer mitgehen lässt.",
  "Nenne einen Ort, an dem niemand freiwillig ist.",
  "Nenne etwas, das man vergisst, mit in den Urlaub zu nehmen.",
  "Was darf auf keiner Hochzeit fehlen?"
];

function normalizeAnswer(s){
  return (s||"").toLowerCase().trim()
    .replace(/[.,!?;:()"'„“]/g,"")
    .replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/ß/g,"ss")
    .replace(/\s+/g," ");
}

const ANSWER_ALIASES = {
  "klopapier":"toilettenpapier",
  "wc papier":"toilettenpapier",
  "wc-papier":"toilettenpapier",
  "toiletten papier":"toilettenpapier",
  "zahnbuerste":"zahnbürste",
  "zahnburste":"zahnbürste",
  "buerste zum zaehneputzen":"zahnbürste",
  "bier":"bier",
  "pils":"bier",
  "weizen":"bier",
  "bierchen":"bier",
  "chips":"chips",
  "kartoffelchips":"chips",
  "popcorn":"popcorn",
  "party musik":"musik",
  "musik":"musik",
  "gute musik":"musik",
  "freunde":"gäste",
  "familie":"gäste",
  "gaeste":"gäste",
  "gäste":"gäste",
  "brautpaar":"brautpaar",
  "braut und braeutigam":"brautpaar",
  "braut und bräutigam":"brautpaar"
};
function canonicalAnswer(s){
  const n = normalizeAnswer(s);
  return ANSWER_ALIASES[n] || n;
}

function displayAnswer(s){ return !s ? "" : s.charAt(0).toUpperCase()+s.slice(1); }
function escapeHtml(s){ return String(s||"").replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m])); }
function gameId(){ return window.FD_GAME_ID || "hochzeit-familienduell"; }
function teamBride(){ return window.FD_BRIDE_TEAM || "Team Braut"; }
function teamGroom(){ return window.FD_GROOM_TEAM || "Team Bräutigam"; }
function coupleNames(){ return window.FD_COUPLE_NAMES || "Brautpaar"; }
function assertConfig(){
  const cfg = window.FD_FIREBASE_CONFIG || {};
  if(!cfg.projectId || String(cfg.projectId).includes("HIER_EINTRAGEN")) throw new Error("Firebase-Konfiguration fehlt.");
}
function beep(type="ok"){
  try{
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator(); const gain = ctx.createGain();
    osc.connect(gain); gain.connect(ctx.destination);
    if(type==="reveal"){ osc.frequency.value=740; gain.gain.value=.06; }
    else if(type==="x"){ osc.frequency.value=150; gain.gain.value=.12; }
    else if(type==="win"){ osc.frequency.value=520; gain.gain.value=.08; }
    else { osc.frequency.value=360; gain.gain.value=.05; }
    osc.start();
    if(type==="win") osc.frequency.exponentialRampToValueAtTime(1040, ctx.currentTime+.45);
    gain.gain.exponentialRampToValueAtTime(.0001, ctx.currentTime+(type==="x"?.5:.35));
    osc.stop(ctx.currentTime+(type==="x"?.52:.38));
  }catch(e){}
}
function makeQR(canvas, text){
  const url = "https://api.qrserver.com/v1/create-qr-code/?size=260x260&data=" + encodeURIComponent(text);
  const img = new Image();
  img.crossOrigin = "anonymous";
  img.onload = () => {
    canvas.width = 260; canvas.height = 260;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#fff"; ctx.fillRect(0,0,260,260);
    ctx.drawImage(img,0,0,260,260);
  };
  img.onerror = () => {
    canvas.width=260; canvas.height=260;
    const ctx=canvas.getContext("2d");
    ctx.fillStyle="#fff";ctx.fillRect(0,0,260,260);
    ctx.fillStyle="#111";ctx.font="14px Arial";ctx.fillText("QR-Code online erzeugen:",18,110);
    ctx.fillText(text.slice(0,28),18,140);
  };
  img.src = url;
}

function playSequence(notes){
  try{
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const now = ctx.currentTime;
    notes.forEach((n,i)=>{
      const o=ctx.createOscillator(), g=ctx.createGain();
      o.connect(g); g.connect(ctx.destination);
      o.frequency.value=n.f; g.gain.value=.06;
      o.start(now+n.t); g.gain.exponentialRampToValueAtTime(.0001,now+n.t+n.d);
      o.stop(now+n.t+n.d);
    });
  }catch(e){}
}
function soundRound(){ playSequence([{f:440,t:0,d:.16},{f:660,t:.15,d:.16},{f:880,t:.3,d:.25}]); }
function soundPoints(){ playSequence([{f:523,t:0,d:.14},{f:659,t:.12,d:.14},{f:784,t:.24,d:.22}]); }
function soundFinal(){ playSequence([{f:392,t:0,d:.18},{f:523,t:.16,d:.18},{f:659,t:.32,d:.18},{f:784,t:.48,d:.4}]); }
