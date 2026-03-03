import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { products, categories } from '../data/products'

function useCountdown(init = 8*3600+47*60) {
  const [s, setS] = useState(init)
  useEffect(() => { const t=setInterval(()=>setS(p=>p>0?p-1:86400),1000); return()=>clearInterval(t) },[])
  return [String(Math.floor(s/3600)).padStart(2,'0'), String(Math.floor((s%3600)/60)).padStart(2,'0'), String(s%60).padStart(2,'0')]
}

export default function Home() {
  const [h,m,s] = useCountdown()
  const [activeCat, setActiveCat] = useState(null)

  useEffect(() => {
    const obs = new IntersectionObserver(entries => entries.forEach(e => { if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target)} }), {threshold:.1})
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [activeCat])

  const filtered = activeCat ? products.filter(p => p.category === activeCat) : products

  const C = { // common styles
    card: { background:'rgba(17,24,39,.6)', border:'1px solid rgba(255,255,255,.1)', borderRadius:'24px' },
  }

  return (
    <main>
      {/* ── HERO ── */}
      <section style={{minHeight:'100vh',position:'relative',display:'flex',alignItems:'center',padding:'7rem 3rem 4rem',overflow:'hidden'}}>
        <div style={{position:'absolute',inset:0,background:'radial-gradient(ellipse 80% 60% at 70% 50%,rgba(244,114,182,.14) 0%,transparent 60%),radial-gradient(ellipse 50% 50% at 20% 80%,rgba(251,191,36,.08) 0%,transparent 50%),linear-gradient(135deg,#080b14,#0a0617)'}} />
        {/* floating dots */}
        {[...Array(18)].map((_,i)=>(
          <div key={i} className="float-anim" style={{position:'absolute',borderRadius:'50%',width:Math.random()*3+1+'px',height:Math.random()*3+1+'px',background:'#f472b6',opacity:Math.random()*.25+.05,left:Math.random()*100+'%',top:Math.random()*100+'%',animationDelay:Math.random()*4+'s',animationDuration:(Math.random()*3+3)+'s'}}/>
        ))}
        <div style={{position:'relative',zIndex:2,maxWidth:'640px'}}>
          <div style={{display:'inline-flex',alignItems:'center',gap:'.5rem',padding:'.4rem 1rem',borderRadius:'100px',background:'rgba(244,114,182,.1)',border:'1px solid rgba(244,114,182,.25)',fontSize:'.72rem',letterSpacing:'.12em',textTransform:'uppercase',color:'#f472b6',marginBottom:'2rem'}}>
            <span style={{width:'6px',height:'6px',borderRadius:'50%',background:'#f472b6',animation:'pulse 2s infinite'}}></span>
            📍 Kızılay · Hızlı Teslimat
          </div>
          <h1 style={{fontFamily:'Syne,sans-serif',fontSize:'clamp(3rem,7vw,5.5rem)',fontWeight:800,lineHeight:1.05,marginBottom:'1.5rem'}}>
            Premium <em style={{fontStyle:'italic',color:'#f472b6'}}>Güzellik</em><br/>& Kişisel Bakım
          </h1>
          <p style={{fontSize:'1rem',lineHeight:1.7,color:'rgba(241,245,249,.55)',maxWidth:'440px',marginBottom:'2.5rem'}}>
            Kızılay'ın kalbinde, kapınıza 33 dakikada teslimat. 500+ ürün çeşidiyle her ihtiyacınız burada.
          </p>
          <div style={{display:'flex',gap:'1rem',marginBottom:'3rem'}}>
            <Link to="/shop" style={{padding:'.9rem 2.2rem',borderRadius:'100px',background:'linear-gradient(135deg,#db2777,#f472b6)',color:'white',fontFamily:'Syne,sans-serif',fontWeight:700,fontSize:'.9rem',textDecoration:'none',boxShadow:'0 8px 25px rgba(219,39,119,.35)',transition:'all .25s'}}
              onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-3px)';e.currentTarget.style.boxShadow='0 14px 35px rgba(219,39,119,.5)'}}
              onMouseLeave={e=>{e.currentTarget.style.transform='';e.currentTarget.style.boxShadow='0 8px 25px rgba(219,39,119,.35)'}}>
              Alışverişe Başla →
            </Link>
            <Link to="/contact" style={{padding:'.9rem 2.2rem',borderRadius:'100px',background:'transparent',border:'1px solid rgba(255,255,255,.2)',color:'rgba(241,245,249,.8)',fontFamily:'DM Sans,sans-serif',fontWeight:500,fontSize:'.9rem',textDecoration:'none',transition:'all .25s'}}
              onMouseEnter={e=>e.currentTarget.style.borderColor='rgba(244,114,182,.5)'}
              onMouseLeave={e=>e.currentTarget.style.borderColor='rgba(255,255,255,.2)'}>
              İletişim
            </Link>
          </div>
          <div style={{display:'flex',gap:'2.5rem'}}>
            {[['3.97⭐','Müşteri Puanı'],['500+','Ürün Çeşidi'],['33dk','Ort. Teslimat']].map(([n,l])=>(
              <div key={l}>
                <div style={{fontFamily:'Syne,sans-serif',fontSize:'2rem',fontWeight:700,color:'#fbbf24'}}>{n}</div>
                <div style={{fontSize:'.7rem',textTransform:'uppercase',letterSpacing:'.1em',color:'rgba(241,245,249,.35)',marginTop:'.2rem'}}>{l}</div>
              </div>
            ))}
          </div>
        </div>
        {/* Orbit */}
        <div style={{position:'absolute',right:'8%',top:'50%',transform:'translateY(-50%)',width:'420px',height:'420px'}} className="hidden lg:block">
          <div className="spin-slow" style={{position:'relative',width:'100%',height:'100%'}}>
            <div style={{position:'absolute',inset:0,borderRadius:'50%',border:'1px dashed rgba(244,114,182,.12)'}} />
            {['💄','🧴','🧼','💅'].map((e,i)=>{
              const a=(i/4)*Math.PI*2, x=Math.cos(a)*175+175, y=Math.sin(a)*175+175
              return <div key={i} className="counter-spin" style={{position:'absolute',width:'64px',height:'64px',left:x,top:y,transform:'translate(-50%,-50%)',background:'rgba(255,255,255,.07)',border:'1px solid rgba(255,255,255,.1)',borderRadius:'18px',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1.6rem',backdropFilter:'blur(10px)'}}>{e}</div>
            })}
            <div className="float-anim counter-spin" style={{position:'absolute',top:'50%',left:'50%',transform:'translate(-50%,-50%)',width:'140px',height:'140px',borderRadius:'35px',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'4rem',background:'linear-gradient(135deg,rgba(244,114,182,.14),rgba(251,191,36,.08))',border:'1px solid rgba(244,114,182,.25)',backdropFilter:'blur(20px)',boxShadow:'0 20px 60px rgba(219,39,119,.12)'}}>🌸</div>
          </div>
          <div className="float-anim" style={{position:'absolute',bottom:'-10px',right:'-10px',padding:'.9rem 1.3rem',background:'rgba(8,11,20,.9)',border:'1px solid rgba(251,191,36,.3)',borderRadius:'16px',backdropFilter:'blur(20px)',animationDelay:'1s'}}>
            <div style={{fontSize:'.65rem',color:'rgba(241,245,249,.4)',textTransform:'uppercase',letterSpacing:'.1em'}}>Ort. Teslimat</div>
            <div style={{fontFamily:'Syne,sans-serif',fontSize:'2rem',fontWeight:700,color:'#fbbf24'}}>33 dk</div>
          </div>
        </div>
        <style>{`@keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.5;transform:scale(.8)}}`}</style>
      </section>

      {/* ── FLASH BANNER ── */}
      <div style={{background:'linear-gradient(135deg,#db2777,#9d174d,#c9a96e)',padding:'1.4rem 3rem',display:'flex',alignItems:'center',justifyContent:'space-between',flexWrap:'wrap',gap:'1rem',overflow:'hidden',position:'relative'}}>
        <div style={{position:'absolute',inset:0,backgroundImage:'repeating-linear-gradient(45deg,transparent,transparent 20px,rgba(255,255,255,.03) 20px,rgba(255,255,255,.03) 40px)'}} />
        <div style={{position:'relative'}}>
          <div style={{fontFamily:'Syne,sans-serif',fontSize:'1.5rem',fontWeight:800}}>⚡ Günün Fırsatı — %30 İndirim</div>
          <div style={{fontSize:'.85rem',opacity:.8}}>Seçili cilt bakım ürünlerinde bugün sona eriyor!</div>
        </div>
        <div style={{display:'flex',gap:'.8rem',position:'relative'}}>
          {[[h,'Saat'],[m,'Dakika'],[s,'Saniye']].map(([v,l])=>(
            <div key={l} style={{textAlign:'center',padding:'.6rem 1rem',background:'rgba(0,0,0,.2)',borderRadius:'12px',minWidth:'60px'}}>
              <div style={{fontFamily:'Syne,sans-serif',fontSize:'1.5rem',fontWeight:700}}>{v}</div>
              <div style={{fontSize:'.6rem',opacity:.7,textTransform:'uppercase'}}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── CATEGORIES ── */}
      <section style={{padding:'5rem 3rem'}}>
        <div className="reveal"><span className="section-label">Kategoriler</span></div>
        <h2 className="reveal" style={{fontFamily:'Syne,sans-serif',fontSize:'2.8rem',fontWeight:800,marginBottom:'2.5rem'}}>Ne Arıyorsunuz?</h2>
        <div className="reveal" style={{display:'grid',gridTemplateColumns:'repeat(5,1fr)',gap:'1.2rem'}}>
          {categories.map(cat=>(
            <button key={cat.id} onClick={()=>setActiveCat(activeCat===cat.id?null:cat.id)} style={{
              padding:'1.8rem 1.2rem',borderRadius:'22px',textAlign:'center',cursor:'pointer',border:'none',
              background: activeCat===cat.id ? 'rgba(244,114,182,.12)' : 'rgba(17,24,39,.6)',
              outline: activeCat===cat.id ? '1px solid rgba(244,114,182,.4)' : '1px solid rgba(255,255,255,.08)',
              color:'white',transition:'all .35s',
            }}
            onMouseEnter={e=>{if(activeCat!==cat.id){e.currentTarget.style.transform='translateY(-6px)';e.currentTarget.style.outline='1px solid rgba(244,114,182,.2)'}}}
            onMouseLeave={e=>{if(activeCat!==cat.id){e.currentTarget.style.transform='';e.currentTarget.style.outline='1px solid rgba(255,255,255,.08)'}}}>
              <div style={{fontSize:'2.8rem',marginBottom:'.8rem'}}>{cat.emoji}</div>
              <div style={{fontFamily:'Syne,sans-serif',fontWeight:700,fontSize:'.88rem',marginBottom:'.2rem'}}>{cat.label}</div>
              <div style={{fontSize:'.72rem',color:'rgba(241,245,249,.35)'}}>{cat.count} ürün</div>
            </button>
          ))}
        </div>
      </section>

      {/* ── PRODUCTS ── */}
      <section style={{padding:'0 3rem 5rem'}}>
        <div className="reveal" style={{display:'flex',alignItems:'flex-end',justifyContent:'space-between',marginBottom:'2.5rem'}}>
          <div>
            <span className="section-label">En Çok Satanlar</span>
            <h2 style={{fontFamily:'Syne,sans-serif',fontSize:'2.5rem',fontWeight:800}}>Öne Çıkan Ürünler</h2>
          </div>
          <Link to="/shop" style={{padding:'.6rem 1.4rem',borderRadius:'100px',background:'transparent',border:'1px solid rgba(255,255,255,.18)',color:'rgba(241,245,249,.65)',fontSize:'.82rem',fontWeight:600,textDecoration:'none',transition:'all .25s'}}
            onMouseEnter={e=>{e.currentTarget.style.borderColor='rgba(244,114,182,.4)';e.currentTarget.style.color='#f472b6'}}
            onMouseLeave={e=>{e.currentTarget.style.borderColor='rgba(255,255,255,.18)';e.currentTarget.style.color='rgba(241,245,249,.65)'}}>
            Tümünü Gör →
          </Link>
        </div>
        <div className="reveal" style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:'1.2rem'}}>
          {filtered.slice(0,8).map(p => <ProductCard key={p._id} product={p} />)}
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section style={{padding:'0 3rem 5rem'}}>
        <div className="reveal" style={{background:'linear-gradient(135deg,rgba(244,114,182,.05),rgba(251,191,36,.03))',border:'1px solid rgba(255,255,255,.07)',borderRadius:'28px',padding:'4rem'}}>
          <span className="section-label">Nasıl Çalışır?</span>
          <h2 style={{fontFamily:'Syne,sans-serif',fontSize:'2.5rem',fontWeight:800,marginBottom:'1rem'}}>5 Adımda Kapınıza</h2>
          <p style={{fontSize:'.9rem',color:'rgba(241,245,249,.45)',maxWidth:'440px',lineHeight:1.7,marginBottom:'3rem'}}>
            Hızlı ve güvenli alışveriş deneyimi. Kızılay bölgesine ortalama 33 dakika!
          </p>
          <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:'1.5rem',position:'relative'}}>
            <div style={{position:'absolute',top:'36px',left:'60px',right:'60px',height:'1px',background:'linear-gradient(90deg,transparent,rgba(244,114,182,.2),rgba(251,191,36,.2),transparent)'}} />
            {[['🛍️','Ürün Seçin','500+ ürün arasından seçim yapın'],['🛒','Sepete Ekle','Beğendiklerinizi ekleyin'],['📍','Adres Girin','Teslimat adresinizi belirtin'],['✅','Öde & Takip Et','Güvenli ödeme, canlı takip']].map(([icon,title,desc])=>(
              <div key={title} style={{textAlign:'center',padding:'1.2rem .8rem'}}>
                <div style={{width:'72px',height:'72px',borderRadius:'22px',background:'linear-gradient(135deg,#db2777,#f472b6)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1.6rem',margin:'0 auto 1.2rem',boxShadow:'0 10px 25px rgba(219,39,119,.25)',position:'relative',zIndex:1}}>{icon}</div>
                <div style={{fontFamily:'Syne,sans-serif',fontWeight:700,marginBottom:'.4rem'}}>{title}</div>
                <div style={{fontSize:'.78rem',color:'rgba(241,245,249,.45)',lineHeight:1.5}}>{desc}</div>
              </div>
            ))}
          </div>
          <div style={{display:'flex',gap:'.8rem',flexWrap:'wrap',marginTop:'2rem'}}>
            <span style={{fontSize:'.72rem',color:'rgba(241,245,249,.35)',textTransform:'uppercase',letterSpacing:'.1em',alignSelf:'center'}}>Ödeme:</span>
            {['💵 Nakit','💳 Kredi Kartı','📱 Online','🏦 Havale'].map(p=>(
              <span key={p} style={{fontSize:'.8rem',padding:'.35rem .9rem',borderRadius:'100px',background:'rgba(255,255,255,.05)',border:'1px solid rgba(255,255,255,.1)'}}>{p}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ── REVIEWS ── */}
      <section style={{padding:'0 3rem 5rem'}}>
        <div className="reveal"><span className="section-label">Yorumlar</span></div>
        <h2 className="reveal" style={{fontFamily:'Syne,sans-serif',fontSize:'2.5rem',fontWeight:800,marginBottom:'2.5rem'}}>Müşterilerimiz Ne Diyor?</h2>
        <div className="reveal" style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:'1.2rem'}}>
          {[
            {name:'Ayşe K.',emoji:'🌸',stars:5,text:'Kızılay\'a 30 dakika içinde teslimat inanılmaz! Ürünler kaliteli ve fiyatlar uygun. Kesinlikle tavsiye ederim.',date:'2 gün önce'},
            {name:'Mert A.',emoji:'💄',stars:5,text:'Öğrenci olarak hızlı ve uygun fiyatlı alışveriş yapmak istiyorum. Bu mağaza tam ihtiyacım olan şey!',date:'5 gün önce'},
            {name:'Elif B.',emoji:'🧴',stars:4,text:'Ürün çeşitliliği çok iyi. WhatsApp üzerinden de sipariş alıyorlar, çok pratik bir sistem.',date:'1 hafta önce'},
          ].map(r=>(
            <div key={r.name} style={{padding:'1.5rem',borderRadius:'22px',background:'rgba(17,24,39,.6)',border:'1px solid rgba(255,255,255,.08)',transition:'all .3s'}}
              onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-4px)';e.currentTarget.style.borderColor='rgba(244,114,182,.2)'}}
              onMouseLeave={e=>{e.currentTarget.style.transform='';e.currentTarget.style.borderColor='rgba(255,255,255,.08)'}}>
              <div style={{color:'#fbbf24',marginBottom:'.8rem',letterSpacing:'.1em'}}>{'★'.repeat(r.stars)}</div>
              <p style={{fontSize:'.88rem',lineHeight:1.7,color:'rgba(241,245,249,.65)',marginBottom:'1.2rem'}}>"{r.text}"</p>
              <div style={{display:'flex',alignItems:'center',gap:'.8rem'}}>
                <div style={{width:'36px',height:'36px',borderRadius:'50%',background:'linear-gradient(135deg,#db2777,#c9a96e)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'.9rem'}}>{r.emoji}</div>
                <div>
                  <div style={{fontSize:'.85rem',fontWeight:600}}>{r.name}</div>
                  <div style={{fontSize:'.7rem',color:'rgba(241,245,249,.3)'}}>{r.date}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{borderTop:'1px solid rgba(255,255,255,.06)',padding:'4rem 3rem 2rem',background:'rgba(0,0,0,.25)'}}>
        <div style={{display:'grid',gridTemplateColumns:'2fr 1fr 1fr 1fr',gap:'3rem',marginBottom:'3rem'}}>
          <div>
            <div style={{fontFamily:'Syne,sans-serif',fontSize:'1.3rem',fontWeight:800,fontStyle:'italic',color:'#f472b6',marginBottom:'.8rem'}}>Kızılay Beauty</div>
            <p style={{fontSize:'.85rem',color:'rgba(241,245,249,.35)',lineHeight:1.7}}>Kızılay'da premium kişisel bakım ve kozmetik ürünleri. Hızlı teslimat, kaliteli ürünler.</p>
            <div style={{display:'flex',gap:'.6rem',marginTop:'1.2rem'}}>
              {['📸','💬','🐦','🎵'].map(e=>(
                <a key={e} href="#" style={{width:'36px',height:'36px',borderRadius:'10px',background:'rgba(255,255,255,.07)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'.9rem',textDecoration:'none',transition:'all .25s'}}
                  onMouseEnter={el=>el.currentTarget.style.background='#db2777'} onMouseLeave={el=>el.currentTarget.style.background='rgba(255,255,255,.07)'}>{e}</a>
              ))}
            </div>
          </div>
          {[
            {title:'Kategoriler',items:['Cilt Bakımı','Makyaj','Hijyen','Erkek Bakımı','Bebek Bakımı']},
            {title:'Bilgi',items:['Hakkımızda','İade Politikası','Gizlilik','KVKK']},
            {title:'İletişim',items:['📍 Selçuk Avkıran Sk 1','🕒 09:00–22:00','💬 WhatsApp','📞 Telefon']},
          ].map(col=>(
            <div key={col.title}>
              <div style={{fontSize:'.72rem',fontWeight:700,letterSpacing:'.12em',textTransform:'uppercase',color:'rgba(241,245,249,.3)',marginBottom:'1rem'}}>{col.title}</div>
              <ul style={{listStyle:'none',display:'flex',flexDirection:'column',gap:'.6rem'}}>
                {col.items.map(i=>(
                  <li key={i}><a href="#" style={{fontSize:'.85rem',color:'rgba(241,245,249,.45)',textDecoration:'none',transition:'color .25s'}} onMouseEnter={e=>e.target.style.color='#f472b6'} onMouseLeave={e=>e.target.style.color='rgba(241,245,249,.45)'}>{i}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div style={{borderTop:'1px solid rgba(255,255,255,.06)',paddingTop:'1.5rem',display:'flex',justifyContent:'space-between',fontSize:'.75rem',color:'rgba(241,245,249,.2)'}}>
          <span>© 2025 Kızılay Beauty. Tüm hakları saklıdır.</span>
          <span>❤️ Ankara, Kızılay</span>
        </div>
      </footer>
    </main>
  )
}
