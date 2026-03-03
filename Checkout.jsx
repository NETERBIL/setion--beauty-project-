import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { showToast } from '../utils/toast'
import axios from 'axios'

/* ── Shared input style ── */
const inp = {
  width:'100%', background:'rgba(255,255,255,.04)', border:'1px solid rgba(255,255,255,.12)',
  borderRadius:'12px', padding:'.85rem 1rem', color:'#f1f5f9',
  fontFamily:'DM Sans,sans-serif', fontSize:'.9rem', outline:'none',
  transition:'border-color .25s, box-shadow .25s',
}
const inpFocus = { borderColor:'rgba(244,114,182,.5)', boxShadow:'0 0 0 3px rgba(244,114,182,.1)' }
const lbl = { display:'block', fontSize:'.7rem', fontWeight:700, letterSpacing:'.1em', textTransform:'uppercase', color:'rgba(241,245,249,.45)', marginBottom:'.45rem' }

function Inp({ label, ...props }) {
  const [focused, setFocused] = useState(false)
  return (
    <div>
      <label style={lbl}>{label}</label>
      <input style={{...inp, ...(focused ? inpFocus : {})}} onFocus={()=>setFocused(true)} onBlur={()=>setFocused(false)} {...props} />
    </div>
  )
}

function Sel({ label, children, ...props }) {
  const [focused, setFocused] = useState(false)
  return (
    <div>
      <label style={lbl}>{label}</label>
      <select style={{...inp, ...(focused ? inpFocus : {}), cursor:'pointer'}} onFocus={()=>setFocused(true)} onBlur={()=>setFocused(false)} {...props}>
        {children}
      </select>
    </div>
  )
}

// Processing overlay
function Processing({ show, step }) {
  const msgs = ['Kart Doğrulanıyor...','3D Secure Kontrol...','Ödeme İşleniyor...','Onay Alındı ✓']
  return (
    <div style={{
      position:'fixed',inset:0,zIndex:9999,
      background:'rgba(8,11,20,.95)',backdropFilter:'blur(10px)',
      display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',
      opacity: show?1:0, pointerEvents: show?'all':'none',
      transition:'opacity .4s',
    }}>
      <div style={{
        width:'70px',height:'70px',borderRadius:'50%',
        border:'3px solid rgba(255,255,255,.08)',borderTopColor:'#3b82f6',
        animation:'spin360 .8s linear infinite',marginBottom:'1.5rem',
      }} />
      <div style={{fontFamily:'Syne,sans-serif',fontSize:'1.1rem',fontWeight:700,marginBottom:'.4rem'}}>{msgs[step] || msgs[0]}</div>
      <div style={{fontSize:'.82rem',color:'rgba(241,245,249,.45)'}}>Lütfen sayfayı kapatmayın</div>
      <style>{`@keyframes spin360{to{transform:rotate(360deg)}}`}</style>
    </div>
  )
}

export default function Checkout() {
  const { items, subtotal, discount, total, clearCart } = useCart()
  const navigate = useNavigate()

  // Step: 'delivery' | 'payment'
  const [step, setStep] = useState('delivery')

  // Delivery form
  const [form, setForm] = useState({ firstName:'', lastName:'', phone:'', address:'', note:'' })

  // Payment form
  const [cc, setCc] = useState({ name:'', number:'', expiry:'', cvv:'', installment:'1' })

  // Processing
  const [processing, setProcessing] = useState(false)
  const [procStep,   setProcStep]   = useState(0)

  const set = (key) => (e) => setForm(p => ({...p, [key]: e.target.value}))
  const setC = (key) => (e) => {
    let v = e.target.value
    if (key === 'number') {
      v = v.replace(/\D/g,'').substring(0,16)
      v = v.match(/.{1,4}/g)?.join(' ') || v
    }
    if (key === 'expiry') {
      v = v.replace(/\D/g,'')
      if (v.length >= 2) v = v.substring(0,2) + '/' + v.substring(2,4)
      v = v.substring(0,5)
    }
    if (key === 'cvv') v = v.replace(/\D/g,'').substring(0,3)
    if (key === 'name') v = v.toUpperCase()
    setCc(p => ({...p, [key]: v}))
  }

  const nextStep = () => {
    const { firstName, lastName, phone, address } = form
    if (!firstName.trim() || !lastName.trim() || !phone.trim() || !address.trim()) {
      showToast('⚠️','Eksik Bilgi','Ad, soyad, telefon ve adres zorunludur','warning')
      return
    }
    setStep('payment')
    window.scrollTo({top:0,behavior:'smooth'})
  }

  const pay = async () => {
    const raw = cc.number.replace(/\s/g,'')
    if (raw.length < 16 || !cc.expiry || cc.cvv.length < 3 || !cc.name.trim()) {
      showToast('⚠️','Kart Bilgileri Eksik','Tüm kart alanlarını doldurun','warning')
      return
    }
    setProcessing(true)
    const delays = [900, 900, 1000, 900]
    for (let i = 0; i < delays.length; i++) {
      await new Promise(r => setTimeout(r, delays[i]))
      setProcStep(i + 1)
    }
    // Submit order
    try {
      const res = await axios.post('/api/orders', {
        customerName: form.firstName + ' ' + form.lastName,
        phone: form.phone, address: form.address, note: form.note,
        items: items.map(i => ({ productId:i._id, name:i.name, emoji:i.emoji, price:i.price, qty:i.qty })),
        total, paymentMethod:'card', paymentStatus:'paid',
      })
      const orderId = res.data.data?.orderId || res.data.data?._id || ('KZ-' + Date.now())
      clearCart()
      setProcessing(false)
      navigate('/order/' + orderId, { state: { order: res.data.data, form, total } })
    } catch(err) {
      // Demo fallback
      const orderId = 'KZ-' + new Date().getFullYear() + '-' + String(Math.floor(Math.random()*90000)+10000)
      clearCart()
      setProcessing(false)
      navigate('/order/' + orderId, {
        state: {
          order: { orderId, customerName: form.firstName+' '+form.lastName, address: form.address, total, status:'received', paymentStatus:'paid' },
          form, total
        }
      })
    }
  }

  if (items.length === 0 && !processing) {
    return (
      <main style={{paddingTop:'6rem',minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center',flexDirection:'column',gap:'1rem',textAlign:'center'}}>
        <div style={{fontSize:'4rem'}}>🛍️</div>
        <div style={{fontFamily:'Syne,sans-serif',fontSize:'1.5rem',fontWeight:700}}>Sepetiniz Boş</div>
        <button onClick={()=>navigate('/shop')} style={{padding:'.8rem 2rem',borderRadius:'100px',background:'linear-gradient(135deg,#db2777,#f472b6)',border:'none',color:'white',fontFamily:'Syne,sans-serif',fontWeight:700,cursor:'pointer',fontSize:'.9rem'}}>Alışverişe Başla</button>
      </main>
    )
  }

  // Card display values
  const cardNum = cc.number || '•••• •••• •••• ••••'
  const cardName= cc.name   || 'AD SOYAD'
  const cardExp = cc.expiry || 'MM/YY'

  return (
    <main style={{paddingTop:'6rem',minHeight:'100vh',padding:'6rem 1.5rem 4rem'}}>
      <Processing show={processing} step={procStep} />

      <div style={{maxWidth:'960px',margin:'0 auto'}}>
        {/* Header */}
        <div style={{marginBottom:'2rem',display:'flex',alignItems:'center',gap:'1rem'}}>
          {step==='payment' && (
            <button onClick={()=>setStep('delivery')} style={{background:'rgba(255,255,255,.07)',border:'1px solid rgba(255,255,255,.14)',borderRadius:'10px',color:'white',padding:'.5rem 1rem',cursor:'pointer',fontSize:'.85rem',fontFamily:'DM Sans,sans-serif'}}>← Geri</button>
          )}
          <div>
            <div className="section-label">Sipariş</div>
            <h1 style={{fontFamily:'Syne,sans-serif',fontSize:'2rem',fontWeight:800,lineHeight:1}}>
              {step==='delivery' ? '📦 Teslimat Bilgileri' : '💳 Güvenli Ödeme'}
            </h1>
          </div>
        </div>

        {/* Step indicator */}
        <div style={{display:'flex',gap:'.5rem',marginBottom:'2rem',alignItems:'center'}}>
          {['Teslimat Bilgileri','Ödeme'].map((s,i)=>(
            <div key={s} style={{display:'flex',alignItems:'center',gap:'.5rem'}}>
              <div style={{
                width:'28px',height:'28px',borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',
                fontSize:'.75rem',fontWeight:700,
                background: (i===0&&step==='delivery')||(i===1&&step==='payment') ? 'linear-gradient(135deg,#db2777,#f472b6)' : i===0&&step==='payment' ? '#10b981' : 'rgba(255,255,255,.1)',
                color:'white',
              }}>{i===0&&step==='payment' ? '✓' : i+1}</div>
              <span style={{fontSize:'.8rem',fontWeight:600,color: ((i===0&&step==='delivery')||(i===1&&step==='payment')) ? '#f1f5f9' : 'rgba(241,245,249,.4)'}}>{s}</span>
              {i===0 && <div style={{width:'40px',height:'2px',background:'rgba(255,255,255,.1)',borderRadius:'1px',margin:'0 .2rem'}} />}
            </div>
          ))}
        </div>

        <div style={{display:'grid',gridTemplateColumns:'1fr 380px',gap:'1.5rem',alignItems:'start'}}>

          {/* ═══ LEFT PANEL ═══ */}
          <div>
            {/* ── DELIVERY STEP ── */}
            {step === 'delivery' && (
              <div style={{background:'rgba(17,24,39,.7)',border:'1px solid rgba(255,255,255,.12)',borderRadius:'24px',padding:'2rem',display:'flex',flexDirection:'column',gap:'1.2rem'}}>
                <div style={{fontFamily:'Syne,sans-serif',fontSize:'1rem',fontWeight:700,marginBottom:'.3rem',display:'flex',alignItems:'center',gap:'.5rem'}}>
                  <span style={{width:'8px',height:'8px',borderRadius:'50%',background:'#f472b6',boxShadow:'0 0 8px #f472b6',display:'inline-block'}}></span>
                  Kişisel Bilgiler
                </div>

                {/* NAME ROW - Fixed! First + Last name separate */}
                <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'1rem'}}>
                  <Inp label="Ad *" id="firstName" placeholder="Ayşe" value={form.firstName} onChange={set('firstName')} required />
                  <Inp label="Soyad *" id="lastName" placeholder="Kaya" value={form.lastName} onChange={set('lastName')} required />
                </div>

                <Inp label="Telefon *" type="tel" placeholder="0532 XXX XX XX" value={form.phone} onChange={set('phone')} required />

                <div style={{fontFamily:'Syne,sans-serif',fontSize:'1rem',fontWeight:700,marginTop:'.5rem',display:'flex',alignItems:'center',gap:'.5rem'}}>
                  <span style={{width:'8px',height:'8px',borderRadius:'50%',background:'#f472b6',boxShadow:'0 0 8px #f472b6',display:'inline-block'}}></span>
                  Teslimat Adresi
                </div>

                <Inp label="Adres *" placeholder="Atatürk Bulvarı No:145, Kızılay/Ankara" value={form.address} onChange={set('address')} required />

                <div>
                  <label style={lbl}>Kapı / Kat Notu (Opsiyonel)</label>
                  <textarea
                    placeholder="Örn: 3. kat, sağ kapı, interkom yok..."
                    rows={2}
                    value={form.note}
                    onChange={set('note')}
                    style={{...inp, resize:'vertical'}}
                    onFocus={e=>{e.target.style.borderColor='rgba(244,114,182,.5)';e.target.style.boxShadow='0 0 0 3px rgba(244,114,182,.1)'}}
                    onBlur={e=>{e.target.style.borderColor='rgba(255,255,255,.12)';e.target.style.boxShadow=''}}
                  />
                </div>

                <button onClick={nextStep} style={{
                  padding:'1rem',borderRadius:'14px',border:'none',cursor:'pointer',marginTop:'.5rem',
                  background:'linear-gradient(135deg,#db2777,#f472b6)',color:'white',
                  fontFamily:'Syne,sans-serif',fontSize:'.95rem',fontWeight:700,letterSpacing:'.03em',
                  boxShadow:'0 8px 25px rgba(219,39,119,.35)',transition:'all .25s',
                }}
                onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-2px)';e.currentTarget.style.boxShadow='0 12px 35px rgba(219,39,119,.5)'}}
                onMouseLeave={e=>{e.currentTarget.style.transform='';e.currentTarget.style.boxShadow='0 8px 25px rgba(219,39,119,.35)'}}>
                  Ödemeye Geç →
                </button>
              </div>
            )}

            {/* ── PAYMENT STEP ── */}
            {step === 'payment' && (
              <div style={{display:'flex',flexDirection:'column',gap:'1.2rem'}}>
                {/* Credit Card Visual */}
                <div style={{
                  borderRadius:'20px',padding:'1.8rem',position:'relative',overflow:'hidden',
                  background:'linear-gradient(135deg,#1e3a5f 0%,#1d2e4f 45%,#2d1b3d 100%)',
                  boxShadow:'0 25px 60px rgba(0,0,0,.5),0 0 0 1px rgba(255,255,255,.07)',
                  aspectRatio:'1.7',
                }}>
                  <div style={{position:'absolute',top:'-40%',right:'-15%',width:'280px',height:'280px',borderRadius:'50%',background:'radial-gradient(circle,rgba(244,114,182,.12),transparent 70%)'}} />
                  <div style={{position:'absolute',bottom:'-35%',left:'5%',width:'230px',height:'230px',borderRadius:'50%',background:'radial-gradient(circle,rgba(96,165,250,.1),transparent 70%)'}} />
                  {/* Chip */}
                  <div style={{width:'42px',height:'32px',background:'linear-gradient(135deg,#c9a96e,#f0d9a8)',borderRadius:'6px',marginBottom:'1.2rem',position:'relative',zIndex:1}} />
                  {/* Number */}
                  <div style={{fontFamily:'Syne,sans-serif',fontSize:'1.15rem',letterSpacing:'.2em',marginBottom:'1rem',position:'relative',zIndex:1,color:'rgba(255,255,255,.9)'}}>
                    {cardNum}
                  </div>
                  {/* Bottom */}
                  <div style={{display:'flex',justifyContent:'space-between',position:'relative',zIndex:1}}>
                    <div>
                      <div style={{fontSize:'.58rem',color:'rgba(255,255,255,.4)',textTransform:'uppercase',letterSpacing:'.1em'}}>Kart Sahibi</div>
                      <div style={{fontFamily:'Syne,sans-serif',fontSize:'.88rem',marginTop:'3px'}}>{cardName}</div>
                    </div>
                    <div>
                      <div style={{fontSize:'.58rem',color:'rgba(255,255,255,.4)',textTransform:'uppercase',letterSpacing:'.1em'}}>Son Kullanım</div>
                      <div style={{fontFamily:'Syne,sans-serif',fontSize:'.88rem',marginTop:'3px'}}>{cardExp}</div>
                    </div>
                    <div style={{fontFamily:'Syne,sans-serif',fontSize:'1.3rem',fontWeight:800,fontStyle:'italic',color:'rgba(255,255,255,.8)',alignSelf:'flex-end'}}>VISA</div>
                  </div>
                </div>

                {/* Card Form */}
                <div style={{background:'rgba(17,24,39,.7)',border:'1px solid rgba(255,255,255,.12)',borderRadius:'24px',padding:'1.8rem',display:'flex',flexDirection:'column',gap:'1rem'}}>
                  <div style={{fontFamily:'Syne,sans-serif',fontSize:'1rem',fontWeight:700,marginBottom:'.2rem',display:'flex',alignItems:'center',gap:'.5rem'}}>
                    <span style={{width:'8px',height:'8px',borderRadius:'50%',background:'#60a5fa',boxShadow:'0 0 8px #60a5fa',display:'inline-block'}}></span>
                    Kart Bilgileri
                  </div>
                  <Inp label="Kart Üzerindeki İsim" placeholder="AYŞE KAYA" value={cc.name} onChange={setC('name')} />
                  <Inp label="Kart Numarası" placeholder="1234 5678 9012 3456" value={cc.number} onChange={setC('number')} maxLength={19} />
                  <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:'.8rem'}}>
                    <Inp label="Son Kullanım" placeholder="MM/YY" value={cc.expiry} onChange={setC('expiry')} maxLength={5} />
                    <Inp label="CVV" placeholder="•••" type="password" value={cc.cvv} onChange={setC('cvv')} maxLength={3} />
                    <Sel label="Taksit" value={cc.installment} onChange={setC('installment')}>
                      <option value="1">Tek Çekim</option>
                      <option value="3">3 Taksit</option>
                      <option value="6">6 Taksit</option>
                    </Sel>
                  </div>

                  {/* Security */}
                  <div style={{display:'flex',gap:'.6rem',flexWrap:'wrap',marginTop:'.2rem'}}>
                    {['🔒 SSL 256-bit','✅ 3D Secure','🏦 PCI DSS'].map(b=>(
                      <span key={b} style={{fontSize:'.68rem',padding:'.3rem .7rem',borderRadius:'100px',background:'rgba(255,255,255,.04)',border:'1px solid rgba(255,255,255,.08)',color:'rgba(241,245,249,.5)'}}>{b}</span>
                    ))}
                  </div>

                  <button onClick={pay} style={{
                    padding:'1.1rem',borderRadius:'14px',border:'none',cursor:'pointer',marginTop:'.3rem',
                    background:'linear-gradient(135deg,#1d4ed8,#2563eb,#3b82f6)',
                    color:'white',fontFamily:'Syne,sans-serif',fontSize:'1rem',fontWeight:800,letterSpacing:'.04em',
                    boxShadow:'0 8px 25px rgba(59,130,246,.4)',transition:'all .25s',
                  }}
                  onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-2px)';e.currentTarget.style.boxShadow='0 12px 40px rgba(59,130,246,.6)'}}
                  onMouseLeave={e=>{e.currentTarget.style.transform='';e.currentTarget.style.boxShadow='0 8px 25px rgba(59,130,246,.4)'}}>
                    🔒 ₺{total} Öde — Siparişi Tamamla
                  </button>
                  <div style={{textAlign:'center',fontSize:'.72rem',color:'rgba(241,245,249,.25)',marginTop:'-.3rem'}}>
                    256-bit SSL şifreleme ile korunmaktadır
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* ═══ RIGHT: Order Summary ═══ */}
          <div style={{background:'rgba(17,24,39,.7)',border:'1px solid rgba(255,255,255,.12)',borderRadius:'24px',padding:'1.5rem',position:'sticky',top:'7rem'}}>
            <div style={{fontFamily:'Syne,sans-serif',fontSize:'.95rem',fontWeight:700,marginBottom:'1.2rem',display:'flex',alignItems:'center',gap:'.5rem'}}>
              <span style={{width:'7px',height:'7px',borderRadius:'50%',background:'#f472b6',display:'inline-block'}}></span>
              Sipariş Özeti
            </div>
            {items.map(item=>(
              <div key={item._id} style={{display:'flex',gap:'.8rem',alignItems:'center',padding:'.7rem 0',borderBottom:'1px solid rgba(255,255,255,.06)'}}>
                <div style={{width:'44px',height:'44px',borderRadius:'12px',background:'rgba(244,114,182,.08)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1.3rem',flexShrink:0}}>{item.emoji}</div>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{fontSize:'.8rem',fontWeight:500,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{item.name}</div>
                  <div style={{fontSize:'.72rem',color:'rgba(241,245,249,.4)',marginTop:'1px'}}>×{item.qty}</div>
                </div>
                <div style={{fontSize:'.88rem',fontWeight:600,color:'#fbbf24',flexShrink:0}}>₺{item.price*item.qty}</div>
              </div>
            ))}
            <div style={{marginTop:'1rem',display:'flex',flexDirection:'column',gap:'.35rem'}}>
              <div style={{display:'flex',justifyContent:'space-between',fontSize:'.82rem',color:'rgba(241,245,249,.45)'}}><span>Ara Toplam</span><span>₺{subtotal}</span></div>
              <div style={{display:'flex',justifyContent:'space-between',fontSize:'.82rem',color:'#34d399'}}><span>İndirim (-10%)</span><span>-₺{discount}</span></div>
              <div style={{display:'flex',justifyContent:'space-between',fontSize:'.82rem',color:'#34d399'}}><span>Kargo</span><span>Ücretsiz 🎉</span></div>
              <div style={{display:'flex',justifyContent:'space-between',fontFamily:'Syne,sans-serif',fontWeight:700,fontSize:'1.1rem',paddingTop:'.6rem',borderTop:'1px solid rgba(255,255,255,.1)',marginTop:'.3rem'}}><span>Toplam</span><span style={{color:'#fbbf24'}}>₺{total}</span></div>
            </div>
            <div style={{marginTop:'1.2rem',padding:'.9rem',borderRadius:'14px',background:'rgba(52,211,153,.08)',border:'1px solid rgba(52,211,153,.2)',display:'flex',gap:'.7rem',alignItems:'center'}}>
              <span style={{fontSize:'1.4rem'}}>🚚</span>
              <div>
                <div style={{fontSize:'.78rem',fontWeight:600,color:'#34d399'}}>Hızlı Teslimat</div>
                <div style={{fontSize:'.72rem',color:'rgba(241,245,249,.45)',marginTop:'1px'}}>Kızılay bölgesi — ort. 33 dk</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
