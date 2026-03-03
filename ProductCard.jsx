import { useState } from 'react'
import { useCart } from '../context/CartContext'
import { showToast } from '../utils/toast'

export default function ProductCard({ product }) {
  const { addToCart } = useCart()
  const [liked, setLiked] = useState(false)
  const [flash, setFlash] = useState(false)

  const handleAdd = () => {
    addToCart(product)
    setFlash(true)
    setTimeout(() => setFlash(false), 900)
    showToast('🛒', 'Sepete Eklendi', product.name, 'info')
  }

  return (
    <div style={{
      background:'rgba(17,24,39,.6)',border:'1px solid rgba(255,255,255,.08)',
      borderRadius:'20px',overflow:'hidden',cursor:'pointer',
      transition:'all .35s cubic-bezier(.25,.46,.45,.94)',
    }}
    onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-8px)';e.currentTarget.style.borderColor='rgba(244,114,182,.25)';e.currentTarget.style.boxShadow='0 20px 50px rgba(0,0,0,.3)'}}
    onMouseLeave={e=>{e.currentTarget.style.transform='';e.currentTarget.style.borderColor='rgba(255,255,255,.08)';e.currentTarget.style.boxShadow=''}}>
      {/* Image */}
      <div style={{aspectRatio:'1',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'3.5rem',position:'relative',background:'linear-gradient(135deg,rgba(244,114,182,.08),rgba(96,165,250,.05))'}}>
        <span>{product.emoji}</span>
        {product.badge && (
          <span style={{position:'absolute',top:'10px',left:'10px',background:'#db2777',color:'white',fontSize:'.6rem',fontWeight:700,padding:'.2rem .6rem',borderRadius:'100px',letterSpacing:'.06em'}}>
            {product.badge}
          </span>
        )}
        <button onClick={e=>{e.stopPropagation();setLiked(!liked)}} style={{
          position:'absolute',top:'10px',right:'10px',
          width:'32px',height:'32px',borderRadius:'50%',
          background: liked ? '#db2777' : 'rgba(255,255,255,.08)',
          border:'none',cursor:'pointer',fontSize:'.9rem',
          display:'flex',alignItems:'center',justifyContent:'center',
          transition:'all .25s',
        }}>{liked?'❤️':'🤍'}</button>
      </div>
      {/* Info */}
      <div style={{padding:'1rem'}}>
        <div style={{fontSize:'.68rem',fontWeight:700,letterSpacing:'.12em',textTransform:'uppercase',color:'#f472b6',marginBottom:'.3rem'}}>{product.brand}</div>
        <div style={{fontSize:'.88rem',fontWeight:500,lineHeight:1.4,marginBottom:'.8rem',height:'2.5em',overflow:'hidden'}}>{product.name}</div>
        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
          <div>
            <span style={{fontFamily:'Syne,sans-serif',fontSize:'1.2rem',fontWeight:700,color:'#fbbf24'}}>₺{product.price}</span>
            {product.oldPrice && <s style={{fontSize:'.75rem',color:'rgba(241,245,249,.25)',marginLeft:'.4rem'}}>₺{product.oldPrice}</s>}
          </div>
          <button onClick={e=>{e.stopPropagation();handleAdd()}} style={{
            width:'36px',height:'36px',borderRadius:'11px',border:'none',cursor:'pointer',
            background: flash ? '#10b981' : 'linear-gradient(135deg,#db2777,#f472b6)',
            color:'white',fontSize:'1.1rem',fontWeight:700,
            display:'flex',alignItems:'center',justifyContent:'center',
            transition:'all .25s',transform: flash ? 'scale(1.2)' : 'scale(1)',
            boxShadow: flash ? '0 4px 15px rgba(16,185,129,.5)' : '0 4px 15px rgba(219,39,119,.3)',
          }}>{flash ? '✓' : '+'}</button>
        </div>
      </div>
    </div>
  )
}
