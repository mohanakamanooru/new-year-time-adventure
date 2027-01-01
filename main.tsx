import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { scenes } from './story'
import './style.css'

const images = import.meta.glob<string>(['./scene-*.png', './hero-*.png'], { eager: true, query: '?url', import: 'default' })
const art = (name: string) => images['./' + name + '.png']
const number = (n: number) => String(n).padStart(2, '0')
const heroes = [
  { title: 'Time Scout', power: 'Opens rings of time.' },
  { title: 'Star Spark', power: 'Summons magical star light.' },
  { title: 'Shield Guardian', power: 'Creates protective energy shields.' },
  { title: 'Comet Rider', power: 'Draws golden comet trails.' }
]
function readRoute() {
  const hash = window.location.hash.slice(1)
  if (hash === 'credits') return { page: 'credits', scene: 0 }
  const match = /^scene-([0-9]+)$/.exec(hash)
  const scene = match ? Math.min(scenes.length - 1, Math.max(0, Number(match[1]) - 1)) : 0
  return { page: 'story', scene }
}
function App() {
  const [route, setRoute] = useState(readRoute)
  const [notice, setNotice] = useState('')
  const readerRef = useRef<HTMLElement>(null)
  const [expanded, setExpanded] = useState(false)
  const current = scenes[route.scene]
  const credits = route.page === 'credits'
  useEffect(() => {
    const sync = () => setExpanded(Boolean(document.fullscreenElement))
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !document.fullscreenElement) setExpanded(false)
    }
    document.addEventListener('fullscreenchange', sync)
    window.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('fullscreenchange', sync)
      window.removeEventListener('keydown', escape)
    }
  }, [])
  async function toggleFullscreen() {
    if (expanded) {
      if (document.fullscreenElement) await document.exitFullscreen()
      setExpanded(false)
    } else {
      setExpanded(true)
      try {
        if (readerRef.current?.requestFullscreen) await readerRef.current.requestFullscreen()
      } catch { /* Use the viewport layout when native fullscreen is unavailable. */ }
    }
  }
  useEffect(() => { if (credits) setExpanded(false) }, [credits])
  useEffect(() => {
    const update = () => { setRoute(readRoute()); setNotice('') }
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])
  const go = (index: number) => { window.location.hash = 'scene-' + number(index + 1) }
  useEffect(() => {
    const key = (event: KeyboardEvent) => {
      if (credits || event.altKey || event.ctrlKey || event.metaKey ||
        (event.target instanceof HTMLElement && /INPUT|TEXTAREA|BUTTON|A/.test(event.target.tagName))) return
      if (event.key === 'ArrowRight' && route.scene < scenes.length - 1) go(route.scene + 1)
      if (event.key === 'ArrowLeft' && route.scene > 0) go(route.scene - 1)
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [credits, route.scene])
  async function share() {
    const url = window.location.href
    try {
      if (navigator.share) await navigator.share({ title: 'Happy New Year · The Midnight Colour Quest', url })
      else if (navigator.clipboard) { await navigator.clipboard.writeText(url); setNotice('Link copied!') }
      else setNotice('Copy the address from your browser to share this scene.')
    } catch (error) {
      if (!(error instanceof Error && error.name === 'AbortError')) setNotice('Copy the address from your browser to share this scene.')
    }
  }
  return <>
    <style>{'.reader-actions{display:flex;gap:8px;align-items:center}.reader-expanded,.reader:fullscreen{position:fixed;inset:0;z-index:1000;width:100%;height:100%;max-width:none;margin:0;border:0;border-radius:0;background:#101127;overflow:auto;display:flex;flex-direction:column}.reader-expanded .artframe{flex:1 0 auto}.reader-expanded .sceneart{width:100%;height:60vh;object-fit:contain}.reader-expanded .storybody{padding:12px 20px}.reader-expanded .readerbar,.reader-expanded .controls,.reader-expanded .storybody{flex-shrink:0}@media(max-width:650px){.reader-expanded .sceneart{height:50vh}.reader-actions{gap:5px}.reader-actions .share{padding:6px 8px}}'}</style>
    <header className="topbar"><div className="navwrap">
      <a className="brand" href="#scene-01"><span className="brandmark">✦</span><span>Midnight Comics</span></a>
      <nav aria-label="Main navigation"><a className={!credits ? 'active' : ''} href="#scene-01" aria-current={!credits ? 'page' : undefined}>Comic</a><a className={credits ? 'active' : ''} href="#credits" aria-current={credits ? 'page' : undefined}>Credits</a></nav>
    </div></header>
    <main className="shell">{credits ? <section className="credits">
      <div className="eyebrow"><span className="spark">✦</span> Behind the comic</div><h1>Meet the creative team</h1>
      <p className="intro">The young creators behind the characters, ideas and adventure.</p>
      <div className="creditnames"><h2>Story &amp; character credits</h2><p>Trishul · Tanisha · Shreeman · Tanisha</p><p className="muted">Character drawing credits also shared as Trishul, Abhiram and Mangala.</p></div>
      <h2>Cartoon hero gallery</h2><div className="hero-grid">{heroes.map((hero, i) => <article className="hero-card" key={hero.title}><img src={art('hero-' + number(i + 1))} alt={'Cartoon action hero portrait: ' + hero.title} loading="lazy" /><div><h3>{hero.title}</h3><p>{hero.power}</p></div></article>)}</div>
      <p className="muted">Hero portraits are cartoon interpretations. Individual name-to-portrait credits can be added after review.</p><a className="primary linkbutton" href="#scene-01">← Back to comic</a>
    </section> : <>
      <section className="heading"><div className="eyebrow"><span className="spark">✦</span> A New Year comic adventure</div><h1>The Midnight Colour Quest</h1><p className="intro">A Happy New Year adventure through time, colour and magic.</p></section>
      <article ref={readerRef} className={expanded ? 'reader reader-expanded' : 'reader'} aria-label="Comic reader">
        <div className="readerbar"><span><span className="dot" /> Scene {number(route.scene + 1)} of {number(scenes.length)}</span><div className="reader-actions"><button className="share" onClick={toggleFullscreen} aria-pressed={expanded}>{expanded ? 'Exit full screen' : '⛶ Full screen'}</button><button className="share" onClick={share}>↗ Share</button></div></div>
        <div className="artframe"><img key={route.scene} className="sceneart" src={art('scene-' + number(route.scene + 1))} alt={current.alt} fetchPriority="high" /></div>
        <div className="storybody" aria-live="polite"><div className="eyebrow">Chapter {number(route.scene + 1)}</div><h2>{current.title}</h2><p>{current.story}</p><blockquote>{current.line}</blockquote></div>
        <div className="progress" aria-label={'Scene ' + (route.scene + 1) + ' of ' + scenes.length}><span style={{width: ((route.scene + 1) / scenes.length * 100) + '%'}} /></div>
        <div className="controls"><button className="secondary" disabled={route.scene === 0} onClick={() => go(route.scene - 1)}>← Previous</button><span className="count">{number(route.scene + 1)} / {number(scenes.length)}</span>{route.scene < scenes.length - 1 ? <button className="primary" onClick={() => go(route.scene + 1)}>Next scene →</button> : <a className="primary linkbutton" href="#credits">Meet the team →</a>}</div>
        {notice && <p className="notice" role="status">{notice}</p>}
      </article>
    </>}</main><footer>✦ &nbsp; Midnight Comics <span> · </span> Happy New Year!</footer>
  </>
}
createRoot(document.getElementById('root')!).render(<App />)
