import { useState } from 'react'
import {
  AudioLines, Bot, Brain, Check, ChevronDown, CircleHelp, Command,
  Compass, Menu, MessageCircle, Mic, MoreHorizontal, Plus, Search,
  Send, Settings2, Sparkles, Sun, UserRound, X
} from 'lucide-react'

type Mode = 'assistant' | 'friend'
type Message = { role: 'user' | 'bitsy'; text: string }

const starters = [
  { icon: Compass, title: 'Help me plan my day', subtitle: 'Turn a busy day into a clear plan' },
  { icon: Brain, title: 'Explain something to me', subtitle: 'Learn a topic one step at a time' },
  { icon: Sparkles, title: 'Let’s brainstorm', subtitle: 'Explore ideas and possibilities' },
]

function App() {
  const [mode, setMode] = useState<Mode>('friend')
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<Message[]>([])
  const [menuOpen, setMenuOpen] = useState(false)
  const [mobileSidebar, setMobileSidebar] = useState(false)
  const [activePage, setActivePage] = useState('chat')

  const sendMessage = () => {
    const clean = input.trim()
    if (!clean) return
    setMessages((current) => [...current, { role: 'user', text: clean }])
    setInput('')
  }

  const chooseStarter = (text: string) => {
    setInput(text)
  }

  return (
    <div className="app-shell">
      {mobileSidebar && <button className="scrim" aria-label="Close menu" onClick={() => setMobileSidebar(false)} />}
      <aside className={`sidebar ${mobileSidebar ? 'sidebar-open' : ''}`}>
        <div className="brand-row">
          <div className="brand-mark"><Sparkles size={19} strokeWidth={2.2} /></div>
          <span className="brand-name">bitsy</span>
          <button className="icon-button mobile-close" onClick={() => setMobileSidebar(false)} aria-label="Close sidebar"><X size={18} /></button>
        </div>

        <button className="new-chat" onClick={() => { setMessages([]); setActivePage('chat'); setMobileSidebar(false) }}>
          <Plus size={17} /> <span>New conversation</span> <span className="shortcut">⌘ K</span>
        </button>

        <div className="side-section">
          <div className="side-label">Workspace</div>
          <button className={`nav-item ${activePage === 'chat' ? 'selected' : ''}`} onClick={() => setActivePage('chat')}><MessageCircle size={17} /> Chat</button>
          <button className={`nav-item ${activePage === 'memory' ? 'selected' : ''}`} onClick={() => setActivePage('memory')}><Brain size={17} /> My memory <span className="soon">Preview</span></button>
        </div>

        <div className="side-section recent-section">
          <div className="side-label">Recent</div>
          <button className="recent-item" onClick={() => setActivePage('chat')}>Getting started with Bitsy</button>
          <button className="recent-item" onClick={() => setActivePage('chat')}>Ideas for a new project</button>
          <button className="recent-item" onClick={() => setActivePage('chat')}>Learning something new</button>
        </div>

        <div className="sidebar-bottom">
          <div className="profile-card">
            <div className="avatar">H</div>
            <div className="profile-copy"><strong>Your workspace</strong><span>Personal space</span></div>
            <button className="icon-button" aria-label="Workspace options"><MoreHorizontal size={18} /></button>
          </div>
          <div className="sidebar-foot"><span className="status-dot" /> Your space, your rules</div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button className="icon-button menu-toggle" onClick={() => setMobileSidebar(true)} aria-label="Open menu"><Menu size={20} /></button>
            <div className="breadcrumb">Workspace <span>/</span> <strong>{activePage === 'memory' ? 'My memory' : 'Chat'}</strong></div>
          </div>
          <div className="topbar-right">
            <div className="mode-switch" aria-label="Choose Bitsy mode">
              <button className={mode === 'assistant' ? 'mode-active' : ''} onClick={() => setMode('assistant')}><Bot size={15} /> Assistant</button>
              <button className={mode === 'friend' ? 'mode-active' : ''} onClick={() => setMode('friend')}><UserRound size={15} /> Friend</button>
            </div>
            <button className="icon-button settings-button" aria-label="Settings" onClick={() => setMenuOpen(!menuOpen)}><Settings2 size={18} /></button>
            {menuOpen && <div className="settings-popover"><div className="popover-title">Quick settings</div><div className="popover-row"><Sun size={16}/> Appearance <span>System</span></div><div className="popover-row"><Brain size={16}/> Memory <span>Manage</span></div><div className="popover-note">Settings will connect to your account later.</div></div>}
          </div>
        </header>

        {activePage === 'memory' ? (
          <section className="memory-page">
            <div className="eyebrow"><Brain size={15}/> PERSONALIZATION</div>
            <h1>Your memory, your choice.</h1>
            <p className="memory-lead">Bitsy will be able to remember useful details you choose to keep, so you won't have to repeat yourself.</p>
            <div className="memory-card">
              <div className="memory-icon"><Brain size={21}/></div>
              <div><strong>Memory is not connected yet</strong><p>This is a preview of the memory space. When we build the backend, you'll be able to review, edit, and delete saved memories here.</p></div>
              <span className="preview-pill">Coming later</span>
            </div>
            <div className="privacy-note"><Check size={17}/> You stay in control. Bitsy should never silently save sensitive information.</div>
          </section>
        ) : (
          <section className="chat-scroll">
            <div className="chat-content">
              {messages.length === 0 ? (
                <div className="welcome">
                  <div className="welcome-orb"><div className="orb-core"><Sparkles size={29}/></div><span className="orb-dot dot-one"/><span className="orb-dot dot-two"/><span className="orb-dot dot-three"/></div>
                  <div className="welcome-kicker">A LITTLE HELLO FROM BITSY</div>
                  <h1>{mode === 'friend' ? 'Hey there. I’m Bitsy.' : 'Hello! I’m Bitsy.'}</h1>
                  <p className="welcome-subtitle">{mode === 'friend' ? 'Your space to think out loud, talk things through, or just have a little company.' : 'Your personal assistant for planning, learning, creating, and getting things done.'}</p>
                  <div className="starter-grid">
                    {starters.map(({ icon: Icon, title, subtitle }) => (
                      <button className="starter-card" key={title} onClick={() => chooseStarter(title)}>
                        <span className="starter-icon"><Icon size={18}/></span>
                        <span className="starter-text"><strong>{title}</strong><small>{subtitle}</small></span>
                        <span className="starter-arrow">↗</span>
                      </button>
                    ))}
                  </div>
                  <div className="build-note"><span className="build-note-icon"><CircleHelp size={15}/></span><span><strong>We're building Bitsy together.</strong> This is the frontend preview. AI replies, voice, and long-term memory will be connected in later steps.</span></div>
                </div>
              ) : (
                <div className="message-list">
                  <div className="conversation-heading"><span className="conversation-spark"><Sparkles size={15}/></span> A new conversation</div>
                  {messages.map((message, index) => (
                    <div className={`message-row ${message.role}`} key={index}>
                      {message.role === 'bitsy' ? <div className="mini-brand"><Sparkles size={14}/></div> : <div className="mini-user">H</div>}
                      <div className="message-bubble">{message.text}</div>
                    </div>
                  ))}
                  <div className="placeholder-reply"><div className="mini-brand"><Sparkles size={14}/></div><div><strong>Bitsy’s AI brain isn’t connected yet.</strong><p>Your message is shown here in the frontend. We'll connect the backend and AI API in a later milestone.</p></div></div>
                </div>
              )}
            </div>
          </section>
        )}

        {activePage === 'chat' && <div className="composer-wrap">
          <div className="composer">
            <textarea value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage() } }} placeholder={mode === 'friend' ? 'Talk to Bitsy…' : 'Ask Bitsy to help with something…'} rows={1} aria-label="Message Bitsy" />
            <div className="composer-actions">
              <div className="composer-hint"><span className="hint-dot"/> {mode === 'friend' ? 'Friend mode' : 'Assistant mode'} <span className="hint-divider">·</span> <span>Enter to send</span></div>
              <div className="action-buttons">
                <button className="voice-button" title="Voice will be added later" aria-label="Voice input (coming later)"><Mic size={17}/></button>
                <button className="send-button" onClick={sendMessage} disabled={!input.trim()} aria-label="Send message"><Send size={16}/></button>
              </div>
            </div>
          </div>
          <div className="disclaimer">Bitsy is a work in progress. Connect an AI provider to enable real responses.</div>
        </div>}
      </main>
    </div>
  )
}

export default App
