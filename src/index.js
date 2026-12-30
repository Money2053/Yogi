const HTML = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#101b2b"><title>Yogi AI — Your thoughtful AI companion</title>
<style>
:root{color-scheme:dark;font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;background:#0d1724;color:#edf3f8;font-synthesis:none}
*{box-sizing:border-box}body{margin:0;min-height:100vh;background:radial-gradient(ellipse at 50% -20%,#234257 0,transparent 55%),#0d1724}
button,textarea,select{font:inherit}button{cursor:pointer}
.app{min-height:100vh;display:grid;grid-template-columns:260px minmax(0,1fr);max-width:1600px;margin:auto}
.sidebar{padding:22px 16px;border-right:1px solid #26394a;background:#101d2b;display:flex;flex-direction:column;gap:22px}
.brand{display:flex;align-items:center;gap:11px;padding:4px 8px}.logo{width:38px;height:38px;border-radius:13px;background:linear-gradient(145deg,#9ac8b5,#477f79);display:grid;place-items:center;color:#10242b;font-weight:800;font-size:21px}.brand-name{font-size:20px;font-weight:700;letter-spacing:-.04em}.brand-sub{font-size:11px;color:#91a7b6;margin-top:2px;letter-spacing:.08em;text-transform:uppercase}
.new-chat{border:1px solid #3b5868;background:#1a3040;color:#eaf4f2;border-radius:12px;padding:12px 14px;text-align:left;display:flex;align-items:center;gap:10px;font-weight:600}.new-chat:hover{background:#234052}
.side-label{font-size:11px;color:#8298a9;text-transform:uppercase;letter-spacing:.12em;padding:0 9px}.history-empty{font-size:13px;color:#8499a8;padding:0 9px;line-height:1.6}.side-bottom{margin-top:auto;border-top:1px solid #26394a;padding:16px 8px 4px;color:#8da2b2;font-size:12px;line-height:1.6}
.main{min-width:0;display:flex;flex-direction:column;min-height:100vh}.topbar{height:72px;display:flex;align-items:center;justify-content:space-between;padding:0 clamp(18px,4vw,48px);border-bottom:1px solid #26394a;background:#0e1a28cc;backdrop-filter:blur(14px)}.top-title{font-size:14px;color:#c5d3dd;font-weight:600}.top-right{display:flex;align-items:center;gap:12px}.language-label{font-size:12px;color:#9bb0bf}.language{background:#172a3a;border:1px solid #385064;border-radius:9px;color:#edf3f8;padding:8px 10px;max-width:150px}.model-state{font-size:11px;color:#e9c78e;border:1px solid #6b5738;background:#30291e;padding:7px 10px;border-radius:99px}
.content{width:min(900px,100%);margin:0 auto;padding:clamp(28px,6vh,72px) 24px 24px;flex:1;display:flex;flex-direction:column}.welcome{margin:auto 0;max-width:680px;padding-bottom:8vh}.eyebrow{color:#9bc5b5;font-size:12px;text-transform:uppercase;letter-spacing:.16em;font-weight:650}.welcome h1{font-size:clamp(38px,6vw,58px);letter-spacing:-.055em;line-height:1.08;margin:17px 0 14px}.welcome h1 span{color:#a7cbbd}.welcome p{color:#aebfcb;font-size:16px;line-height:1.7;max-width:590px;margin:0}.suggestions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:30px}.suggestion{background:#142637;border:1px solid #2d4558;border-radius:13px;padding:14px;text-align:left;color:#cbd8e1;font-size:13px;line-height:1.45}.suggestion:hover{border-color:#6b9b8c;background:#192e3e}.suggestion strong{display:block;color:#edf3f8;font-size:13px;margin-bottom:5px}
.messages{display:none;flex-direction:column;gap:20px;padding:8px 0 30px}.message{display:flex;gap:12px;align-items:flex-start}.avatar{flex:0 0 32px;width:32px;height:32px;border-radius:11px;display:grid;place-items:center;font-size:13px;font-weight:700;background:#315b55;color:#d9f0e5}.message.user .avatar{background:#34475c;color:#e2ebf5}.bubble{max-width:calc(100% - 44px);line-height:1.65;font-size:14px;color:#d5e0e8;white-space:pre-wrap;overflow-wrap:anywhere;padding-top:3px}.message.user .bubble{color:#f0f4f7}.composer-wrap{position:sticky;bottom:0;padding:16px 24px 20px;background:linear-gradient(transparent,#0d1724 18%)}.composer{width:min(850px,100%);margin:auto;border:1px solid #3a5668;background:#152839;border-radius:18px;padding:12px 13px 10px;box-shadow:0 14px 40px #0003}.composer textarea{display:block;width:100%;resize:none;min-height:52px;max-height:160px;border:0;outline:0;background:transparent;color:#f1f5f8;padding:7px 8px;font-size:14px;line-height:1.5}.composer textarea::placeholder{color:#8299a9}.composer-bottom{display:flex;align-items:center;justify-content:space-between;padding:5px 3px 0 8px}.hint{font-size:11px;color:#8096a6}.send{border:0;border-radius:11px;background:#a5cdbb;color:#10251f;font-weight:750;padding:9px 16px}.send:disabled{opacity:.5;cursor:not-allowed}.footnote{text-align:center;color:#72899a;font-size:10px;margin:9px 0 0}
@media(max-width:720px){.app{grid-template-columns:1fr}.sidebar{display:none}.topbar{height:62px;padding:0 16px}.top-right{gap:7px}.model-state{font-size:10px;padding:6px 8px}.language-label{display:none}.content{padding:34px 18px 18px}.welcome{margin:auto 0;padding-bottom:5vh}.welcome p{font-size:14px}.suggestions{grid-template-columns:1fr}.composer-wrap{padding:12px 12px 16px}.hint{max-width:65%;font-size:10px}}
</style>
</head>
<body>
<div class="app">
<aside class="sidebar">
 <div class="brand"><div class="logo">Y</div><div><div class="brand-name">Yogi</div><div class="brand-sub">AI companion</div></div></div>
 <button class="new-chat" id="newChat"><span aria-hidden="true">＋</span> New conversation</button>
 <div class="side-label">Conversations</div><div class="history-empty" id="historyEmpty">Your conversations will appear here during this session.</div>
 <div class="side-bottom">Thoughtful answers. Clear thinking.<br>Built for four languages.</div>
</aside>
<main class="main">
 <header class="topbar"><div class="top-title">Your personal AI space</div><div class="top-right"><span class="language-label">Language</span><select class="language" id="language" aria-label="Choose language"><option value="en">English</option><option value="sv">Svenska</option><option value="kn">ಕನ್ನಡ</option><option value="hi">हिन्दी</option></select><span class="model-state" title="The interface is ready; the AI model is not connected yet">Model not connected</span></div></header>
 <section class="content">
  <div class="welcome" id="welcome"><div class="eyebrow">A calmer way to think and create</div><h1>Hello. I'm <span>Yogi.</span></h1><p>Your thoughtful, professional and friendly AI companion. Ask a question, explore an idea, or get help with your next task.</p>
   <div class="suggestions">
    <button class="suggestion" data-prompt="Help me organise my thoughts and plan my week."><strong>Plan with clarity</strong>Organise ideas and next steps</button>
    <button class="suggestion" data-prompt="Explain a difficult topic in simple terms."><strong>Learn something</strong>Understand a complex topic</button>
    <button class="suggestion" data-prompt="Help me write a clear and professional email."><strong>Write better</strong>Draft or improve a message</button>
    <button class="suggestion" data-prompt="Help me practise a language with a short conversation."><strong>Practise a language</strong>Learn through conversation</button>
   </div>
  </div>
  <div class="messages" id="messages" aria-live="polite"></div>
 </section>
 <div class="composer-wrap"><form class="composer" id="chatForm"><textarea id="prompt" rows="2" placeholder="Message Yogi…" aria-label="Message Yogi"></textarea><div class="composer-bottom"><span class="hint">Enter to send · Shift + Enter for a new line</span><button class="send" id="send" type="submit">Send ↑</button></div></form><div class="footnote">Yogi can make mistakes. Check important information.</div></div>
</main>
</div>
<script>
const form=document.getElementById('chatForm'), input=document.getElementById('prompt'), messages=document.getElementById('messages'), welcome=document.getElementById('welcome'), send=document.getElementById('send'), language=document.getElementById('language'), historyEmpty=document.getElementById('historyEmpty');
let conversationStarted=false;
function addMessage(role,text){const row=document.createElement('div');row.className='message '+role;const avatar=document.createElement('div');avatar.className='avatar';avatar.textContent=role==='user'?'You':'Y';const bubble=document.createElement('div');bubble.className='bubble';bubble.textContent=text;row.append(avatar,bubble);messages.append(row);return bubble;}
function startConversation(){conversationStarted=true;welcome.style.display='none';messages.style.display='flex';historyEmpty.textContent='Current conversation';}
function resetChat(){conversationStarted=false;messages.replaceChildren();messages.style.display='none';welcome.style.display='block';historyEmpty.textContent='Your conversations will appear here during this session.';input.value='';input.focus();}
document.getElementById('newChat').addEventListener('click',resetChat);
document.querySelectorAll('[data-prompt]').forEach(button=>button.addEventListener('click',()=>{input.value=button.dataset.prompt;input.focus();}));
input.addEventListener('keydown',event=>{if(event.key==='Enter'&&!event.shiftKey){event.preventDefault();form.requestSubmit();}});
input.addEventListener('input',()=>{input.style.height='auto';input.style.height=Math.min(input.scrollHeight,160)+'px';});
form.addEventListener('submit',async event=>{event.preventDefault();const text=input.value.trim();if(!text)return;startConversation();addMessage('user',text);input.value='';input.style.height='auto';send.disabled=true;const reply=addMessage('assistant','Connecting…');try{const response=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:text,language:language.value})});const data=await response.json();reply.textContent=data.error||'Yogi could not complete this request.';}catch(error){reply.textContent='Unable to reach the Yogi service. Please try again later.';}finally{send.disabled=false;input.focus();}});
</script>
</body></html>`;
export default {
 async fetch(request) {
  const url = new URL(request.url);
  if (url.pathname === "/api/health") return Response.json({ ok: true, service: "yogi-api", milestone: 2, model: "not-configured", chat_ui: "ready" }, { headers: { "Cache-Control": "no-store" } });
  if (url.pathname === "/api/chat" && request.method === "POST") return Response.json({ error: "The chat interface is ready, but Yogi's AI model is not connected yet. Model hosting is the next milestone." }, { status: 503, headers: { "Cache-Control": "no-store" } });
  if (url.pathname === "/" || url.pathname === "/index.html") return new Response(HTML, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" } });
  return new Response("Not found", { status: 404 });
 }
};