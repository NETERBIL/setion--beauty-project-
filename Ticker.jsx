const items = ['🚚 Kızılay\'a 33 Dakikada Teslimat','✨ Premium Cilt Bakım Ürünleri','💄 Ücretsiz Kargo — ₺299 Üzeri','🎁 Yeni Üyelere %15 İndirim','⭐ 3.97 Müşteri Puanı']
export default function Ticker() {
  const all = [...items, ...items]
  return (
    <div style={{background:'#db2777',overflow:'hidden',whiteSpace:'nowrap',padding:'.5rem 0',position:'relative',zIndex:10}}>
      <div className="ticker-run" style={{display:'inline-flex',gap:'3rem'}}>
        {all.map((t,i) => (
          <span key={i} style={{fontSize:'.72rem',fontWeight:700,letterSpacing:'.1em',textTransform:'uppercase',opacity:.92}}>
            {t} <span style={{color:'#fde68a',margin:'0 .5rem'}}>✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
