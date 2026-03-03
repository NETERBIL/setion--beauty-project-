import { useState, useEffect, useRef } from 'react'
import { useParams, useLocation, useNavigate } from 'react-router-dom'
import { showToast, playSound, launchConfetti } from '../utils/toast'

const STEPS = [
  { id:0, icon:'📋', label:'Sipariş Alındı',       detail:'Siparişiniz sisteme kaydedildi',       key:'received'           },
  { id:1, icon:'✅', label:'Ödeme Onaylandı',      detail:'Ödemeniz güvenle alındı',              key:'payment_confirmed'  },
  { id:2, icon:'👨‍🍳', label:'Hazırlanıyor',        detail:'Ürünleriniz dikkatle paketleniyor',    key:'preparing'          },
  { id:3, icon:'🛵', label:'Kurye Yola Çıktı',    detail:'Kuryeniz adresinize doğru yola çıktı', key:'on_the_way'         },
  { id:4, icon:'🎉', label:'Teslim Edildi',        detail:'Siparişiniz başarıyla teslim edildi',  key:'delivered'          },
]

const TRUCK_POS = [4, 22, 44, 72, 97]
const PROGRESS  = [10, 30, 55, 80, 100]

export default function OrderTracking() {
  const { orderId }   = useParams()
  const { state }     = useLocation()
  const navigate      = useNavigate()

  const order  = state?.order
  const total  = state?.total  || order?.total || 0
  const address= order?.address || state?.form?.address || '—'
  const custName= order?.customerName || ((state?.form?.firstName||'') + ' ' + (state?.form?.lastName||'')).trim() || '—'

  const [currentStep, setCurrentStep] = useState(0)
  const [timerSecs,   setTimerSecs]   = useState(35 * 60)
  const [adminOpen,   setAdminOpen]   = useState(false)
  const [arrived,     setArrived]     = useState(false)
  const [stepTimes,   setStepTimes]   = useState({})
  const timerRef = useRef(null)

  /* ── Confetti + sound on mount ── */
  useEffect(() => {
    setTimeout(() => { launchConfetti(); playSound(0) }, 600)
    // Auto-advance step 0→1 after 2s
    setTimeout(() => advanceTo(1), 2000)
  }, [])

  /* ── Countdown ── */
  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTimerSecs(s => {
        if (s <= 1) { clearInterval(timerRef.current); return 0 }
        return s - 1
      })
    }, 1000)
    return () => clearInterval(timerRef.current)
  }, [])

  /* ── Auto advance for demo ── */
  useEffect(() => {
    const AUTO = [0, 3000, 8000, 16000]
    AUTO.forEach((delay, i) => {
      setTimeout(() => { if (i <= 3) advanceTo(i) }, delay + 1200)
    })
  }, [])

  function advanceTo(step) {
    setCurrentStep(prev => {
      if (step <= prev) return prev
      const now = new Date()
      const t = now.getHours().toString().padStart(2,'0') + ':' + now.getMinutes().toString().padStart(2,'0')
      setStepTimes(pt => ({ ...pt, [step]: t }))

      const msgs = [
        ['📋','Sipariş Alındı',     'Siparişiniz sisteme kaydedildi'],
        ['✅','Ödeme Onaylandı',    'Ödemeniz başarıyla doğrulandı'],
        ['👨‍🍳','Hazırlanıyor',      'Ürünleriniz paketleniyor'],
        ['🛵','Kurye Yola Çıktı', 'Siparişiniz adresinize geliyor!'],
        ['🎉','Teslim Edildi!',   'İyi günler dileriz 🌸'],
      ]
      if (step < msgs.length) {
        const [icon,title,sub] = msgs[step]
        showToast(icon, title, sub, step===4?'success':'info')
        playSound(step)
      }
      if (step === 4) {
        setArrived(true)
        clearInterval(timerRef.current)
        setTimerSecs(0)
        setTimeout(() => launchConfetti(), 200)
      }
      return step
    })
  }

  const mins = String(Math.floor(timerSecs / 60)).padStart(2,'0')
  const secs = String(timerSecs % 60).padStart(2,'0')
  const truckPct = TRUCK_POS[currentStep] || 0
  const progPct  = PROGRESS[currentStep] || 0

  return (
    <main style={{paddingTop:'6rem',minHeight:'100vh',padding:'6rem 1.5rem 4rem'}}>
      <div style={{maxWidth:'820px',margin:'0 auto',display:'flex',flexDirection:'column',gap:'1.2rem'}}>

        {/* ── Confirmed Header ── */}
        <div className="fadeUp" style={{
          background:'rgba(17,24,39,.7)',border:'1px solid rgba(255,255,255,.12)',borderRadius:'24px',
          padding:'2.5rem 2rem',textAlign:'center',position:'relative',overflow:'hidden',
        }}>
          <div style={{position:'absolute',inset:0,background:'linear-gradient(135deg,rgba(52,211,153,.07),rgba(96,165,250,.04))',borderRadius:'24px'}} />
          <div className="green-pulse" style={{
            width:'80px',height:'80px',
            background:'linear-gradient(135deg,#34d399,#10b981)',borderRadius:'50%',
            display:'flex',alignItems:'center',justifyContent:'center',fontSize:'2.2rem',
            margin:'0 auto 1.2rem',position:'relative',zIndex:1,
          }}>✓</div>
          <div style={{fontSize:'.72rem',letterSpacing:'.18em',textTransform:'uppercase',color:'#34d399',marginBottom:'.5rem',position:'relative',zIndex:1}}>
            SİPARİŞ #{orderId}
          </div>
          <h1 style={{fontFamily:'Syne,sans-serif',fontSize:'2rem',fontWeight:800,marginBottom:'.5rem',position:'relative',zIndex:1}}>
            Siparişiniz Onaylandı! 🎉
          </h1>
          <p style={{color:'rgba(241,245,249,.5)',fontSize:'.9rem',position:'relative',zIndex:1}}>
            Ödemeniz başarıyla alındı. Siparişiniz hazırlanmaya başlandı.
          </p>
        </div>

        {/* ── Timer ── */}
        <div className="fadeUp delay-1" style={{
          background:'rgba(17,24,39,.7)',border:'1px solid rgba(255,255,255,.12)',borderRadius:'24px',
          padding:'2rem',textAlign:'center',position:'relative',overflow:'hidden',
        }}>
          <div style={{position:'absolute',inset:0,background:'linear-gradient(135deg,rgba(251,191,36,.05),rgba(244,114,182,.03))',borderRadius:'24px'}} />
          <div style={{fontSize:'.7rem',letterSpacing:'.15em',textTransform:'uppercase',color:'#fbbf24',marginBottom:'.7rem',position:'relative',zIndex:1}}>
            ⏱ Tahmini Teslimat Süresi
          </div>

          {!arrived ? (
            <div className="timer-glow" style={{
              fontFamily:'Syne,sans-serif',fontSize:'5rem',fontWeight:800,letterSpacing:'-.02em',lineHeight:1,
              background:'linear-gradient(135deg,#fbbf24,#f472b6,#f59e0b)',
              WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text',
              position:'relative',zIndex:1,
            }}>
              {mins}:{secs}
            </div>
          ) : (
            <div style={{position:'relative',zIndex:1}}>
              <div style={{fontSize:'4rem',marginBottom:'.5rem'}}>🎉</div>
              <div style={{fontFamily:'Syne,sans-serif',fontSize:'1.8rem',fontWeight:800,color:'#34d399'}}>Siparişiniz Geldi!</div>
              <div style={{fontSize:'.88rem',color:'rgba(241,245,249,.5)',marginTop:'.3rem'}}>İyi günler dileriz 🌸</div>
            </div>
          )}
          {!arrived && <div style={{fontSize:'.8rem',color:'rgba(241,245,249,.4)',marginTop:'.5rem',position:'relative',zIndex:1}}>Kızılay bölgesine ortalama teslimat süresi</div>}

          {/* Truck track */}
          <div style={{marginTop:'1.5rem',position:'relative',zIndex:1}}>
            <div style={{display:'flex',justifyContent:'space-between',fontSize:'.7rem',color:'rgba(241,245,249,.35)',marginBottom:'.4rem'}}>
              <span>📦 Mağaza</span>
              <span>🏠 Adresiniz</span>
            </div>
            <div style={{height:'5px',background:'rgba(255,255,255,.07)',borderRadius:'100px',position:'relative',overflow:'visible'}}>
              <div style={{
                position:'absolute',left:0,top:0,bottom:0,
                background:'linear-gradient(90deg,#34d399,#60a5fa)',
                borderRadius:'100px',transition:'width 1.8s cubic-bezier(.4,0,.2,1)',
                width: truckPct + '%',
                boxShadow:'0 0 10px rgba(52,211,153,.5)',
              }} />
              <div style={{
                position:'absolute',top:'50%',transform:'translateY(-50%)',
                fontSize:'1.5rem',transition:'left 1.8s cubic-bezier(.4,0,.2,1)',
                left: (truckPct - 3) + '%',
                filter:'drop-shadow(0 3px 8px rgba(96,165,250,.5))',
                zIndex:2,
              }}>{arrived ? '🏠' : '🛵'}</div>
            </div>
          </div>
        </div>

        {/* ── Order Info ── */}
        <div className="fadeUp delay-2" style={{
          background:'rgba(17,24,39,.7)',border:'1px solid rgba(255,255,255,.12)',borderRadius:'24px',
          display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:'0',overflow:'hidden',
        }}>
          {[
            { label:'Sipariş No',     value:'#'+orderId, color:'#fbbf24' },
            { label:'Ödeme Durumu',   value:'✅ Onaylandı', color:'#34d399' },
            { label:'Toplam Tutar',   value:'₺'+total, color:'#fbbf24' },
          ].map((cell,i)=>(
            <div key={cell.label} style={{padding:'1.2rem 1.5rem',borderRight: i<2 ? '1px solid rgba(255,255,255,.07)' : 'none'}}>
              <div style={{fontSize:'.65rem',letterSpacing:'.12em',textTransform:'uppercase',color:'rgba(241,245,249,.3)',marginBottom:'.3rem'}}>{cell.label}</div>
              <div style={{fontFamily:'Syne,sans-serif',fontSize:'.95rem',fontWeight:700,color:cell.color}}>{cell.value}</div>
            </div>
          ))}
          <div style={{padding:'1.2rem 1.5rem',borderTop:'1px solid rgba(255,255,255,.07)',gridColumn:'1/-1'}}>
            <div style={{fontSize:'.65rem',letterSpacing:'.12em',textTransform:'uppercase',color:'rgba(241,245,249,.3)',marginBottom:'.3rem'}}>Teslimat Bilgileri</div>
            <div style={{fontSize:'.88rem',fontWeight:600,marginBottom:'.2rem'}}>{custName}</div>
            <div style={{fontSize:'.82rem',color:'rgba(241,245,249,.45)'}}>{address}</div>
          </div>
        </div>

        {/* ── Steps Timeline ── */}
        <div className="fadeUp delay-3" style={{background:'rgba(17,24,39,.7)',border:'1px solid rgba(255,255,255,.12)',borderRadius:'24px',padding:'1.8rem 2rem'}}>
          <div style={{display:'flex',alignItems:'center',gap:'1rem',marginBottom:'1.5rem'}}>
            <div style={{fontFamily:'Syne,sans-serif',fontSize:'.95rem',fontWeight:700}}>📦 Sipariş Durumu</div>
            <div style={{flex:1,height:'5px',background:'rgba(255,255,255,.06)',borderRadius:'100px',overflow:'hidden'}}>
              <div style={{height:'100%',background:'linear-gradient(90deg,#34d399,#60a5fa)',borderRadius:'100px',transition:'width 1.5s ease',width: progPct + '%',boxShadow:'0 0 8px rgba(52,211,153,.4)'}} />
            </div>
            <div style={{fontSize:'.78rem',color:'#34d399',fontWeight:600}}>{progPct}%</div>
          </div>

          <div style={{position:'relative'}}>
            {/* Vertical line */}
            <div style={{position:'absolute',left:'19px',top:'24px',bottom:'24px',width:'2px',background:'rgba(255,255,255,.07)',borderRadius:'1px'}} />
            {/* Filled line */}
            <div style={{
              position:'absolute',left:'19px',top:'24px',width:'2px',
              background:'linear-gradient(180deg,#34d399,#60a5fa)',borderRadius:'1px',
              transition:'height 1.5s ease',
              height: currentStep === 0 ? '0%' : `${(currentStep / (STEPS.length-1)) * 100}%`,
            }} />

            {STEPS.map(s => {
              const isDone   = currentStep > s.id
              const isActive = currentStep === s.id
              return (
                <div key={s.id} style={{display:'flex',gap:'1rem',alignItems:'flex-start',padding:'.75rem 0',position:'relative'}}>
                  <div style={{
                    width:'40px',height:'40px',borderRadius:'50%',flexShrink:0,
                    display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1rem',
                    position:'relative',zIndex:1,transition:'all .5s cubic-bezier(.34,1.56,.64,1)',
                    background: isDone ? 'linear-gradient(135deg,#34d399,#10b981)' : isActive ? 'linear-gradient(135deg,#3b82f6,#60a5fa)' : 'rgba(255,255,255,.06)',
                    border: `2px solid ${isDone ? '#34d399' : isActive ? '#60a5fa' : 'rgba(255,255,255,.1)'}`,
                    boxShadow: isDone ? '0 0 16px rgba(52,211,153,.35)' : isActive ? '0 0 16px rgba(96,165,250,.4)' : 'none',
                    ...(isActive ? {animation:'stepPulse 1.5s ease-in-out infinite'} : {}),
                  }}>
                    {isDone ? '✓' : s.icon}
                  </div>
                  <div style={{flex:1,paddingTop:'.2rem'}}>
                    <div style={{
                      fontSize:'.9rem',fontWeight:600,
                      color: isDone ? '#34d399' : isActive ? '#60a5fa' : 'rgba(241,245,249,.35)',
                      transition:'color .4s',
                    }}>{s.label}</div>
                    <div style={{fontSize:'.75rem',color:'rgba(241,245,249,.35)',marginTop:'1px'}}>
                      {(isDone||isActive) ? s.detail : '—'}
                    </div>
                    {stepTimes[s.id] && (
                      <div style={{fontSize:'.7rem',color:'rgba(241,245,249,.25)',marginTop:'2px'}}>{stepTimes[s.id]}</div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* ── Driver Card ── */}
        <div className="fadeUp delay-4" style={{background:'rgba(17,24,39,.7)',border:'1px solid rgba(255,255,255,.12)',borderRadius:'24px',padding:'1.5rem'}}>
          <div style={{fontSize:'.7rem',letterSpacing:'.12em',textTransform:'uppercase',color:'rgba(241,245,249,.3)',marginBottom:'.8rem',display:'flex',alignItems:'center',gap:'.5rem'}}>
            <span style={{width:'6px',height:'6px',borderRadius:'50%',background:'#f472b6',display:'inline-block'}}></span>
            Kurye Bilgisi
          </div>
          <div style={{display:'flex',alignItems:'center',gap:'1rem'}}>
            <div style={{
              width:'56px',height:'56px',borderRadius:'50%',flexShrink:0,
              background:'linear-gradient(135deg,#2d1b3d,#1e3a5f)',
              border:'2px solid #ec4899',
              display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1.7rem',
              boxShadow:'0 0 20px rgba(244,114,182,.2)',
            }}>🏍️</div>
            <div style={{flex:1}}>
              <div style={{fontFamily:'Syne,sans-serif',fontSize:'1rem',fontWeight:700}}>Mehmet Yılmaz</div>
              <div style={{fontSize:'.75rem',color:'rgba(241,245,249,.4)',marginTop:'1px'}}>Kurye ID: KZ-DRV-041 · Kızılay Bölgesi</div>
              <div style={{fontSize:'.78rem',color:'#fbbf24',marginTop:'2px'}}>★★★★★ 4.9 <span style={{color:'rgba(241,245,249,.3)',fontSize:'.72rem'}}>(847 teslimat)</span></div>
            </div>
            <div style={{display:'flex',gap:'.5rem'}}>
              <button onClick={()=>showToast('📞','Aranıyor...','Mehmet Yılmaz: 0530 XXX XX XX','info')} style={{
                width:'42px',height:'42px',borderRadius:'12px',background:'rgba(255,255,255,.06)',
                border:'1px solid rgba(255,255,255,.12)',color:'white',cursor:'pointer',fontSize:'1.1rem',
                display:'flex',alignItems:'center',justifyContent:'center',transition:'all .25s',
              }}
              onMouseEnter={e=>e.currentTarget.style.background='#ec4899'}
              onMouseLeave={e=>e.currentTarget.style.background='rgba(255,255,255,.06)'}>📞</button>
              <button onClick={()=>showToast('💬','Mesaj Gönderildi','Kuryenize mesajınız iletildi','info')} style={{
                width:'42px',height:'42px',borderRadius:'12px',background:'rgba(255,255,255,.06)',
                border:'1px solid rgba(255,255,255,.12)',color:'white',cursor:'pointer',fontSize:'1.1rem',
                display:'flex',alignItems:'center',justifyContent:'center',transition:'all .25s',
              }}
              onMouseEnter={e=>e.currentTarget.style.background='#ec4899'}
              onMouseLeave={e=>e.currentTarget.style.background='rgba(255,255,255,.06)'}>💬</button>
            </div>
          </div>
        </div>

        {/* Continue shopping */}
        <div className="fadeUp delay-5" style={{textAlign:'center',paddingBottom:'1rem'}}>
          <button onClick={()=>navigate('/shop')} style={{
            padding:'.7rem 2rem',borderRadius:'100px',background:'rgba(255,255,255,.06)',
            border:'1px solid rgba(255,255,255,.14)',color:'rgba(241,245,249,.6)',
            fontFamily:'DM Sans,sans-serif',fontWeight:500,fontSize:'.85rem',cursor:'pointer',transition:'all .25s',
          }}
          onMouseEnter={e=>{e.currentTarget.style.color='#f1f5f9';e.currentTarget.style.borderColor='rgba(244,114,182,.3)'}}
          onMouseLeave={e=>{e.currentTarget.style.color='rgba(241,245,249,.6)';e.currentTarget.style.borderColor='rgba(255,255,255,.14)'}}>
            ← Alışverişe Devam Et
          </button>
        </div>
      </div>

      {/* ── Admin simulation fab ── */}
      <div style={{position:'fixed',bottom:'2rem',right:'2rem',zIndex:9000}}>
        {adminOpen && (
          <div style={{
            position:'absolute',bottom:'60px',right:0,width:'270px',
            background:'rgba(17,24,39,.98)',border:'1px solid rgba(255,255,255,.14)',borderRadius:'20px',
            padding:'1.2rem',backdropFilter:'blur(30px)',boxShadow:'0 30px 60px rgba(0,0,0,.6)',
          }}>
            <div style={{fontFamily:'Syne,sans-serif',fontSize:'.8rem',fontWeight:700,color:'#f472b6',letterSpacing:'.1em',textTransform:'uppercase',marginBottom:'1rem'}}>⚙️ Admin Simülasyon</div>
            {STEPS.map(s => (
              <button key={s.id} onClick={()=>{advanceTo(s.id);setAdminOpen(false)}} style={{
                width:'100%',textAlign:'left',padding:'.6rem .9rem',
                borderRadius:'10px',border:'1px solid rgba(255,255,255,.07)',
                background: currentStep===s.id ? 'rgba(52,211,153,.1)' : 'rgba(255,255,255,.03)',
                color: currentStep===s.id ? '#34d399' : currentStep>s.id ? 'rgba(241,245,249,.35)' : '#f1f5f9',
                fontSize:'.82rem',cursor:'pointer',marginBottom:'.35rem',
                fontFamily:'DM Sans,sans-serif',transition:'all .2s',
              }}>{s.icon} {s.label}</button>
            ))}
            <div style={{fontSize:'.65rem',color:'rgba(241,245,249,.25)',marginTop:'.5rem'}}>Demo amaçlı simülasyon paneli</div>
          </div>
        )}
        <button onClick={()=>setAdminOpen(!adminOpen)} style={{
          width:'50px',height:'50px',borderRadius:'15px',background:'linear-gradient(135deg,#db2777,#f472b6)',
          border:'none',color:'white',fontSize:'1.2rem',cursor:'pointer',
          boxShadow:'0 8px 25px rgba(219,39,119,.4)',transition:'all .3s',
          display:'flex',alignItems:'center',justifyContent:'center',
        }}
        onMouseEnter={e=>e.currentTarget.style.transform='scale(1.1)'}
        onMouseLeave={e=>e.currentTarget.style.transform=''}>⚙️</button>
      </div>

      <style>{`@keyframes stepPulse{0%,100%{box-shadow:0 0 15px rgba(96,165,250,.4)}50%{box-shadow:0 0 30px rgba(96,165,250,.7)}}`}</style>
    </main>
  )
}
