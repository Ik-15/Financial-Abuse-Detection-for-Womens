import { useState, useRef, useEffect } from 'react';
import { Mic, X, VolumeX, Send, Loader } from 'lucide-react';

const languages = [
  { code: 'en-IN', name: 'English' },
  { code: 'hi-IN', name: 'हिंदी' },
  { code: 'ta-IN', name: 'தமிழ்' },
  { code: 'bn-IN', name: 'বাংলা' },
  { code: 'te-IN', name: 'తెలుగు' },
  { code: 'mr-IN', name: 'मराठी' },
];

// Smart offline knowledge base with keyword matching
const knowledgeBase = [
  {
    keywords: ['hello', 'hi', 'hey', 'help', 'start', 'what can you do', 'namaste'],
    response: "Hello! I'm HerSafeWallet AI. I can help you with:\n• Understanding financial abuse patterns\n• Explaining your risk score & alerts\n• Guiding you through Emergency Lock, Evidence Vault & Safe Mode\n• Connecting you to helplines & legal support\n\nWhat would you like to know?"
  },
  {
    keywords: ['financial abuse', 'what is abuse', 'define abuse', 'meaning of abuse', 'types of abuse'],
    response: "Financial abuse is when someone controls your money without your consent. Common signs include:\n\n🔴 Someone forcing you to hand over your salary\n🔴 Unauthorized withdrawals from your account\n🔴 Being denied access to your own money\n🔴 Forced to sign financial documents\n🔴 Someone monitoring all your spending\n\nIf you recognize these patterns, you're not alone — and this app is here to help you take back control."
  },
  {
    keywords: ['risk score', 'score', 'risk', 'my score', 'what does score mean', 'risk level'],
    response: "Your Financial Abuse Risk Score is calculated by our AI based on:\n\n📊 Repeated transfers to the same person\n📊 Unusual ATM withdrawals\n📊 Rapid savings depletion\n📊 Unauthorized device access\n\n• 0-30 = Low Risk (green) — your finances look safe\n• 31-60 = Moderate (yellow) — some patterns need attention\n• 61-100 = High Risk (red) — strong indicators of financial control\n\nCheck your Dashboard for your current score and breakdown."
  },
  {
    keywords: ['freeze', 'lock', 'block', 'stop transfer', 'emergency', 'protect account'],
    response: "To protect your finances immediately:\n\n🔒 Go to **Emergency Lock** in the sidebar\n1. Click 'Freeze Account' to block ALL outgoing transactions instantly\n2. Use 'Block Suspicious Transfers' to stop specific recipients\n3. You can unfreeze anytime — only YOU have this control\n\n📞 For immediate danger, call:\n• 181 — Women Helpline (24/7)\n• 112 — Emergency Services"
  },
  {
    keywords: ['safe mode', 'hide', 'hidden', 'calculator', 'disguise', 'privacy', 'secret'],
    response: "Safe Mode disguises this app as a calculator to protect your privacy:\n\n🛡️ Click 'Safe Mode' at the bottom of the sidebar\n• The entire app transforms into a working calculator\n• No one can tell it's a safety app\n• To return: press the '=' button 5 times quickly\n\nThis keeps you safe if someone checks your phone or computer."
  },
  {
    keywords: ['evidence', 'proof', 'legal', 'court', 'store', 'save', 'record', 'vault'],
    response: "The Evidence Vault securely stores proof of financial abuse:\n\n📁 Go to **Evidence Vault** in the sidebar\n• All flagged transactions are automatically recorded\n• Each record has a SHA-256 hash for legal integrity verification\n• Export as text reports or CSV files for legal proceedings\n\nThese records can be used as evidence with police, lawyers, or courts."
  },
  {
    keywords: ['helpline', 'call', 'phone', 'contact', 'support', 'ngo', 'shelter', 'resource'],
    response: "Here are key emergency numbers:\n\n📞 **181** — Women Helpline (24/7, free)\n📞 **112** — Emergency Services\n📞 **1091** — Domestic Violence Helpline\n📞 **1930** — Cyber Crime Helpline\n📞 **1516** — Free Legal Aid\n\nVisit **Support Resources** in the sidebar for a full directory of helplines, NGOs, legal aid, and shelters near you. All calls are private."
  },
  {
    keywords: ['budget', 'saving', 'invest', 'money', 'plan', 'financial tool', 'independence'],
    response: "Build your financial independence with our tools:\n\n💰 **Budget Builder** — Track income vs expenses, see your monthly savings\n🎯 **Savings Goals** — Set targets for emergency fund, housing, education\n📈 **Micro-Investments** — Learn about safe options like:\n  • Recurring Deposits (₹500/month)\n  • Sukanya Samriddhi Yojana (8.2% interest)\n  • Mutual Fund SIPs (start ₹100/month)\n\nGo to **Financial Tools** in the sidebar to start."
  },
  {
    keywords: ['alert', 'notification', 'warning', 'flag', 'suspicious', 'detected'],
    response: "Your Safety Alerts show AI-detected abuse patterns:\n\n🔴 **Critical** — Immediate threats like savings draining or unauthorized access\n🟡 **Warning** — Concerning patterns like unusual withdrawals\n🔵 **Info** — Account changes to be aware of\n\nGo to **Alerts** in the sidebar. Click any alert to see recommended actions. Notifications are discreet — only you can see them."
  },
  {
    keywords: ['transfer', 'withdrawal', 'transaction', 'spending', 'money gone', 'someone taking'],
    response: "If you notice suspicious transactions:\n\n1. Check **Transactions** page — flagged items are highlighted in red\n2. Look for patterns: repeated transfers to the same person, large ATM withdrawals, savings drain\n3. Go to **Emergency Lock** to block suspicious recipients\n4. Evidence is automatically saved in the **Evidence Vault**\n\nCall 181 (Women Helpline) if you need immediate support."
  },
  {
    keywords: ['danger', 'urgent', 'emergency', 'abuse', 'hurt', 'scared', 'fear', 'threat', 'violent'],
    response: "⚠️ If you are in immediate danger:\n\n📞 Call **112** (Emergency) RIGHT NOW\n📞 Call **181** (Women Helpline) — 24/7, free, confidential\n\n🔒 Use **Emergency Lock** to freeze your account\n🛡️ Activate **Safe Mode** to hide this app\n\nYou are not alone. Help is available 24/7. Your safety is the top priority. These services are free and confidential."
  },
  {
    keywords: ['how does', 'how to use', 'features', 'what does app do', 'guide', 'tutorial'],
    response: "Here's what HerSafeWallet can do for you:\n\n📊 **Dashboard** — Overview of your risk score & finances\n💳 **Transactions** — AI monitors all spending for abuse patterns\n🚨 **Alerts** — Real-time safety notifications\n🔒 **Emergency Lock** — Freeze account & block transfers instantly\n📚 **Resources** — Helplines, legal aid & NGO directory\n💰 **Financial Tools** — Budget, save & invest for independence\n📁 **Evidence Vault** — Secure proof storage for legal use\n🛡️ **Safe Mode** — Disguise app as a calculator"
  },
  {
    keywords: ['thank', 'thanks', 'good', 'great', 'helpful', 'appreciate'],
    response: "You're welcome! 💜 Remember, you deserve financial freedom and safety. I'm always here whenever you need guidance. Stay strong — you're taking brave steps by using this app. 🌟"
  },
];

function getResponse(userMessage) {
  const lower = userMessage.toLowerCase();
  let bestMatch = null;
  let bestScore = 0;

  for (const entry of knowledgeBase) {
    let score = 0;
    for (const keyword of entry.keywords) {
      if (lower.includes(keyword)) {
        score += keyword.length; // Longer keyword matches = higher relevance
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = entry;
    }
  }

  if (bestMatch && bestScore > 0) return bestMatch.response;

  return "I understand your concern. Here's what I can help with:\n\n• Ask about **financial abuse** to understand warning signs\n• Ask about your **risk score** for a breakdown\n• Say **emergency** if you need urgent help\n• Ask about **safe mode**, **evidence vault**, or **budget tools**\n\nOr call **181** (Women Helpline) anytime for free, confidential support.";
}

export default function VoiceAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [lang, setLang] = useState(languages[0]);
  const [speaking, setSpeaking] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [showLang, setShowLang] = useState(false);
  const synthRef = useRef(window.speechSynthesis);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const speak = (text) => {
    if (synthRef.current.speaking) synthRef.current.cancel();
    const cleanText = text.replace(/[*#🔴🟡🔵📞📊💰🎯📈🔒🛡️📁⚠️💜🌟•\n]/g, ' ').replace(/\s+/g, ' ').trim();
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = lang.code;
    utterance.rate = 0.9;
    utterance.onstart = () => setSpeaking(true);
    utterance.onend = () => setSpeaking(false);
    synthRef.current.speak(utterance);
  };

  const sendMessage = () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setInput('');

    const reply = getResponse(userMsg);
    setMessages(prev => [...prev, { role: 'user', text: userMsg }, { role: 'assistant', text: reply }]);
    speak(reply);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleOpen = () => {
    setIsOpen(true);
    if (messages.length === 0) {
      const greeting = "Hello! I'm HerSafeWallet AI 💜 I'm here to help you understand and protect yourself from financial abuse. Ask me anything about your safety, risk score, or how to use this app.";
      setMessages([{ role: 'assistant', text: greeting }]);
      speak(greeting);
    }
  };

  const quickPrompts = [
    'What is financial abuse?',
    'Explain my risk score',
    'How to freeze my account?',
    'I need help urgently',
  ];

  return (
    <>
      {!isOpen && (
        <button onClick={handleOpen} id="voice-assistant-btn" style={{
          position: 'fixed', bottom: 24, right: 24, width: 56, height: 56, borderRadius: '50%',
          background: 'var(--gradient-primary)', color: 'white', display: 'flex', alignItems: 'center',
          justifyContent: 'center', boxShadow: '0 8px 30px rgba(236,72,153,0.5)',
          zIndex: 800, transition: 'all 0.3s ease', animation: 'float 3s ease-in-out infinite'
        }}>
          <Mic size={24} />
        </button>
      )}

      {isOpen && (
        <div id="voice-assistant-panel" style={{
          position: 'fixed', bottom: 24, right: 24, width: 380, height: 560,
          background: 'rgba(22,22,31,0.95)', backdropFilter: 'blur(20px)',
          border: '1px solid var(--glass-border)', borderRadius: 20,
          boxShadow: '0 20px 60px rgba(0,0,0,0.5)', zIndex: 800,
          display: 'flex', flexDirection: 'column', animation: 'scaleIn 0.3s ease', overflow: 'hidden'
        }}>
          {/* Header */}
          <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--neutral-700)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 34, height: 34, borderRadius: 10, background: 'var(--gradient-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Mic size={16} color="white" />
              </div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--neutral-100)' }}>HerSafeWallet AI</div>
                <div style={{ fontSize: 11, color: speaking ? 'var(--safe-400)' : 'var(--neutral-500)' }}>
                  {speaking ? '🔊 Speaking...' : '● Online — No API key needed'}
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 4 }}>
              <button onClick={() => { if (synthRef.current.speaking) synthRef.current.cancel(); setSpeaking(false); }} style={{ padding: 6, color: 'var(--neutral-400)', borderRadius: 8 }} title="Stop speaking">
                <VolumeX size={16} />
              </button>
              <button onClick={() => setShowLang(!showLang)} style={{ padding: 6, color: showLang ? 'var(--primary-400)' : 'var(--neutral-400)', borderRadius: 8, fontSize: 12, fontWeight: 600 }} title="Language">
                {lang.name.substring(0, 2)}
              </button>
              <button onClick={() => setIsOpen(false)} style={{ padding: 6, color: 'var(--neutral-400)', borderRadius: 8 }}>
                <X size={16} />
              </button>
            </div>
          </div>

          {/* Language Selector */}
          {showLang && (
            <div style={{ padding: '10px 18px', borderBottom: '1px solid var(--neutral-700)', display: 'flex', flexWrap: 'wrap', gap: 6, flexShrink: 0, animation: 'fadeInUp 0.2s ease' }}>
              {languages.map(l => (
                <button key={l.code} onClick={() => { setLang(l); setShowLang(false); }} style={{
                  padding: '4px 12px', borderRadius: 9999, fontSize: 12, fontWeight: 600, cursor: 'pointer',
                  background: lang.code === l.code ? 'rgba(236,72,153,0.2)' : 'var(--neutral-800)',
                  color: lang.code === l.code ? 'var(--primary-400)' : 'var(--neutral-400)',
                  border: `1px solid ${lang.code === l.code ? 'var(--primary-500)' : 'var(--neutral-700)'}`
                }}>{l.name}</button>
              ))}
            </div>
          )}

          {/* Messages */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: 10 }}>
            {messages.map((msg, i) => (
              <div key={i} style={{
                padding: '10px 14px', borderRadius: 14, fontSize: 13, lineHeight: 1.7, whiteSpace: 'pre-line',
                alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start', maxWidth: '88%',
                background: msg.role === 'user' ? 'rgba(236,72,153,0.25)' : 'rgba(255,255,255,0.05)',
                color: msg.role === 'user' ? 'var(--primary-200)' : 'var(--neutral-300)',
                borderBottomRightRadius: msg.role === 'user' ? 4 : 14,
                borderBottomLeftRadius: msg.role === 'user' ? 14 : 4,
                animation: 'fadeInUp 0.2s ease'
              }}>{msg.text}</div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts */}
          {messages.length <= 1 && (
            <div style={{ padding: '0 18px 8px', display: 'flex', flexWrap: 'wrap', gap: 6, flexShrink: 0 }}>
              {quickPrompts.map((q, i) => (
                <button key={i} onClick={() => setInput(q)} style={{
                  padding: '5px 12px', borderRadius: 9999, fontSize: 11, cursor: 'pointer',
                  background: 'var(--neutral-800)', color: 'var(--neutral-300)',
                  border: '1px solid var(--neutral-700)', transition: 'all 0.15s ease'
                }}>{q}</button>
              ))}
            </div>
          )}

          {/* Input */}
          <div style={{ padding: '12px 18px', borderTop: '1px solid var(--neutral-700)', display: 'flex', gap: 8, alignItems: 'center', flexShrink: 0 }}>
            <input
              type="text"
              placeholder="Ask HerSafeWallet AI..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              className="input-field"
              style={{ flex: 1, borderRadius: 9999, fontSize: 13, padding: '10px 16px' }}
              id="chat-input"
            />
            <button onClick={sendMessage} disabled={!input.trim()} style={{
              width: 38, height: 38, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: input.trim() ? 'var(--gradient-primary)' : 'var(--neutral-700)',
              color: 'white', transition: 'all 0.2s ease', cursor: input.trim() ? 'pointer' : 'default'
            }} id="chat-send">
              <Send size={16} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
