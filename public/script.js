const urlInput = document.getElementById('urlInput');
const shortenBtn = document.getElementById('shortenBtn');
const result = document.getElementById('result');
const shortUrlInput = document.getElementById('shortUrl');
const copyBtn = document.getElementById('copyBtn');
const originalUrlSpan = document.getElementById('originalUrl');
const urlItems = document.getElementById('urlItems');

// Initialize Lucide icons
lucide.createIcons();

shortenBtn.addEventListener('click', shortenUrl);
copyBtn.addEventListener('click', copyToClipboard);

urlInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    shortenUrl();
  }
});

async function shortenUrl() {
  const url = urlInput.value.trim();
  
  if (!url) {
    alert('Please enter a URL');
    return;
  }

  try {
    const response = await fetch('/api/shorten', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ url }),
    });

    const data = await response.json();

    if (response.ok) {
      shortUrlInput.value = data.shortUrl;
      originalUrlSpan.textContent = data.originalUrl;
      result.classList.remove('hidden');
      urlInput.value = '';
      loadUrls();
    } else {
      alert(data.error || 'Failed to shorten URL');
    }
  } catch (error) {
    alert('Error: ' + error.message);
  }
}

function copyToClipboard() {
  shortUrlInput.select();
  document.execCommand('copy');
  
  copyBtn.innerHTML = '<i data-lucide="check"></i> Copied!';
  lucide.createIcons();
  setTimeout(() => {
    copyBtn.innerHTML = '<i data-lucide="copy"></i> Copy';
    lucide.createIcons();
  }, 2000);
}

async function loadUrls() {
  try {
    const response = await fetch('/api/urls');
    const urls = await response.json();
    
    urlItems.innerHTML = urls.slice(-5).reverse().map(item => `
      <div class="url-item">
        <div class="url-item-short">
          <i data-lucide="link-2"></i>
          ${item.shortUrl}
        </div>
        <div class="url-item-original">${item.originalUrl}</div>
      </div>
    `).join('');
    lucide.createIcons();
  } catch (error) {
    console.error('Error loading URLs:', error);
  }
}

loadUrls();
