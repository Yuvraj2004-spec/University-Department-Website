(function(){
  const toggle = document.getElementById('cu-chatbot-toggle');
  const panel = document.getElementById('cu-chatbot');
  const closeBtn = document.getElementById('cu-chatbot-close');
  const form = document.getElementById('cu-chatbot-form');
  const input = document.getElementById('cu-chatbot-input');
  const messagesEl = document.getElementById('cu-chatbot-messages');

  if(!toggle || !panel || !closeBtn || !form || !input || !messagesEl){
    console.warn('Chatbot elements not found. Disabling chatbot.');
    document.querySelectorAll('.cu-chatbot, .cu-chatbot-toggle').forEach(el => el.style.display = 'none');
    return;
  }

  function openChat(){ panel.classList.remove('closed'); toggle.setAttribute('aria-expanded','true'); panel.setAttribute('aria-hidden','false'); input.focus(); }
  function closeChat(){ panel.classList.add('closed'); toggle.setAttribute('aria-expanded','false'); panel.setAttribute('aria-hidden','true'); }

  toggle.addEventListener('click', ()=>{ if(panel.classList.contains('closed')) openChat(); else closeChat(); });
  closeBtn.addEventListener('click', closeChat);

  function appendMessage(text, cls){ const div = document.createElement('div'); div.className = cls; div.textContent = text; messagesEl.appendChild(div); messagesEl.scrollTop = messagesEl.scrollHeight; }

  // determine API endpoint: override with window.CU_CHATBOT_API_URL, otherwise same-origin
  const API_BASE = (typeof window.CU_CHATBOT_API_URL === 'string')
    ? window.CU_CHATBOT_API_URL.replace(/\/$/, '')
    : (location.protocol === 'file:' ? 'http://localhost:3000' : '');

  async function sendMessage(message){
    appendMessage(message, 'user-message');
    appendMessage('Typing…', 'bot-message');
    try{
      const resp = await fetch((API_BASE || '') + '/api/chat', {
        method:'POST',
        headers:{ 'Content-Type':'application/json' },
        body: JSON.stringify({ message, history: window.cuChatHistory || [] })
      });
      const data = await resp.json();
      // remove the temporary "Typing…" message
      const botMsgs = messagesEl.querySelectorAll('.bot-message');
      if(botMsgs && botMsgs.length) botMsgs[botMsgs.length-1].remove();

      if(data && data.choices && data.choices[0] && data.choices[0].message){
        const text = data.choices[0].message.content.trim();
        appendMessage(text, 'bot-message');
        // save to history (role,user/bot format)
        window.cuChatHistory = window.cuChatHistory || [];
        window.cuChatHistory.push({ role:'user', content: message });
        window.cuChatHistory.push({ role:'assistant', content: text });
      } else if(data && data.error){
        appendMessage('Error: ' + (data.error.message||data.error), 'bot-message');
      } else {
        appendMessage('No response from server.', 'bot-message');
      }
    } catch(err){
      const botMsgs = messagesEl.querySelectorAll('.bot-message');
      if(botMsgs && botMsgs.length) botMsgs[botMsgs.length-1].remove();
      appendMessage('Request failed: ' + err.message, 'bot-message');
    }
  }

  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const text = input.value.trim();
    if(!text) return;
    input.value = '';
    sendMessage(text);
  });

  // Test server connection on load
  setTimeout(() => {
    fetch((API_BASE || '') + '/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: 'test' })
    }).catch(err => {
      console.warn('Chat server unreachable. Disabling chatbot.', err.message);
      toggle.style.display = 'none';
      panel.style.display = 'none';
    });
  }, 1000);
})();
