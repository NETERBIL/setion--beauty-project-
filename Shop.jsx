import { useState } from 'react'
import ProductCard from '../components/ProductCard'
import { products, categories } from '../data/products'

export default function Shop() {
  const [sel, setSel]     = useState(null)
  const [search, setSearch] = useState('')
  const [sort, setSort]   = useState('default')

  let list = [...products]
  if (sel)    list = list.filter(p => p.category === sel)
  if (search) list = list.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase()))
  if (sort === 'asc')      list.sort((a,b) => a.price - b.price)
  if (sort === 'desc')     list.sort((a,b) => b.price - a.price)
  if (sort === 'discount') list.sort((a,b) => (b.oldPrice?b.oldPrice-b.price:0)-(a.oldPrice?a.oldPrice-a.price:0))

  const inp = {
    background:'rgba(255,255,255,.05)',border:'1px solid rgba(255,255,255,.12)',
    borderRadius:'12px',padding:'.75rem 1rem',color:'white',fontFamily:'DM Sans,sans-serif',
    fontSize:'.85rem',outline:'none',transition:'border-color .25s',
  }

  return (
    <main style={{paddingTop:'7rem',minHeight:'100vh',padding:'7rem 3rem 4rem'}}>
      <div style={{marginBottom:'2rem'}}>
        <span className="section-label">Mağaza</span>
        <h1 style={{fontFamily:'Syne,sans-serif',fontSize:'3rem',fontWeight:800}}>Tüm Ürünler</h1>
      </div>

      {/* Filters */}
      <div style={{display:'flex',gap:'1rem',flexWrap:'wrap',alignItems:'center',marginBottom:'1.5rem'}}>
        <div style={{position:'relative',flex:1,maxWidth:'340px'}}>
          <span style={{position:'absolute',left:'12px',top:'50%',transform:'translateY(-50%)',opacity:.35,fontSize:'1rem'}}>🔍</span>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Ürün veya marka ara..."
            style={{...inp,paddingLeft:'2.5rem',width:'100%'}}
            onFocus={e=>e.target.style.borderColor='rgba(244,114,182,.5)'}
            onBlur={e=>e.target.style.borderColor='rgba(255,255,255,.12)'} />
        </div>
        <select value={sort} onChange={e=>setSort(e.target.value)} style={{...inp,cursor:'pointer'}}>
          <option value="default">Varsayılan</option>
          <option value="asc">Ucuzdan Pahalıya</option>
          <option value="desc">Pahalıdan Ucuza</option>
          <option value="discount">En Çok İndirim</option>
        </select>
        <div style={{display:'flex',gap:'.5rem',flexWrap:'wrap'}}>
          <button onClick={()=>setSel(null)} style={{padding:'.5rem 1.1rem',borderRadius:'100px',border:'none',cursor:'pointer',fontFamily:'DM Sans,sans-serif',fontSize:'.8rem',fontWeight:600,transition:'all .25s',background:!sel?'linear-gradient(135deg,#db2777,#f472b6)':'rgba(255,255,255,.07)',color:'white'}}>Tümü</button>
          {categories.map(c=>(
            <button key={c.id} onClick={()=>setSel(sel===c.id?null:c.id)} style={{padding:'.5rem 1.1rem',borderRadius:'100px',border:'none',cursor:'pointer',fontFamily:'DM Sans,sans-serif',fontSize:'.8rem',fontWeight:600,transition:'all .25s',background:sel===c.id?'linear-gradient(135deg,#db2777,#f472b6)':'rgba(255,255,255,.07)',color:'white'}}>
              {c.emoji} {c.label}
            </button>
          ))}
        </div>
      </div>
      <div style={{fontSize:'.78rem',color:'rgba(241,245,249,.3)',marginBottom:'1.5rem'}}>{list.length} ürün</div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:'1.2rem'}}>
        {list.map(p => <ProductCard key={p._id} product={p} />)}
      </div>
      {list.length === 0 && (
        <div style={{textAlign:'center',padding:'5rem 0',color:'rgba(241,245,249,.3)'}}>
          <div style={{fontSize:'4rem',marginBottom:'1rem'}}>🔍</div>
          <div>Ürün bulunamadı</div>
        </div>
      )}
    </main>
  )
}
