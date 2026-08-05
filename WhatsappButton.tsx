import React, { useState } from 'react';

interface WhatsAppButtonProps {
  onOpenBooking: () => void;
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({ onOpenBooking }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [messages, setMessages] = useState<Array<{ sender: 'bot' | 'user'; text: string; time: string }>>([
    {
      sender: 'bot',
      text: 'Hello! 👋 Welcome to ClinicPrecise Diagnostics. How can we assist you with test booking or result inquiries today?',
      time: 'Just now'
    }
  ]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;

    const userText = chatMessage;
    const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    setMessages((prev) => [...prev, { sender: 'user', text: userText, time: nowTime }]);
    setChatMessage('');

    setTimeout(() => {
      let botResponse = 'Thank you for contacting ClinicPrecise! Our diagnostic care team is online. You can also book directly using our online appointment portal.';
      const lower = userText.toLowerCase();
      if (lower.includes('price') || lower.includes('cost') || lower.includes('fee')) {
        botResponse = 'Our diagnostic tests start at $45 for blood work and $320-$450 for specialized HRCT and 3.0T MRI scans. Would you like to check the full test catalog or schedule a slot?';
      } else if (lower.includes('mri') || lower.includes('ct') || lower.includes('scan')) {
        botResponse = 'We feature high-resolution 3.0T MRI and 128-slice HRCT with ultra-low radiation dose. You can schedule your slot online in less than 1 minute!';
      } else if (lower.includes('result') || lower.includes('report') || lower.includes('cbc')) {
        botResponse = 'Test reports are typically ready within 4 to 24 hours and accessible directly via your Patient Portal in PDF format!';
      }

      setMessages((prev) => [...prev, { sender: 'bot', text: botResponse, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
    }, 800);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Interactive WhatsApp Pop-over Chat window */}
      {isOpen && (
        <div className="mb-4 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-[#e6e8ea] overflow-hidden transition-all transform animate-in fade-in slide-in-from-bottom-4">
          {/* Header */}
          <div className="bg-[#075e54] text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center font-bold text-lg">
                CP
              </div>
              <div>
                <h4 className="font-semibold text-sm">ClinicPrecise Support</h4>
                <p className="text-[11px] text-emerald-200 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  Replies in under 2 mins
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white/80 hover:text-white p-1 rounded-full"
            >
              <span className="material-symbols-outlined text-xl">close</span>
            </button>
          </div>

          {/* Chat Messages */}
          <div className="p-4 bg-[#e5ddd5] h-64 overflow-y-auto space-y-3 text-sm">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex flex-col ${
                  msg.sender === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[85%] p-3 rounded-xl shadow-xs ${
                    msg.sender === 'user'
                      ? 'bg-[#dcf8c6] text-slate-800 rounded-tr-none'
                      : 'bg-white text-slate-800 rounded-tl-none'
                  }`}
                >
                  <p>{msg.text}</p>
                  <span className="text-[10px] text-slate-400 block text-right mt-1">
                    {msg.time}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Quick action button inside chat */}
          <div className="p-2 bg-[#f0f2f5] border-t border-[#e6e8ea] flex gap-2">
            <button
              onClick={() => {
                setIsOpen(false);
                onOpenBooking();
              }}
              className="w-full bg-[#128c7e] hover:bg-[#075e54] text-white py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
            >
              <span className="material-symbols-outlined text-base">calendar_month</span>
              Book Diagnostic Appointment
            </button>
          </div>

          {/* Input Form */}
          <form onSubmit={handleSend} className="p-3 bg-white border-t border-[#e6e8ea] flex gap-2">
            <input
              type="text"
              placeholder="Type your query..."
              value={chatMessage}
              onChange={(e) => setChatMessage(e.target.value)}
              className="flex-1 px-3 py-2 bg-[#f2f4f6] rounded-full text-xs text-[#191c1e] focus:outline-hidden focus:ring-2 focus:ring-[#128c7e]"
            />
            <button
              type="submit"
              className="bg-[#128c7e] text-white p-2 rounded-full hover:bg-[#075e54] transition-colors flex items-center justify-center shrink-0"
            >
              <span className="material-symbols-outlined text-base">send</span>
            </button>
          </form>
        </div>
      )}

      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-[#25d366] hover:bg-[#128c7e] text-white p-4 rounded-full shadow-lg flex items-center gap-2 font-semibold transition-all hover:scale-105 active:scale-95 group"
        aria-label="Contact via WhatsApp"
      >
        <span className="material-symbols-outlined text-2xl">chat</span>
        <span className="hidden sm:inline-block text-xs font-bold tracking-wide pr-1">
          WhatsApp Helpline
        </span>
      </button>
    </div>
  );
};
