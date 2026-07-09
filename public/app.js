const QUESTIONS = [
  "Was macht der Bräutigam morgens als Erstes?",
  "Was ist die größte Macke der Braut?",
  "Welches Essen liebt das Brautpaar?",
  "Womit verbringt die Braut am liebsten ihre Freizeit?",
  "Welches Wort beschreibt den Bräutigam am besten?",
  "Wo wird das Paar in 10 Jahren leben?",
  "Wer braucht morgens länger im Bad?",
  "Was darf auf keiner Party fehlen?",
  "Was war der schönste Urlaub des Paares?",
  "Wer entschuldigt sich zuerst nach einem Streit?",
  "Was schenkt man dem Paar besser nicht?",
  "Welches Haustier passt zum Paar?",
  "Welche Superkraft hätte die Braut gern?",
  "Welche Superkraft hätte der Bräutigam gern?",
  "Welches Lied darf auf der Hochzeit nicht fehlen?"
];

function normalizeAnswer(s){
  return (s||"").toLowerCase().trim()
    .replace(/[.,!?;:()"'„“]/g,"")
    .replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/ß/g,"ss")
    .replace(/\s+/g," ");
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
