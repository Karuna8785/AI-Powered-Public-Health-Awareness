import React, { useEffect, useState } from 'react';
import { AlertCircle, Bot, CheckCircle2, Send, ShieldAlert } from 'lucide-react';
import { DisclaimerBanner } from '../components/DisclaimerBanner';
import { TranslationBundle } from '../i18n/translations';
import { ChatMessage, Language, RiskLevel } from '../types/health';
import { analyzeHealthQuery } from '../utils/aiEngine';

interface ChatAssistantPageProps {
  t: TranslationBundle;
  language: Language;
  initialPrompt?: string;
  onClearInitialPrompt: () => void;
  onRecordCheck: (query: string, riskLevel: RiskLevel) => void;
}

export const ChatAssistantPage: React.FC<ChatAssistantPageProps> = ({
  t,
  language,
  initialPrompt,
  onClearInitialPrompt,
  onRecordCheck,
}) => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: t.chat.welcome,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const sendQuery = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
      timestamp: now,
    };

    const response = analyzeHealthQuery(trimmed, language);
    const botMsg: ChatMessage = {
      id: `a-${Date.now() + 1}`,
      role: 'assistant',
      text: response.summary,
      timestamp: now,
      response,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    onRecordCheck(trimmed, response.riskLevel);
    setInput('');
  };

  useEffect(() => {
    if (initialPrompt) {
      sendQuery(initialPrompt);
      onClearInitialPrompt();
    }
  }, [initialPrompt]);

  const latestResponse = [...messages].reverse().find((m) => m.response)?.response;

  const riskBadgeClass = (level: RiskLevel) => {
    if (level === 'urgent') return 'badge badge-urgent';
    if (level === 'moderate') return 'badge badge-moderate';
    return 'badge badge-low';
  };

  return (
    <section className="section">
      <div className="container">
        <div style={{ marginBottom: 24 }}>
          <h1 style={{ margin: '0 0 6px', color: '#142F48' }}>{t.chat.title}</h1>
          <p style={{ margin: 0, color: '#64748B' }}>{t.chat.subtitle}</p>
        </div>

        <div className="chat-layout">
          <div className="chat-box">
            <div className="chat-messages">
              {messages.map((msg) => (
                <div key={msg.id} className={`chat-msg ${msg.role}`}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                    {msg.role === 'assistant' && <Bot size={16} color="#087A59" />}
                    <strong style={{ fontSize: '0.82rem', opacity: 0.85 }}>
                      {msg.role === 'assistant' ? 'HealthAI' : 'You'} • {msg.timestamp}
                    </strong>
                  </div>
                  <p style={{ margin: 0 }}>{msg.text}</p>

                  {msg.response && (
                    <div style={{ marginTop: 14, borderTop: '1px solid #DCEAE6', paddingTop: 12 }}>
                      <div style={{ marginBottom: 10 }}>
                        <span className={riskBadgeClass(msg.response.riskLevel)}>
                          <ShieldAlert size={14} />
                          {t.chat.riskLevels[msg.response.riskLevel]}
                        </span>
                        <p style={{ margin: '6px 0 0', fontSize: '0.88rem', color: '#64748B' }}>
                          {msg.response.riskReason}
                        </p>
                      </div>

                      <div style={{ marginBottom: 10 }}>
                        <strong style={{ fontSize: '0.88rem', color: '#075B46' }}>
                          {t.chat.selfCareTitle}:
                        </strong>
                        <ul style={{ margin: '4px 0 0', paddingLeft: 18, fontSize: '0.88rem' }}>
                          {msg.response.selfCareTips.map((tip) => (
                            <li key={tip}>{tip}</li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <strong style={{ fontSize: '0.88rem', color: '#9A6000' }}>
                          {t.chat.seekHelpTitle}:
                        </strong>
                        <ul style={{ margin: '4px 0 0', paddingLeft: 18, fontSize: '0.88rem' }}>
                          {msg.response.seekHelpWhen.map((sign) => (
                            <li key={sign}>{sign}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <form
              className="chat-input-row"
              onSubmit={(e) => {
                e.preventDefault();
                sendQuery(input);
              }}
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t.chat.placeholder}
                aria-label={t.chat.placeholder}
              />
              <button type="submit" className="btn btn-primary">
                <Send size={16} />
                {t.chat.send}
              </button>
            </form>
          </div>

          {/* Right Sidebar: Sample Prompts + 5-Step Pipeline Trace */}
          <aside style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div className="card">
              <h3 style={{ margin: '0 0 12px', fontSize: '1rem', color: '#142F48' }}>
                {t.chat.quickPromptsTitle}
              </h3>
              <div className="chip-list">
                {t.chat.quickPrompts.map((prompt) => (
                  <button key={prompt} className="chip" onClick={() => sendQuery(prompt)}>
                    {prompt}
                  </button>
                ))}
              </div>
            </div>

            <div className="card" style={{ background: '#E7F9F3' }}>
              <h3 style={{ margin: '0 0 12px', fontSize: '1rem', color: '#142F48' }}>
                {t.chat.pipelineTitle}
              </h3>
              {latestResponse ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {latestResponse.pipelineTrace.map((step) => (
                    <div
                      key={step.step}
                      style={{
                        background: '#FFFFFF',
                        border: '1px solid #DCEAE6',
                        borderRadius: 10,
                        padding: '10px 12px',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <CheckCircle2 size={15} color="#087A59" />
                        <strong style={{ fontSize: '0.86rem' }}>
                          {step.step}. {step.label}
                        </strong>
                      </div>
                      <div style={{ fontSize: '0.8rem', color: '#64748B', marginTop: 3 }}>
                        {step.detail}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p style={{ margin: 0, fontSize: '0.88rem', color: '#64748B', display: 'flex', gap: 8 }}>
                  <AlertCircle size={16} />
                  <span>Ask a question to view the 5-step HealthAI reasoning pipeline.</span>
                </p>
              )}
            </div>
          </aside>
        </div>

        <div style={{ marginTop: 24 }}>
          <DisclaimerBanner t={t} />
        </div>
      </div>
    </section>
  );
};
