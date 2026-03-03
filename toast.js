// Simple global toast system
let toastContainer = null

function getContainer() {
  if (!toastContainer) {
    toastContainer = document.createElement('div')
    toastContainer.style.cssText = 'position:fixed;bottom:1.5rem;left:50%;transform:translateX(-50%);z-index:99999;display:flex;flex-direction:column;align-items:center;gap:.6rem;width:340px;pointer-events:none;'
    document.body.appendChild(toastContainer)
  }
  return toastContainer
}

export function showToast(icon, title, sub = '', type = 'info') {
  const c = getContainer()
  const el = document.createElement('div')
  const borderColor = type === 'success' ? 'rgba(52,211,153,.35)' : type === 'warning' ? 'rgba(251,191,36,.35)' : 'rgba(96,165,250,.35)'
  el.style.cssText = `
    width:100%;padding:.9rem 1.2rem;border-radius:16px;
    background:rgba(17,24,39,.97);border:1px solid ${borderColor};
    backdrop-filter:blur(20px);box-shadow:0 20px 50px rgba(0,0,0,.5);
    display:flex;align-items:center;gap:.8rem;font-family:'DM Sans',sans-serif;
    font-size:.85rem;pointer-events:all;
  `
  el.className = 'toast-in'
  el.innerHTML = `<span style="font-size:1.3rem;flex-shrink:0">${icon}</span>
    <div><strong style="display:block;margin-bottom:2px">${title}</strong>
    <span style="color:rgba(241,245,249,.5);font-size:.78rem">${sub}</span></div>`
  c.appendChild(el)
  setTimeout(() => { el.className = 'toast-out'; setTimeout(() => el.remove(), 300) }, 4000)
}

export function playSound(step = 0) {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)()
    const freqs = [523,659,784,880,1047]
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.connect(gain); gain.connect(ctx.destination)
    osc.frequency.value = freqs[step] || 523
    osc.type = step === 4 ? 'sine' : 'triangle'
    gain.gain.setValueAtTime(.12, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + .45)
    osc.start(); osc.stop(ctx.currentTime + .45)
    if (step === 4) {
      [523,659,784].forEach((f,i) => {
        const o2=ctx.createOscillator(), g2=ctx.createGain()
        o2.connect(g2); g2.connect(ctx.destination)
        o2.frequency.value = f; o2.type='sine'
        const t = ctx.currentTime + i*.12
        g2.gain.setValueAtTime(.08, t)
        g2.gain.exponentialRampToValueAtTime(.001, t+.5)
        o2.start(t); o2.stop(t+.5)
      })
    }
  } catch(e) {}
}

export function launchConfetti() {
  const colors = ['#f472b6','#fbbf24','#34d399','#60a5fa','#c084fc','#fb7185']
  for (let i = 0; i < 70; i++) {
    setTimeout(() => {
      const p = document.createElement('div')
      p.className = 'particle'
      const size = Math.random() * 8 + 3
      p.style.cssText = `
        width:${size}px;height:${size}px;background:${colors[Math.floor(Math.random()*colors.length)]};
        left:${Math.random()*100}vw;top:${Math.random()*60+20}vh;
        --tx:${(Math.random()-.5)*400}px;--ty:${(Math.random()-.5)*300-100}px;
        border-radius:${Math.random()>.5?'50%':'3px'};
      `
      document.body.appendChild(p)
      setTimeout(() => p.remove(), 1500)
    }, i * 35)
  }
}
