// This runs before the game module. No network or storage permission required.
(() => {
  const button = document.getElementById('language49')
  const locale = document.documentElement.lang
  const english = locale === 'en'
  button.textContent = english ? '中文' : 'English'
  button.lang = english ? 'zh-CN' : 'en'
  button.title = english ? 'Switch to Mandarin audio and Chinese text' : '切换至英文界面和英文配音'
  button.onclick = () => {
    const url = new URL(location.href)
    const next = english ? 'zh' : 'en'
    try { localStorage.setItem('signal-language', next) } catch {}
    url.searchParams.set('lang', next)
    location.replace(url.href)
  }
  if (!english) return
  const labels = /* LABELS */ {}
  const pattern = /* PHRASE */ /$^/
  const translate = text => text.replace(pattern, word => labels[word] ?? word)
  document.title = 'Signal Lost • The Tenth Heartbeat | New Earth V61 · Rendezvous'
  const walker = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT)
  while (walker.nextNode()) {
    const node = walker.currentNode
    if (node.parentElement.tagName !== 'SCRIPT' && /[一-龥]/.test(node.data)) node.data = translate(node.data)
  }
  for (const el of document.querySelectorAll('[title]')) el.title = translate(el.title)
  document.querySelector('#tag span').textContent = 'NEW EARTH'
  document.getElementById('eng').textContent = 'THE TENTH HEARTBEAT'
})()
