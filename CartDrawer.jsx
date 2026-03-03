import { useCart } from '../context/CartContext'
import { useNavigate } from 'react-router-dom'

const S = {
  overlay: (open) => ({
    position:'fixed',inset:0,zIndex:9000,
    background:'rgba(0,0,0,.65)',backdropFilter:'blur(8px)',
    opacity: open?1:0,pointerEvents: open?'all':'none',
    transition:'opacity .3s',
  }),
  drawer: (open) => ({
    position:'fixed',right:0,top:0,bottom:0,zIndex:9001,
    width:'100%',maxWidth:'420px',
    background:'#080b14',borderLeft:'1px solid rgba(244,114,182,.15)',
    display:'flex',flexDirection:'column',
    transform: open?'translateX(0)':'translateX(100%)',
    transition:'transform .4s cubic-bezier(.25,.46,.45,.94)',
  }),
}

export default function CartDrawer({ open, onClose }) {
  const { items, subtotal, discount, total, totalItems, removeFromCart, updateQty } = useCart()
  const navigate = useNavigate()

  const goCheckout = () => { onClose(); navigate('/checkout') }

  return (
    <>
      <div style={S.overlay(open)} onClick={onClose} />
      <div style={S.drawer(open)}>
        {/* Header */}
        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'1.5rem',borderBottom:'1px solid rgba(255,255,255,.07)'}}>
          <span style={{fontFamily:'Syne,sans-serif',fontSize:'1.3rem',fontWeight:700}}>🛒 Sepetim</span>
          <button onClick={onClose} style={{width:'36px',height:'36px',borderRadius:'50%',background:'rgba(255,255,255,.07)',border:'none',color:'white',cursor:'pointer',fontSize:'1rem'}}>✕</button>
        </div>

        {/* Items */}
        <div style={{flex:1,overflowY:'auto',padding:'1rem 1.5rem'}}>
          {items.length === 0 ? (
            <div style={{textAlign:'center',padding:'3rem 0',color:'rgba(241,245,249,.3)'}}>
              <div style={{fontSize:'3.5rem',marginBottom:'1rem'}}>🛍️</div>
              <div>Sepetiniz boş</div>
              <div style={{fontSize:'.78rem',marginTop:'.4rem',opacity:.5}}>Ürün ekleyerek başlayın</div>
            </div>
          ) : items.map(item => (
            <div key={item._id} style={{display:'flex',gap:'1rem',padding:'.9rem 0',borderBottom:'1px solid rgba(255,255,255,.06)'}}>
              <div style={{width:'56px',height:'56px',borderRadius:'14px',background:'rgba(244,114,182,.08)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1.6rem',flexShrink:0}}>{item.emoji}</div>
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontSize:'.85rem',fontWeight:500,marginBottom:'.2rem',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{item.name}</div>
                <div style={{fontSize:'.75rem',color:'#fbbf24',marginBottom:'.4rem'}}>₺{item.price}</div>
                <div style={{display:'flex',alignItems:'center',gap:'.5rem'}}>
                  <button onClick={()=>updateQty(item._id,item.qty-1)} style={{width:'24px',height:'24px',borderRadius:'7px',background:'rgba(255,255,255,.08)',border:'1px solid rgba(255,255,255,.12)',color:'white',cursor:'pointer',fontSize:'.85rem',display:'flex',alignItems:'center',justifyContent:'center'}}>−</button>
                  <span style={{fontSize:'.85rem',minWidth:'18px',textAlign:'center'}}>{item.qty}</span>
                  <button onClick={()=>updateQty(item._id,item.qty+1)} style={{width:'24px',height:'24px',borderRadius:'7px',background:'rgba(255,255,255,.08)',border:'1px solid rgba(255,255,255,.12)',color:'white',cursor:'pointer',fontSize:'.85rem',display:'flex',alignItems:'center',justifyContent:'center'}}>+</button>
                </div>
              </div>
              <button onClick={()=>removeFromCart(item._id)} style={{alignSelf:'center',background:'none',border:'none',color:'rgba(241,245,249,.3)',cursor:'pointer',fontSize:'.9rem',transition:'color .2s'}}
                onMouseEnter={e=>e.target.style.color='#f472b6'} onMouseLeave={e=>e.target.style.color='rgba(241,245,249,.3)'}>✕</button>
            </div>
          ))}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div style={{padding:'1.2rem 1.5rem',borderTop:'1px solid rgba(255,255,255,.07)'}}>
            <div style={{display:'flex',justifyContent:'space-between',fontSize:'.82rem',color:'rgba(241,245,249,.45)',marginBottom:'.3rem'}}>
              <span>Ara Toplam</span><span>₺{subtotal}</span>
            </div>
            <div style={{display:'flex',justifyContent:'space-between',fontSize:'.82rem',color:'#34d399',marginBottom:'.6rem'}}>
              <span>İndirim (-10%)</span><span>-₺{discount}</span>
            </div>
            <div style={{display:'flex',justifyContent:'space-between',fontFamily:'Syne,sans-serif',fontWeight:700,fontSize:'1.1rem',marginBottom:'1rem'}}>
              <span>Toplam</span><span style={{color:'#fbbf24'}}>₺{total}</span>
            </div>
            <button onClick={goCheckout} style={{
              width:'100%',padding:'1rem',borderRadius:'14px',border:'none',cursor:'pointer',
              background:'linear-gradient(135deg,#db2777,#f472b6)',
              color:'white',fontFamily:'Syne,sans-serif',fontSize:'.95rem',fontWeight:700,
              boxShadow:'0 8px 25px rgba(219,39,119,.35)',transition:'all .25s',letterSpacing:'.03em',
            }}
            onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-2px)';e.currentTarget.style.boxShadow='0 12px 35px rgba(219,39,119,.5)'}}
            onMouseLeave={e=>{e.currentTarget.style.transform='';e.currentTarget.style.boxShadow='0 8px 25px rgba(219,39,119,.35)'}}>
              💳 Ödemeye Geç →
            </button>
          </div>
        )}
      </div>
    </>
  )
}
