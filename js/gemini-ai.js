'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('geminiForm');
  const input = document.getElementById('geminiInput');
  const chat = document.getElementById('geminiChat');
  const status = document.getElementById('geminiStatus');
  const send = document.getElementById('geminiSend');
  const clear = document.getElementById('geminiClear');
  if (!form || !input || !chat || !status || !send || !clear) return;

  const storageKey = 'technova_gemini_chat_v1';
  const maxHistory = 12;
  let history = [];

  const escapeHtml = value => String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);

  // Only generated, escaped HTML is inserted; raw model HTML is never trusted.
  const inlineMarkdown = value => {
    const tick = String.fromCharCode(96);
    const escaped = escapeHtml(value);
    return escaped
      .replace(new RegExp(tick + '([^' + tick + ']+)' + tick, 'g'), '<code class="gemini-inline-code">$1</code>')
      .replace(/\\*\\*([^*]+)\\*\\*/g, '<strong>$1</strong>')
      .replace(/\\*([^*]+)\\*/g, '<em>$1</em>')
      .replace(/\\[([^\\]]+)\\]\\((https?:\\/\\/[^\\s)]+)\\)/g,
        '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
  };

  const renderMarkdown = value => {
    const fragment = document.createDocumentFragment();
    const lines = String(value).replace(/\r/g, '').split('\n');
    let paragraph = [];
    let list = null;
    let codeLines = null;
    let codeElement = null;

    const flushParagraph = () => {
      if (!paragraph.length) return;
      const node = document.createElement('p');
      node.innerHTML = inlineMarkdown(paragraph.join(' '));
      fragment.appendChild(node);
      paragraph = [];
    };

    const flushList = () => {
      if (list) fragment.appendChild(list);
      list = null;
    };

    for (const line of lines) {
      if (line.trim().startsWith('```')) {
        flushParagraph();
        flushList();
        if (codeLines === null) {
          codeLines = [];
          codeElement = document.createElement('code');
        } else {
          const pre = document.createElement('pre');
          pre.className = 'gemini-code-block';
          codeElement.textContent = codeLines.join('\n');
          pre.appendChild(codeElement);
          fragment.appendChild(pre);
          codeLines = null;
          codeElement = null;
        }
        continue;
      }

      if (codeLines !== null) {
        codeLines.push(line);
        continue;
      }

      if (!line.trim()) {
        flushParagraph();
        flushList();
        continue;
      }

      const heading = line.match(/^(#{1,3})\s+(.+)$/);
      if (heading) {
        flushParagraph();
        flushList();
        const node = document.createElement('h' + Math.min(4, heading[1].length + 1));
        node.innerHTML = inlineMarkdown(heading[2]);
        fragment.appendChild(node);
        continue;
      }

      const bullet = line.match(/^\s*[-*]\s+(.+)$/);
      const numbered = line.match(/^\s*\d+[.)]\s+(.+)$/);
      if (bullet || numbered) {
        flushParagraph();
        const wantedTag = bullet ? 'ul' : 'ol';
        if (!list || list.tagName.toLowerCase() !== wantedTag) {
          flushList();
          list = document.createElement(wantedTag);
        }
        const item = document.createElement('li');
        item.innerHTML = inlineMarkdown((bullet || numbered)[1]);
        list.appendChild(item);
        continue;
      }

      flushList();
      paragraph.push(line.trim());
    }

    flushParagraph();
    flushList();

    if (codeLines !== null) {
      const pre = document.createElement('pre');
      pre.className = 'gemini-code-block';
      codeElement.textContent = codeLines.join('\n');
      pre.appendChild(codeElement);
      fragment.appendChild(pre);
    }

    return fragment;
  };

  const addMessage = (text, role) => {
    const node = document.createElement('div');
    node.className = 'gemini-msg ' + (role === 'user' ? 'user' : 'model');
    if (role === 'user') node.textContent = text;
    else node.appendChild(renderMarkdown(text));
    chat.appendChild(node);
    chat.scrollTop = chat.scrollHeight;
  };

  const render = () => {
    chat.replaceChildren();
    if (!history.length) {
      addMessage("Hello! I'm Gemini inside TechNova. What would you like to explore?", 'model');
      return;
    }
    history.forEach(item => addMessage(item.text, item.role));
  };

  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
    if (Array.isArray(saved)) {
      history = saved
        .filter(item => item && ['user', 'model'].includes(item.role) &&
          typeof item.text === 'string' && item.text.length <= 4000)
        .slice(-maxHistory);
      if (history[0]?.role === 'model') history.shift();
      while (history.length && history[history.length - 1].role === 'user') history.pop();
    }
  } catch {
    history = [];
  }
  render();

  const persist = () => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(history.slice(-maxHistory)));
    } catch {
      status.textContent = 'This browser could not save the chat history.';
    }
  };

  const ask = async message => {
    history.push({ role: 'user', text: message });
    history = history.slice(-maxHistory);
    addMessage(message, 'user');
    persist();
    input.disabled = true;
    send.disabled = true;
    status.textContent = 'Gemini is thinking…';

    try {
      const response = await fetch('/api/gemini', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: history.map(item => ({
            role: item.role === 'user' ? 'user' : 'model',
            text: item.text
          }))
        })
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        const messages = {
          429: 'The free Gemini allowance is busy or has reached its limit. Please try again later.',
          503: 'Gemini is not configured for this environment yet. The original TechNova AI backup is still available.',
          502: data.error || 'Google Gemini could not complete that request. Please try again shortly.'
        };
        throw new Error(messages[response.status] || data.error || 'Gemini could not answer that request.');
      }
      if (typeof data.reply !== 'string' || !data.reply.trim()) {
        throw new Error('Gemini returned an empty response. Please try again.');
      }

      history.push({ role: 'model', text: data.reply.trim() });
      history = history.slice(-maxHistory);
      addMessage(data.reply.trim(), 'model');
      persist();
      status.textContent = 'Reply generated by Gemini.';
    } catch (error) {
      history = history.slice(0, -1);
      persist();
      status.textContent = error.message || 'Gemini is temporarily unavailable.';
    } finally {
      input.disabled = false;
      send.disabled = false;
      input.focus();
    }
  };

  form.addEventListener('submit', async event => {
    event.preventDefault();
    const message = input.value.trim();
    if (!message || input.disabled) return;
    input.value = '';
    await ask(message);
  });

  document.querySelectorAll('.gemini-prompt').forEach(button => {
    button.addEventListener('click', () => {
      input.value = button.textContent.trim();
      input.focus();
    });
  });

  clear.addEventListener('click', () => {
    history = [];
    try { localStorage.removeItem(storageKey); } catch {}
    render();
    status.textContent = 'This browser chat has been cleared.';
  });
});
