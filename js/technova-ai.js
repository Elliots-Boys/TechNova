'use strict';

(() => {
  const HISTORY_KEY = 'technova-cloudflare-ai-history-v1';
  const MAX_HISTORY = 12;
  const $ = (id) => document.getElementById(id);
  const chat = $('aiChat');
  const form = $('aiForm');
  const input = $('aiInput');
  const status = $('aiStatus');
  const send = $('aiSend');
  let messages = loadHistory();
  let busy = false;

  function loadHistory() {
    try {
      const saved = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
      if (!Array.isArray(saved)) return [];
      return saved.filter((item) => item && ['user', 'assistant'].includes(item.role) &&
        typeof item.content === 'string').slice(-MAX_HISTORY);
    } catch (_) {
      return [];
    }
  }

  function saveHistory() {
    try { localStorage.setItem(HISTORY_KEY, JSON.stringify(messages.slice(-MAX_HISTORY))); }
    catch (_) { status.textContent = 'Chat is working, but browser storage is unavailable.'; }
  }

  function addMessage(role, content) {
    const bubble = document.createElement('div');
    bubble.className = 'ai-msg ' + role;
    bubble.textContent = content;
    chat.appendChild(bubble);
    chat.scrollTop = chat.scrollHeight;
  }

  function render() {
    chat.replaceChildren();
    if (!messages.length) {
      addMessage('assistant', "Hi! I'm the new TechNova AI assistant. What would you like to explore?");
      return;
    }
    messages.forEach((item) => addMessage(item.role, item.content));
  }

  async function ask(question) {
    if (busy || !question) return;
    busy = true;
    send.disabled = true;
    input.disabled = true;
    status.textContent = 'TechNova AI is thinking…';
    messages.push({ role: 'user', content: question });
    messages = messages.slice(-MAX_HISTORY);
    addMessage('user', question);
    saveHistory();
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 60000);
    try {
      const response = await fetch('/api/technova-ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages }),
        signal: controller.signal
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || 'The AI service could not complete that request.');
      if (typeof data.reply !== 'string' || !data.reply.trim()) throw new Error('The AI service returned an empty response.');
      const reply = data.reply.trim().slice(0, 12000);
      messages.push({ role: 'assistant', content: reply });
      messages = messages.slice(-MAX_HISTORY);
      addMessage('assistant', reply);
      saveHistory();
      status.textContent = '';
    } catch (error) {
      messages = messages.filter((item, index) => !(item.role === 'user' && index === messages.length - 1));
      saveHistory();
      const message = error.name === 'AbortError'
        ? 'The AI took too long to respond. Please try again.'
        : (error.message || 'Something went wrong. Please try again.');
      addMessage('assistant', message);
      status.textContent = 'Your message could not be completed.';
    } finally {
      clearTimeout(timeoutId);
      busy = false;
      send.disabled = false;
      input.disabled = false;
      input.focus();
    }
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const question = input.value.trim();
    if (!question || busy) return;
    input.value = '';
    ask(question);
  });

  document.querySelectorAll('[data-prompt]').forEach((button) => {
    button.addEventListener('click', () => {
      input.value = button.dataset.prompt || '';
      input.focus();
    });
  });

  $('aiNewChat').addEventListener('click', () => {
    messages = [];
    saveHistory();
    render();
    status.textContent = 'Started a new chat.';
    input.focus();
  });

  $('aiClearHistory').addEventListener('click', () => {
    messages = [];
    saveHistory();
    render();
    status.textContent = 'Saved chat history cleared from this browser.';
  });

  render();
})();
