import { Link, useLocation } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Navbar({ onCartOpen }) {
  const { totalItems } = useCart()
  const { pathname }   = useLocation()
  const links = [
    { to:'/',        label:'Anasayfa' },
    { to:'/shop',    label:'Ürünler'  },
    { to:'/contact', label:'İletişim' },
    { to:'/admin',   label:'⚙️ Admin' },
  ]
  return (
    <nav style={{
      position:'fixed',top:0,left:0,right:0,zIndex:1000,
      display:'flex',alignItems:'center',justifyContent:'space-between',
      padding:'1rem 2.5rem',
      background:'rgba(8,11,20,.9)',backdropFilter:'blur(20px)',
      borderBottom:'1px solid rgba(244,114,182,.1)',
    }}>
      <Link to="/" style={{fontFamily:'Syne,sans-serif',fontSize:'1.4rem',fontWeight:800,fontStyle:'italic',color:'#f472b6',textDecoration:'none'}}>
        Kızılay <span style={{color:'#fbbf24',fontStyle:'normal'}}>Beauty</span>
      </Link>
      <ul style={{display:'flex',gap:'2rem',listStyle:'none'}}>
        {links.map(l => (
          <li key={l.to}>
            <Link to={l.to} style={{
              fontSize:'.8rem',fontWeight:600,letterSpacing:'.1em',
              textTransform:'uppercase',textDecoration:'none',transition:'color .25s',
              color: pathname===l.to ? '#f472b6' : 'rgba(241,245,249,.55)',
            }}>{l.label}</Link>
          </li>
        ))}
      </ul>
      <button onClick={onCartOpen} style={{
        position:'relative',display:'flex',alignItems:'center',gap:'.5rem',
        padding:'.55rem 1.3rem',borderRadius:'100px',background:'rgba(255,255,255,.06)',
        border:'1px solid rgba(255,255,255,.14)',color:'white',fontFamily:'DM Sans,sans-serif',
        fontSize:'.85rem',fontWeight:600,cursor:'pointer',transition:'all .25s',
      }}
      onMouseEnter={e=>e.currentTarget.style.background='#ec4899'}
      onMouseLeave={e=>e.currentTarget.style.background='rgba(255,255,255,.06)'}>
        🛒 Sepet
        {totalItems > 0 && (
          <span style={{
            position:'absolute',top:'-8px',right:'-8px',
            width:'20px',height:'20px',borderRadius:'50%',
            background:'#fbbf24',color:'#080b14',
            fontSize:'.65rem',fontWeight:800,
            display:'flex',alignItems:'center',justifyContent:'center',
          }}>{totalItems}</span>
        )}
      </button>
    </nav>
  )
}
