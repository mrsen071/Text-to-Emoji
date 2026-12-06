 const base64chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
    const emojiList = [
      "😀","😁","😂","🤣","😃","😄","😅","😆","😉","😊",
      "😋","😎","😍","😘","🥰","😗","😙","😚","🙂","🤗",
      "🤩","🤔","🤨","😐","😑","😶","🙄","😏","😣","😥",
      "😮","🤐","😯","😪","😫","🥱","😴","😌","😛","😜",
      "😝","🤤","😒","😓","😔","😕","🙃","🤑","😲","☹️",
      "🙁","😖","😞","😟","😤","😢","😭","😦","😧","😨",
      "😩","🤯","😬","😰","😱","🥵","🥶","😳","🙅","👩‍🔬",
      "👮","👩‍🎨","👥","🙆","👷","👤"
    ];

    const charToEmoji = {};
    const emojiToChar = {};
    base64chars.split('').forEach((c,i)=>{
      charToEmoji[c] = emojiList[i];
      emojiToChar[emojiList[i]] = c;
    });

    const encryptTab = document.getElementById('encrypt-tab');
    const decryptTab = document.getElementById('decrypt-tab');
    const actionBtn = document.getElementById('action-btn');
    const inputEl = document.getElementById('input');
    const pwdEl = document.getElementById('password');
    const outputEl = document.getElementById('output');
    const copyBtn = document.getElementById('copy-btn');
    const heading = document.getElementById('heading');

    let mode = 'encrypt';

    encryptTab.addEventListener('click', () => {
      mode = 'encrypt';
      encryptTab.classList.add('active');
      decryptTab.classList.remove('active');
      actionBtn.textContent = 'Encrypt Text';
      heading.textContent = 'Text → Emojis';
      inputEl.placeholder = 'Type your message here...';
      inputEl.value = '';
      outputEl.textContent = '';
      copyBtn.style.display = 'none';
    });

    decryptTab.addEventListener('click', () => {
      mode = 'decrypt';
      decryptTab.classList.add('active');
      encryptTab.classList.remove('active');
      actionBtn.textContent = 'Decrypt Emojis';
      heading.textContent = 'Emojis → Text';
      inputEl.placeholder = 'Paste emojis here...';
      inputEl.value = '';
      outputEl.textContent = '';
      copyBtn.style.display = 'none';
    });

    actionBtn.addEventListener('click', () => {
      const text = inputEl.value.trim();
      const pass = pwdEl.value.trim();
      if (!text || !pass) return alert('Please enter both input and password.');

      if (mode === 'encrypt') {
        const combined = pass + '::' + text;
        const b64 = btoa(combined);
        const emojis = b64.split('').map(c => charToEmoji[c]).join('');
        outputEl.textContent = emojis;
        copyBtn.style.display = 'inline-block';
      } else {
        const emojis = [...text];
        const b64 = emojis.map(e => emojiToChar[e] || '').join('');
        try {
          const dec = atob(b64);
          const [savedPass, msg] = dec.split('::');
          outputEl.textContent = savedPass === pass ? msg : '❌ Incorrect password.';
        } catch {
          outputEl.textContent = '❌ Invalid emoji string.';
        }
        copyBtn.style.display = 'inline-block';
      }
    });

    copyBtn.addEventListener('click', () => {
      const textToCopy = outputEl.innerText || outputEl.textContent;
      if (!textToCopy) return;

      navigator.clipboard.writeText(textToCopy).then(() => {
        copyBtn.textContent = "✅ Copied!";
        setTimeout(() => copyBtn.textContent = "📋 Copy Output", 1500);
      }).catch(() => {
        const textarea = document.createElement('textarea');
        textarea.value = textToCopy;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        copyBtn.textContent = "✅ Copied!";
        setTimeout(() => copyBtn.textContent = "📋 Copy Output", 1500);
      });
    });