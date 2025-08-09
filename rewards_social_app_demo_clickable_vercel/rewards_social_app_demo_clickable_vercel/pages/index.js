
import { useEffect, useState } from 'react'

export default function RewardsSocialDemo() {
  const [screen, setScreen] = useState('home')
  const [selectedRoom, setSelectedRoom] = useState(null)
  const [composerOpen, setComposerOpen] = useState(false)
  const [demoActive, setDemoActive] = useState(true)
  const sequence = ['home', 'room', 'composer', 'profile', 'notifications']
  const [seqIndex, setSeqIndex] = useState(0)

  useEffect(() => {
    if (!demoActive) return
    const t = setInterval(() => {
      const next = (seqIndex + 1) % sequence.length
      setSeqIndex(next)
      const nextScreen = sequence[next]
      if (nextScreen === 'room') { setSelectedRoom(rooms[0]); }
      if (nextScreen === 'composer') { setComposerOpen(true) }
      else { setComposerOpen(false) }
      setScreen(nextScreen === 'composer' ? 'room' : nextScreen)
    }, 2500)
    return () => clearInterval(t)
  }, [demoActive, seqIndex])

  const stopDemo = () => setDemoActive(false)

  const rooms = [
    { id: 'chase_sapphire', title: 'Chase Sapphire', subtitle: 'Ultimate Rewards strategies' },
    { id: 'delta', title: 'Delta SkyMiles', subtitle: 'Award charts, routes & deals' },
    { id: 'marriott', title: 'Marriott Bonvoy', subtitle: 'Best redemptions & promos' },
    { id: 'international', title: 'International Airlines', subtitle: 'Transfers & sweetspots' }
  ]

  const posts = [
    { id: 1, room: 'Chase Sapphire', author: 'milesguru', text: 'Best uses for UR this month: transfer to United for USA→EU 35k', upvotes: 42, comments: 12, time: '2h' },
    { id: 2, room: 'Delta SkyMiles', author: 'flightfan', text: 'Heads up: SkyMiles flash sale to NRT for 45k RT', upvotes: 31, comments: 6, time: '4h' },
    { id: 3, room: 'Marriott Bonvoy', author: 'hotelhopper', text: 'Stacking promo: Hyatt + Amex MR transfer — sweetspot alert', upvotes: 27, comments: 18, time: '6h' }
  ]

  function Header() {
    return (
      <div className="header" onClick={stopDemo}>
        <div className="brand">
          <div className="logo">RS</div>
          <div>
            <div style={{fontWeight:600}}>RewardsSocial</div>
            <div className="subtitle">Live tips • Rooms • Wallet</div>
          </div>
        </div>
        <div style={{display:'flex', gap:8}}>
          <button className="btn ghost" onClick={() => setScreen('notifications')}>🔔</button>
          <button className="btn" onClick={() => setScreen('profile')}>Profile</button>
        </div>
      </div>
    )
  }

  function Home() {
    return (
      <div className="container" onClick={stopDemo}>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:8}}>
          <h2 style={{margin:0}}>Trending</h2>
          <button className="btn" onClick={() => setScreen('explore')}>Explore rooms</button>
        </div>

        <div style={{display:'grid', gap:12}}>
          {posts.map(p => (
            <div key={p.id} className="card">
              <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start'}}>
                <div>
                  <div className="small">{p.room} • {p.time}</div>
                  <div style={{fontWeight:600, marginTop:6}}>{p.text}</div>
                  <div className="small" style={{marginTop:8}}>by {p.author} • {p.upvotes}⬆ {p.comments}💬</div>
                </div>
                <div style={{display:'flex', flexDirection:'column', gap:8}}>
                  <button className="btn">Upvote</button>
                  <button className="btn ghost" onClick={() => { setSelectedRoom({ id: p.room.toLowerCase().replace(/\s+/g,'_'), title: p.room }); setScreen('room'); }}>View room</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{marginTop:16}}>
          <div className="small" style={{fontWeight:600, marginBottom:8}}>Quick rooms</div>
          <div className="grid">
            {rooms.map(r => (
              <button key={r.id} onClick={() => { setSelectedRoom(r); setScreen('room'); }} className="card" style={{textAlign:'left'}}>
                <div style={{fontWeight:600}}>{r.title}</div>
                <div className="small">{r.subtitle}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    )
  }

  function Explore() {
    return (
      <div className="container" onClick={stopDemo}>
        <h2>Explore rooms</h2>
        <div style={{display:'grid', gap:12, marginTop:8}}>
          {rooms.map(r => (
            <div key={r.id} className="card" style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
              <div>
                <div style={{fontWeight:600}}>{r.title}</div>
                <div className="small">{r.subtitle}</div>
              </div>
              <div style={{display:'flex', gap:8}}>
                <button className="btn primary" onClick={() => { setSelectedRoom(r); setScreen('room'); }}>Join</button>
                <button className="btn" onClick={() => { setSelectedRoom(r); setScreen('room'); }}>View</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  function RoomView() {
    if (!selectedRoom) return <div className="container">No room selected</div>
    return (
      <div className="container" onClick={stopDemo}>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
          <div>
            <h2 style={{margin:0}}>{selectedRoom.title}</h2>
            <div className="small">{selectedRoom.subtitle || 'Community room'}</div>
          </div>
          <div style={{display:'flex', gap:8}}>
            <button className="btn">Pinned</button>
            <button className="btn primary" onClick={() => setComposerOpen(true)}>New post</button>
          </div>
        </div>

        <div style={{display:'grid', gap:12, marginTop:12}}>
          <div className="card">📌 <strong>Best transfer routes for Europe in Oct</strong></div>
          {[1,2,3,4].map(i => (
            <div key={i} className="card">
              <div className="small">{selectedRoom.title} • {i}h</div>
              <div style={{fontWeight:600, marginTop:6}}>Sample tip {i}: transfer partners & sweetspots</div>
              <div className="small" style={{marginTop:8}}>by demo_user • 5⬆ 2💬</div>
              <div style={{display:'flex', gap:8, marginTop:10}}>
                <button className="btn">Upvote</button>
                <button className="btn ghost">Reply</button>
              </div>
            </div>
          ))}
        </div>

        {composerOpen && (
          <div className="composer" onClick={(e) => e.stopPropagation()}>
            <div className="composer-inner">
              <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                <div style={{fontWeight:600}}>New post in {selectedRoom.title}</div>
                <button className="btn ghost" onClick={() => setComposerOpen(false)}>Close</button>
              </div>
              <textarea placeholder="Share a tip, deal, or question..." rows={5} />
              <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginTop:10}}>
                <div className="small">Add tags • attach image</div>
                <div style={{display:'flex', gap:8}}>
                  <button className="btn">Preview</button>
                  <button className="btn primary">Post</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    )
  }

  function RoomsList() {
    return (
      <div className="container" onClick={stopDemo}>
        <h2>Rooms</h2>
        <div style={{display:'grid', gap:12, marginTop:8}}>
          {rooms.map(r => (
            <div key={r.id} className="card" style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
              <div>
                <div style={{fontWeight:600}}>{r.title}</div>
                <div className="small">{r.subtitle}</div>
              </div>
              <div style={{display:'flex', gap:8}}>
                <button className="btn primary" onClick={() => { setSelectedRoom(r); setScreen('room'); }}>Join</button>
                <button className="btn" onClick={() => { setSelectedRoom(r); setScreen('room'); }}>Open</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  function Profile() {
    return (
      <div className="container" onClick={stopDemo}>
        <div style={{display:'flex', alignItems:'center', gap:16}}>
          <div className="logo" style={{width:64, height:64, fontSize:24}}>JS</div>
          <div>
            <div style={{fontWeight:600, fontSize:18}}>Joshua Sessions</div>
            <div className="small">Travel hacker • Points enthusiast</div>
          </div>
        </div>

        <div className="card" style={{marginTop:12}}>
          <div style={{fontWeight:600}}>My Points Wallet</div>
          <div className="grid" style={{marginTop:8}}>
            <div className="card">Chase UR: <strong>42,500</strong></div>
            <div className="card">Amex MR: <strong>18,200</strong></div>
            <div className="card">Marriott: <strong>86,000</strong></div>
            <div className="card">Delta: <strong>12,400</strong></div>
          </div>
          <div className="small" style={{marginTop:8}}>(Manual entry — edit balances)</div>
        </div>

        <div className="card" style={{marginTop:12}}>
          <div style={{fontWeight:600}}>Badges</div>
          <div style={{display:'flex', gap:8, flexWrap:'wrap', marginTop:8}}>
            <span className="badge">Top Contributor</span>
            <span className="badge">Wallet Verified</span>
            <span className="badge" style={{background:'#dbeafe'}}>Joined 2025</span>
          </div>
        </div>
      </div>
    )
  }

  function Notifications() {
    return (
      <div className="container" onClick={stopDemo}>
        <h2>Notifications</h2>
        <div style={{display:'grid', gap:8, marginTop:8}}>
          <div className="card">@you mentioned in <strong>Chase Sapphire</strong> — reply</div>
          <div className="card">Your post got 10 upvotes</div>
          <div className="card">Moderator pinned your thread</div>
        </div>
      </div>
    )
  }

  return (
    <div style={{minHeight:'100vh', display:'flex', flexDirection:'column'}}>
      {demoActive && (
        <div className="overlay">
          Demo mode is auto-navigating — click anywhere to take control
        </div>
      )}

      <Header />

      <div style={{paddingBottom:56}}>
        {screen === 'home' && <Home />}
        {screen === 'explore' && <Explore />}
        {screen === 'rooms' && <RoomsList />}
        {screen === 'room' && <RoomView />}
        {screen === 'profile' && <Profile />}
        {screen === 'notifications' && <Notifications />}
      </div>

      <div className="footer">
        <div className="tabs">
          <div className={"tab " + (screen==='home' ? 'active' : '')} onClick={() => { setScreen('home'); setDemoActive(false); }}>Home</div>
          <div className={"tab " + (screen==='explore' ? 'active' : '')} onClick={() => { setScreen('explore'); setDemoActive(false); }}>Explore</div>
          <div className={"tab " + (screen==='rooms' ? 'active' : '')} onClick={() => { setScreen('rooms'); setDemoActive(false); }}>Rooms</div>
          <div className={"tab " + (screen==='profile' ? 'active' : '')} onClick={() => { setScreen('profile'); setDemoActive(false); }}>Profile</div>
          <div className={"tab " + (screen==='notifications' ? 'active' : '')} onClick={() => { setScreen('notifications'); setDemoActive(false); }}>Notifications</div>
        </div>
      </div>
    </div>
  )
}
