/* Lexi chat widget for 1altx.com. Posts to the n8n "Lexi AI Agent (HubSpot)" webhook. No keys in this file. */
(function(){
  var URL="https://n8n.dakona.net/webhook/lexi-chat-hs",K="lexi_v1";
  var st={};try{st=JSON.parse(localStorage.getItem(K)||"{}")}catch(e){}
  st.sid=st.sid||Math.random().toString(36).slice(2)+Date.now().toString(36);st.h=st.h||[];st.email=st.email||"";
  function save(){try{localStorage.setItem(K,JSON.stringify(st))}catch(e){}}
  var css=document.createElement("style");css.textContent=
   "#lx-b{position:fixed;right:20px;bottom:20px;width:56px;height:56px;border-radius:50%;background:#3B82F6;color:#fff;border:0;font-size:26px;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.4);z-index:99999}"+
   "#lx-p{position:fixed;right:20px;bottom:88px;width:340px;max-width:calc(100vw - 40px);height:460px;max-height:calc(100vh - 120px);background:#fff;color:#0F172A;border-radius:12px;box-shadow:0 8px 30px rgba(0,0,0,.45);display:none;flex-direction:column;overflow:hidden;z-index:99999;font:14px/1.4 Arial,sans-serif}"+
   "#lx-p.o{display:flex}#lx-t{background:#3B82F6;color:#fff;padding:12px 14px;font-weight:700}#lx-m{flex:1;overflow:auto;padding:12px;background:#F8FAFC}"+
   ".lx-r{margin:6px 0;padding:8px 10px;border-radius:10px;max-width:85%;white-space:pre-wrap;word-wrap:break-word}.lx-a{background:#E2E8F0}.lx-u{background:#3B82F6;color:#fff;margin-left:auto}"+
   "#lx-f{display:flex;border-top:1px solid #E2E8F0}#lx-i{flex:1;border:0;padding:12px;font-size:14px;color:#0F172A;outline:none}#lx-i::placeholder{color:#64748B}#lx-s{border:0;background:#fff;color:#3B82F6;font-weight:700;padding:0 14px;cursor:pointer}";
  document.head.appendChild(css);
  var b=document.createElement("button");b.id="lx-b";b.setAttribute("aria-label","Chat with Lexi");b.innerHTML="&#128172;";
  var p=document.createElement("div");p.id="lx-p";p.innerHTML='<div id="lx-t">Lexi &middot; 1AltX</div><div id="lx-m" aria-live="polite"></div><form id="lx-f"><input id="lx-i" autocomplete="off" maxlength="1000" placeholder="Type a message..." aria-label="Message"><button id="lx-s" type="submit">Send</button></form>';
  document.body.appendChild(b);document.body.appendChild(p);
  var m=p.querySelector("#lx-m"),i=p.querySelector("#lx-i"),f=p.querySelector("#lx-f");
  function add(role,t){var d=document.createElement("div");d.className="lx-r "+(role==="user"?"lx-u":"lx-a");d.textContent=t;m.appendChild(d);m.scrollTop=m.scrollHeight;return d}
  function render(){m.innerHTML="";if(!st.h.length)add("assistant","Hi, I'm Lexi from 1AltX. How can I help?");st.h.forEach(function(x){add(x.role,x.content)})}
  b.onclick=function(){p.classList.toggle("o");if(p.classList.contains("o")){render();i.focus()}};
  f.onsubmit=function(e){e.preventDefault();var t=i.value.trim();if(!t)return;i.value="";add("user",t);var w=add("assistant","...");
    var ctl=new AbortController(),to=setTimeout(function(){ctl.abort()},70000);
    fetch(URL,{method:"POST",headers:{"Content-Type":"text/plain"},body:JSON.stringify({session_id:st.sid,message:t,history:st.h.slice(-20),email:st.email}),signal:ctl.signal})
     .then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){clearTimeout(to);var r=j.reply||"Sorry, something went wrong.";w.textContent=r;m.scrollTop=m.scrollHeight;
       st.h.push({role:"user",content:t},{role:"assistant",content:r});st.h=st.h.slice(-20);if(j.email)st.email=j.email;save()})
     .catch(function(){clearTimeout(to);w.textContent="Sorry, I'm having trouble right now. You can reach us at support@1altx.com."})};
})();
