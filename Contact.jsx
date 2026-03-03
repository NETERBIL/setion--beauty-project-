import { useState } from 'react'
import axios from 'axios'

const inp = { width:'100%',background:'rgba(255,255,255,.04)',border:'1px solid rgba(255,255,255,.12)',borderRadius:'12px',padding:'.85rem 1rem',color:'white',fontFamily:'DM Sans,sans-serif',fontSize:'.9rem',outline:'none',transition:'border-color .25s,box-shadow .25s' }

export default function Contact() {
  const [form, setForm] = useState({ firstName:'', lastName:'', phone:'', address:'', note:'' })
  const [sent, setSent] = useState(false)
  const set = k => e => setForm(p=>({...p,[k]:e.target.value}))

  const submit = async e => {
    e.preventDefault()
    try {
      await axios.post('/api/orders', {
        customerName: form.firstName + ' ' + form.lastName,
        phone: form.phone, address: form.address, note: form.note,
        items:[{name:'İletişim Formu',emoji:'💬',price:0,qty:1}], total:0,
      })
    } catch {}
    setSent(true)
  }

  const lbl = { display:'block',fontSize:'.7rem',fontWeight:700,letterSpacing:'.1em',textTransform:'uppercase',color:'rgba(241,245,249,.4)',marginBottom:'.45rem' }

  return (
    <main style={{paddingTop:'7rem',minHeight:'100vh',padding:'7rem 3rem 4rem'}}>
      <div style={{marginBottom:'3rem'}}>
        <span className="section-label">İletişim</span>
        <h1 style={{fontFamily:'Syne,sans-serif',fontSize:'3rem',fontWeight:800}}>Bize Ulaşın</h1>
      </div>

      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'4rem',maxWidth:'900px'}}>
        {/* Left info */}
        <div>
          <p style={{fontSize:'.9rem',lineHeight:1.8,color:'rgba(241,245,249,.55)',marginBottom:'2rem'}}>
            Kızılay'da konumlanan mağazamız, premium kişisel bakım ve kozmetik ürünlerini hızlı ve güvenli teslimatla sunmaktadır.
          </p>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'1rem',marginBottom:'2rem'}}>
            {[['📍','Adres','Selçuk Avkıran Sk 1, Kızılay'],['⭐','Puan','3.97 / 5.0 Yıldız'],['🚚','Teslimat','Ort. 33 Dakika'],['🕒','Saatler','09:00 – 22:00']].map(([icon,label,val])=>(
              <div key={label} style={{padding:'1.2rem',borderRadius:'18px',background:'rgba(17,24,39,.6)',border:'1px solid rgba(255,255,255,.08)',transition:'all .25s'}}
                onMouseEnter={e=>{e.currentTarget.style.borderColor='rgba(244,114,182,.2)';e.currentTarget.style.transform='translateY(-2px)'}}
                onMouseLeave={e=>{e.currentTarget.style.borderColor='rgba(255,255,255,.08)';e.currentTarget.style.transform=''}}>
                <div style={{fontSize:'1.4rem',marginBottom:'.4rem'}}>{icon}</div>
                <div style={{fontSize:'.68rem',color:'rgba(241,245,249,.3)',textTransform:'uppercase',letterSpacing:'.1em',marginBottom:'.2rem'}}>{label}</div>
                <div style={{fontSize:'.88rem',fontWeight:600}}>{val}</div>
              </div>
            ))}
          </div>
          <div style={{display:'flex',gap:'.8rem',flexWrap:'wrap'}}>
            <button onClick={()=>window.open('https://wa.me/905000000000','_blank')} style={{display:'flex',alignItems:'center',gap:'.5rem',padding:'.75rem 1.5rem',borderRadius:'100px',background:'#25D366',border:'none',color:'white',fontFamily:'DM Sans,sans-serif',fontWeight:600,fontSize:'.85rem',cursor:'pointer',boxShadow:'0 8px 20px rgba(37,211,102,.3)',transition:'all .25s'}}
              onMouseEnter={e=>e.currentTarget.style.transform='translateY(-2px)'}
              onMouseLeave={e=>e.currentTarget.style.transform=''}>💬 WhatsApp Sipariş</button>
            <button style={{display:'flex',alignItems:'center',gap:'.5rem',padding:'.75rem 1.5rem',borderRadius:'100px',background:'rgba(255,255,255,.07)',border:'1px solid rgba(255,255,255,.15)',color:'white',fontFamily:'DM Sans,sans-serif',fontWeight:600,fontSize:'.85rem',cursor:'pointer',transition:'all .25s'}}
              onMouseEnter={e=>{e.currentTarget.style.borderColor='rgba(244,114,182,.4)';e.currentTarget.style.color='#f472b6'}}
              onMouseLeave={e=>{e.currentTarget.style.borderColor='rgba(255,255,255,.15)';e.currentTarget.style.color='white'}}>📞 Hemen Ara</button>
          </div>
          {/* Map */}
          <div style={{marginTop:'2rem',borderRadius:'20px',overflow:'hidden',height:'260px',border:'1px solid rgba(255,255,255,.08)'}}>
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3060!2d32.854!3d39.920!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zS8SxemSxbGF5!5e0!3m2!1str!2str!4v1700000000!5m2!1str!2str"
              width="100%" height="100%" style={{border:0}} allowFullScreen loading="lazy" />
          </div>
        </div>

        {/* Right form */}
        <div>
          <h3 style={{fontFamily:'Syne,sans-serif',fontSize:'1.6rem',fontWeight:700,marginBottom:'1.5rem'}}>Mesaj Gönder</h3>
          {sent ? (
            <div style={{textAlign:'center',padding:'4rem 0'}}>
              <div style={{fontSize:'4rem',marginBottom:'1rem'}}>✅</div>
              <div style={{fontFamily:'Syne,sans-serif',fontSize:'1.5rem',fontWeight:700,marginBottom:'.5rem'}}>Mesajınız Alındı!</div>
              <p style={{color:'rgba(241,245,249,.45)',fontSize:'.9rem'}}>En kısa sürede sizinle iletişime geçeceğiz.</p>
              <button onClick={()=>setSent(false)} style={{marginTop:'1.5rem',padding:'.7rem 2rem',borderRadius:'100px',background:'linear-gradient(135deg,#db2777,#f472b6)',border:'none',color:'white',cursor:'pointer',fontFamily:'DM Sans,sans-serif',fontWeight:600}}>Yeni Mesaj</button>
            </div>
          ) : (
            <form onSubmit={submit} style={{display:'flex',flexDirection:'column',gap:'1rem'}}>
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'1rem'}}>
                <div>
                  <label style={lbl}>Ad *</label>
                  <input required value={form.firstName} onChange={set('firstName')} placeholder="Ayşe" style={inp}
                    onFocus={e=>{e.target.style.borderColor='rgba(244,114,182,.5)';e.target.style.boxShadow='0 0 0 3px rgba(244,114,182,.1)'}}
                    onBlur={e=>{e.target.style.borderColor='rgba(255,255,255,.12)';e.target.style.boxShadow=''}} />
                </div>
                <div>
                  <label style={lbl}>Soyad *</label>
                  <input required value={form.lastName} onChange={set('lastName')} placeholder="Kaya" style={inp}
                    onFocus={e=>{e.target.style.borderColor='rgba(244,114,182,.5)';e.target.style.boxShadow='0 0 0 3px rgba(244,114,182,.1)'}}
                    onBlur={e=>{e.target.style.borderColor='rgba(255,255,255,.12)';e.target.style.boxShadow=''}} />
                </div>
              </div>
              {[{k:'phone',label:'Telefon *',ph:'0532 XXX XX XX',type:'tel'},{k:'address',label:'Adres',ph:'Kızılay, Ankara',type:'text'}].map(f=>(
                <div key={f.k}>
                  <label style={lbl}>{f.label}</label>
                  <input type={f.type} required={f.label.includes('*')} value={form[f.k]} onChange={set(f.k)} placeholder={f.ph} style={inp}
                    onFocus={e=>{e.target.style.borderColor='rgba(244,114,182,.5)';e.target.style.boxShadow='0 0 0 3px rgba(244,114,182,.1)'}}
                    onBlur={e=>{e.target.style.borderColor='rgba(255,255,255,.12)';e.target.style.boxShadow=''}} />
                </div>
              ))}
              <div>
                <label style={lbl}>Mesajınız</label>
                <textarea rows={4} value={form.note} onChange={set('note')} placeholder="Nasıl yardımcı olabiliriz?"
                  style={{...inp,resize:'vertical'}}
                  onFocus={e=>{e.target.style.borderColor='rgba(244,114,182,.5)';e.target.style.boxShadow='0 0 0 3px rgba(244,114,182,.1)'}}
                  onBlur={e=>{e.target.style.borderColor='rgba(255,255,255,.12)';e.target.style.boxShadow=''}} />
              </div>
              <button type="submit" style={{padding:'1rem',borderRadius:'14px',background:'linear-gradient(135deg,#db2777,#f472b6)',border:'none',color:'white',fontFamily:'Syne,sans-serif',fontWeight:700,fontSize:'.95rem',cursor:'pointer',boxShadow:'0 8px 25px rgba(219,39,119,.3)',transition:'all .25s'}}
                onMouseEnter={e=>e.currentTarget.style.transform='translateY(-2px)'}
                onMouseLeave={e=>e.currentTarget.style.transform=''}>Gönder →</button>
            </form>
          )}
        </div>
      </div>
    </main>
  )
}
