import { useState, useEffect } from 'react'
import axios from 'axios'
import { products as localProducts } from '../data/products'

const STATUS = { received:'Alındı', payment_confirmed:'Ödeme OK', preparing:'Hazırlanıyor', on_the_way:'Yolda', delivered:'Teslim', cancelled:'İptal' }
const STATUS_COLOR = { received:'#fbbf24', payment_confirmed:'#60a5fa', preparing:'#c084fc', on_the_way:'#fb923c', delivered:'#34d399', cancelled:'#f87171' }
const inp = { width:'100%',background:'rgba(255,255,255,.05)',border:'1px solid rgba(255,255,255,.1)',borderRadius:'11px',padding:'.7rem .9rem',color:'white',fontFamily:'DM Sans,sans-serif',fontSize:'.85rem',outline:'none' }

export default function Admin() {
  const [tab, setTab]         = useState('orders')
  const [orders, setOrders]   = useState([])
  const [products, setProducts] = useState(localProducts)
  const [loading, setLoading] = useState(false)
  const [newP, setNewP]       = useState({ name:'', brand:'', price:'', oldPrice:'', emoji:'🧴', category:'skincare', badge:'' })
  const [loginOk, setLoginOk] = useState(false)
  const [loginForm, setLoginForm] = useState({ email:'', password:'' })
  const [loginErr, setLoginErr]   = useState('')

  const doLogin = async e => {
    e.preventDefault()
    // Demo mode: always works with correct credentials
    if (loginForm.email === 'admin@kizilay.com' && loginForm.password === 'admin123') {
      setLoginOk(true)
      return
    }
    // Try real backend
    try {
      const res = await axios.post('/api/auth/login', loginForm)
      if (res.data.success) setLoginOk(true)
      else setLoginErr('Hatalı email veya şifre')
    } catch {
      setLoginErr('Hatalı bilgiler. Demo: admin@kizilay.com / admin123')
    }
  }

  const DEMO_ORDERS = [
    { _id:'1001', orderId:'KZ-2026-10021', customerName:'Ayşe Kaya',   phone:'0532 111 22 33', address:'Atatürk Bulvarı No:145, Kızılay', items:[{emoji:'🧴',name:'Nemlendirici Krem',qty:1},{emoji:'💄',name:'Ruj Velvet',qty:2}], total:447, status:'on_the_way',  note:'3. kat zil yok' },
    { _id:'1002', orderId:'KZ-2026-10022', customerName:'Mert Yılmaz', phone:'0533 444 55 66', address:'Mithatpaşa Cad. No:32, Kızılay',  items:[{emoji:'☀️',name:'Güneş Kremi SPF50+',qty:1}],                              total:219, status:'preparing',   note:'' },
    { _id:'1003', orderId:'KZ-2026-10023', customerName:'Elif Demir',  phone:'0535 777 88 99', address:'Ziya Gökalp Cad. No:10, Kızılay', items:[{emoji:'🌊',name:'Micellar Temizleyici',qty:1},{emoji:'🍼',name:'Bebek Losyonu',qty:1}], total:148, status:'delivered', note:'Teşekkürler!' },
  ]

  const fetchOrders = async () => {
    setLoading(true)
    try {
      const r = await axios.get('/api/orders')
      const data = r.data?.data || []
      setOrders(data.length > 0 ? data : DEMO_ORDERS)
    } catch {
      setOrders(DEMO_ORDERS)
    }
    setLoading(false)
  }

  useEffect(() => { if (loginOk && tab==='orders') fetchOrders() }, [loginOk, tab])

  const updateStatus = async (id, status) => {
    // Update UI immediately (works in demo mode)
    setOrders(prev => prev.map(o => o._id===id||o.orderId===id ? {...o,status} : o))
    // Try backend (optional)
    try { await axios.patch('/api/orders/'+id+'/status', { status }) } catch {}
  }

  const addProduct = async e => {
    e.preventDefault()
    const body = {...newP, price:Number(newP.price), oldPrice:newP.oldPrice?Number(newP.oldPrice):null}
    try { const r=await axios.post('/api/products',body); setProducts(p=>[r.data.data,...p]) }
    catch { setProducts(p=>[{_id:String(Date.now()),...body},...p]) }
    setNewP({name:'',brand:'',price:'',oldPrice:'',emoji:'🧴',category:'skincare',badge:''})
  }

  const deleteProduct = async id => {
    try { await axios.delete('/api/products/'+id) } catch {}
    setProducts(p=>p.filter(x=>x._id!==id))
  }

  /* ── Login screen ── */
  if (!loginOk) return (
    <main style={{paddingTop:'7rem',minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center',padding:'7rem 1.5rem'}}>
      <div style={{width:'100%',maxWidth:'380px',background:'rgba(17,24,39,.8)',border:'1px solid rgba(255,255,255,.12)',borderRadius:'24px',padding:'2.5rem'}}>
        <div style={{fontFamily:'Syne,sans-serif',fontSize:'1.6rem',fontWeight:800,marginBottom:'.4rem'}}>⚙️ Admin Giriş</div>
        <div style={{fontSize:'.82rem',color:'rgba(241,245,249,.4)',marginBottom:'2rem'}}>Yönetim paneline erişim</div>
        {loginErr && <div style={{background:'rgba(248,113,113,.12)',border:'1px solid rgba(248,113,113,.3)',borderRadius:'10px',padding:'.7rem 1rem',fontSize:'.8rem',color:'#f87171',marginBottom:'1rem'}}>{loginErr}</div>}
        <form onSubmit={doLogin} style={{display:'flex',flexDirection:'column',gap:'1rem'}}>
          {[{k:'email',t:'email',ph:'admin@kizilay.com'},{k:'password',t:'password',ph:'••••••••'}].map(f=>(
            <input key={f.k} type={f.t} placeholder={f.ph} required value={loginForm[f.k]} onChange={e=>setLoginForm(p=>({...p,[f.k]:e.target.value}))} style={inp}
              onFocus={e=>e.target.style.borderColor='rgba(244,114,182,.5)'} onBlur={e=>e.target.style.borderColor='rgba(255,255,255,.1)'} />
          ))}
          <button type="submit" style={{padding:'1rem',borderRadius:'14px',border:'none',background:'linear-gradient(135deg,#db2777,#f472b6)',color:'white',fontFamily:'Syne,sans-serif',fontWeight:700,cursor:'pointer'}}>Giriş Yap</button>
        </form>
        <div style={{marginTop:'1rem',fontSize:'.72rem',color:'rgba(241,245,249,.3)',textAlign:'center'}}>Demo: admin@kizilay.com / admin123</div>
      </div>
    </main>
  )

  const stats = [
    {label:'Toplam Sipariş',value:orders.length,          icon:'📦',color:'#60a5fa'},
    {label:'Teslim Edildi', value:orders.filter(o=>o.status==='delivered').length, icon:'✅',color:'#34d399'},
    {label:'Aktif Ürün',    value:products.length,         icon:'🛍️',color:'#f472b6'},
    {label:'Toplam Ciro',   value:'₺'+orders.reduce((s,o)=>s+(o.total||0),0).toLocaleString(), icon:'💰',color:'#fbbf24'},
  ]

  return (
    <main style={{paddingTop:'7rem',minHeight:'100vh',padding:'7rem 3rem 4rem'}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-end',marginBottom:'2rem'}}>
        <div>
          <span className="section-label">Yönetim</span>
          <h1 style={{fontFamily:'Syne,sans-serif',fontSize:'2.5rem',fontWeight:800}}>Admin Paneli</h1>
        </div>
        <div style={{display:'flex',alignItems:'center',gap:'.5rem',fontSize:'.78rem',padding:'.4rem .9rem',borderRadius:'100px',background:'rgba(52,211,153,.1)',border:'1px solid rgba(52,211,153,.25)',color:'#34d399'}}>
          <span style={{width:'7px',height:'7px',borderRadius:'50%',background:'#34d399',animation:'pulse2 2s infinite'}}></span> Çevrimiçi
        </div>
      </div>
      <style>{`@keyframes pulse2{0%,100%{opacity:1}50%{opacity:.4}}`}</style>

      {/* Stats */}
      <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:'1.2rem',marginBottom:'2rem'}}>
        {stats.map(s=>(
          <div key={s.label} style={{padding:'1.5rem',borderRadius:'20px',background:'rgba(17,24,39,.7)',border:'1px solid rgba(255,255,255,.08)'}}>
            <div style={{fontSize:'1.8rem',marginBottom:'.5rem'}}>{s.icon}</div>
            <div style={{fontFamily:'Syne,sans-serif',fontSize:'1.8rem',fontWeight:700,color:s.color}}>{s.value}</div>
            <div style={{fontSize:'.75rem',color:'rgba(241,245,249,.35)',marginTop:'.2rem'}}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{display:'flex',gap:'.6rem',marginBottom:'1.5rem'}}>
        {[['orders','📦 Siparişler'],['products','🛍️ Ürünler']].map(([id,label])=>(
          <button key={id} onClick={()=>setTab(id)} style={{padding:'.55rem 1.3rem',borderRadius:'100px',border:'none',cursor:'pointer',fontFamily:'DM Sans,sans-serif',fontSize:'.85rem',fontWeight:600,transition:'all .25s',background:tab===id?'linear-gradient(135deg,#db2777,#f472b6)':'rgba(255,255,255,.07)',color:'white'}}>{label}</button>
        ))}
        {tab==='orders'&&<button onClick={fetchOrders} style={{padding:'.5rem .9rem',borderRadius:'100px',background:'rgba(255,255,255,.07)',border:'none',color:'rgba(241,245,249,.6)',fontSize:'.8rem',cursor:'pointer',fontFamily:'DM Sans,sans-serif'}}>🔄 Yenile</button>}
      </div>

      {/* ORDERS */}
      {tab==='orders'&&(
        <div style={{display:'flex',flexDirection:'column',gap:'1rem'}}>
          {loading&&<div style={{textAlign:'center',padding:'3rem',color:'rgba(241,245,249,.3)'}}>⏳ Yükleniyor...</div>}
          {!loading&&orders.length===0&&(
            <div style={{textAlign:'center',padding:'4rem',color:'rgba(241,245,249,.3)'}}>
              <div style={{fontSize:'3.5rem',marginBottom:'1rem'}}>📭</div>
              <div>Henüz sipariş yok</div>
              <div style={{fontSize:'.78rem',marginTop:'.3rem',opacity:.5}}>Siparişler burada görünecek</div>
            </div>
          )}
          {orders.map(o=>(
            <div key={o._id} style={{padding:'1.4rem 1.6rem',borderRadius:'20px',background:'rgba(17,24,39,.7)',border:'1px solid rgba(255,255,255,.08)',display:'flex',gap:'1.5rem',alignItems:'flex-start',flexWrap:'wrap'}}>
              <div style={{flex:1,minWidth:'200px'}}>
                <div style={{fontFamily:'Syne,sans-serif',fontWeight:700,marginBottom:'.3rem'}}>#{o.orderId||o._id} — {o.customerName}</div>
                <div style={{fontSize:'.78rem',color:'rgba(241,245,249,.4)'}}>📞 {o.phone}</div>
                <div style={{fontSize:'.78rem',color:'rgba(241,245,249,.4)'}}>📍 {o.address}</div>
                {o.note&&<div style={{fontSize:'.75rem',color:'rgba(241,245,249,.3)',fontStyle:'italic',marginTop:'.2rem'}}>"{o.note}"</div>}
                <div style={{display:'flex',gap:'.5rem',flexWrap:'wrap',marginTop:'.7rem'}}>
                  {(o.items||[]).map((item,i)=>(
                    <span key={i} style={{fontSize:'.72rem',padding:'.2rem .6rem',borderRadius:'8px',background:'rgba(255,255,255,.06)'}}>{item.emoji} {item.name} ×{item.qty}</span>
                  ))}
                </div>
              </div>
              <div style={{textAlign:'right',flexShrink:0}}>
                <div style={{fontFamily:'Syne,sans-serif',fontSize:'1.3rem',fontWeight:700,color:'#fbbf24',marginBottom:'.4rem'}}>₺{o.total}</div>
                <div style={{fontSize:'.72rem',padding:'.25rem .7rem',borderRadius:'100px',display:'inline-block',marginBottom:'.6rem',background:STATUS_COLOR[o.status]+'22',color:STATUS_COLOR[o.status]}}>{STATUS[o.status]||o.status}</div>
                <br/>
                <select value={o.status} onChange={e=>updateStatus(o._id,e.target.value)}
                  style={{...inp,width:'auto',fontSize:'.78rem',padding:'.35rem .7rem',cursor:'pointer',borderRadius:'9px'}}>
                  {Object.entries(STATUS).map(([v,l])=><option key={v} value={v}>{l}</option>)}
                </select>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* PRODUCTS */}
      {tab==='products'&&(
        <div>
          <div style={{padding:'1.5rem',borderRadius:'20px',background:'rgba(244,114,182,.05)',border:'1px solid rgba(244,114,182,.15)',marginBottom:'1.5rem'}}>
            <div style={{fontFamily:'Syne,sans-serif',fontWeight:700,marginBottom:'1rem'}}>➕ Yeni Ürün Ekle</div>
            <form onSubmit={addProduct} style={{display:'grid',gridTemplateColumns:'2fr 1fr 1fr 1fr 1fr',gap:'.8rem',alignItems:'end'}}>
              {[
                {k:'name',ph:'Ürün Adı',span:'2fr'},
                {k:'brand',ph:'Marka'},
                {k:'emoji',ph:'Emoji'},
                {k:'price',ph:'Fiyat ₺',type:'number'},
                {k:'oldPrice',ph:'Eski Fiyat'},
                {k:'badge',ph:'Rozet'},
              ].map(f=>(
                <input key={f.k} type={f.type||'text'} placeholder={f.ph} required={!['oldPrice','badge'].includes(f.k)}
                  value={newP[f.k]} onChange={e=>setNewP(p=>({...p,[f.k]:e.target.value}))} style={inp} />
              ))}
              <select value={newP.category} onChange={e=>setNewP(p=>({...p,category:e.target.value}))} style={inp}>
                <option value="skincare">🧴 Cilt</option>
                <option value="makeup">💄 Makyaj</option>
                <option value="hygiene">🧼 Hijyen</option>
                <option value="men">🧔 Erkek</option>
                <option value="baby">🍼 Bebek</option>
              </select>
              <button type="submit" style={{padding:'.7rem 1rem',borderRadius:'11px',background:'linear-gradient(135deg,#db2777,#f472b6)',border:'none',color:'white',fontFamily:'Syne,sans-serif',fontWeight:700,cursor:'pointer',whiteSpace:'nowrap'}}>+ Ekle</button>
            </form>
          </div>
          <div style={{display:'flex',flexDirection:'column',gap:'.7rem'}}>
            {products.map(p=>(
              <div key={p._id} style={{display:'flex',alignItems:'center',gap:'1rem',padding:'.9rem 1.2rem',borderRadius:'16px',background:'rgba(17,24,39,.7)',border:'1px solid rgba(255,255,255,.07)'}}>
                <span style={{fontSize:'1.6rem'}}>{p.emoji}</span>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{fontSize:'.88rem',fontWeight:500,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{p.name}</div>
                  <div style={{fontSize:'.72rem',color:'rgba(241,245,249,.35)'}}>{p.brand}</div>
                </div>
                <div style={{fontFamily:'Syne,sans-serif',color:'#fbbf24',fontWeight:700}}>₺{p.price}</div>
                {p.oldPrice&&<div style={{fontSize:'.78rem',textDecoration:'line-through',color:'rgba(241,245,249,.25)'}}>₺{p.oldPrice}</div>}
                {p.badge&&<span style={{fontSize:'.7rem',padding:'.2rem .6rem',borderRadius:'8px',background:'rgba(244,114,182,.15)',color:'#f472b6'}}>{p.badge}</span>}
                <button onClick={()=>deleteProduct(p._id)} style={{background:'none',border:'none',color:'rgba(241,245,249,.25)',cursor:'pointer',fontSize:'.9rem',transition:'color .2s'}} onMouseEnter={e=>e.target.style.color='#f87171'} onMouseLeave={e=>e.target.style.color='rgba(241,245,249,.25)'}>🗑️</button>
              </div>
            ))}
          </div>
        </div>
      )}
    </main>
  )
}
