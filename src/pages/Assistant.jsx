import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bot, User, Send, ArrowLeft, Video, Sparkles, Play } from 'lucide-react';

export default function Assistant() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      text: 'Karibu Festo na vijana wote wa Muungano X! Mimi ni Copilot wako wa historia na mambo ya sasa ya Jamhuri ya Muungano wa Tanzania. Unaweza kuniuliza kuhusu viongozi wa sasa, serikali, au historia ya taifa letu!',
      videos: []
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // AI Logic iliyoboreshwa kujibu maswali ya Sasa (Current Affairs) na ya Kihistoria kwa usahihi
  const generateAiFlowResponse = (userInput) => {
    const q = userInput.toLowerCase().trim();
    let reply = "";
    let recommendedVideos = [];

    // 1. Swali kuhusu Rais wa Sasa
    if (q.includes('rais') && (q.includes('sasa') || q.includes('tanzania') || q.includes('samia') || q.includes('suluhu'))) {
      reply = "Rais wa sasa wa Jamhuri ya Muungano wa Tanzania ni **Mheshimiwa Dkt. Samia Suluhu Hassan**. Aliyeshika nafasi hiyo tangu tarehe 19 Machi, 2021, na ni Rais wa awamu ya sita (6) na Rais wa kwanza mwanamke nchini Tanzania.";
      recommendedVideos = [
        { title: "Uongozi na Hotuba za Rais Samia", duration: "5:20", id: "v7" }
      ];
    }
    // 2. Swali kuhusu Makamu wa Rais au Waziri Mkuu
    else if (q.includes('makamu')) {
      reply = "Makamu wa Rais wa sasa wa Jamhuri ya Muungano wa Tanzania ni **Mheshimiwa Dkt. Philip Isdor Mpango**.";
    } 
    else if (q.includes('waziri mkuu') || q.includes('majaliwa')) {
      reply = "Waziri Mkuu wa sasa wa Jamhuri ya Muungano wa Tanzania ni **Mheshimiwa Kassim Majaliwa Majaliwa**.";
    }
    // 3. Rais wa Zanzibar
    else if (q.includes('rais wa zanzibar') || q.includes('mwinyi')) {
      reply = "Rais wa sasa wa Serikali ya Mapinduzi ya Zanzibar (SMZ) ni **Mheshimiwa Dkt. Hussein Ali Mwinyi**, ambaye ni Rais wa awamu ya nane (8) ya Zanzibar.";
    }
    // 4. Maswali ya Kihistoria: Muungano
    else if (q.includes('muungano') || q.includes('1964')) {
      reply = "Muungano wa Tanganyika na Zanzibar ulisainiwa rasmi tarehe **26 Aprili, 1964** na waasisi wetu Hayati Mwalimu Julius K. Nyerere na Sheikh Abeid Amani Karume. Huu ni muungano thabiti uliounganisha nchi mbili zilizokuwa huru kuwa taifa moja lenye amani.";
      recommendedVideos = [
        { title: "Historia ya Muungano 1964", duration: "4:32", id: "v1" },
        { title: "Uchambuzi wa Hati za Muungano", duration: "6:14", id: "v2" }
      ];
    } 
    // 5. Maswali ya Kihistoria: Uhuru
    else if (q.includes('uhuru') || q.includes('1961') || q.includes('nyerere')) {
      reply = "Tanganyika ilipata Uhuru wake tarehe **9 Desemba, 1961** kutoka kwa utawala wa kikoloni wa Waingereza, chini ya uongozi wa Mwalimu Julius Kambarage Nyerere ambaye akawa Waziri Mkuu na baadae Rais wa kwanza wa taifa letu.";
      recommendedVideos = [
        { title: "Waraka wa Uhuru 1961", duration: "5:10", id: "v3" },
        { title: "Maisha na Uongozi wa Mwalimu", duration: "8:45", id: "v4" }
      ];
    } 
    // 6. Maswali ya Kihistoria: Mapinduzi ya Zanzibar
    else if (q.includes('mapinduzi') || q.includes('karume')) {
      reply = "Mapinduzi Matukufu ya Zanzibar yalifanyika tarehe **12 Januari, 1964** yakiongozwa na Sheikh Abeid Amani Karume ili kuondoa utawala wa Sultani, na yakajenga msingi imara wa kuelekea Muungano mwezi Aprili mwaka huo huo.";
      recommendedVideos = [
        { title: "Zanzibar Revolution Walkthrough", duration: "7:20", id: "v5" }
      ];
    } 
    // 7. Jibu la jumla kama swali halipo kwenye kumbukumbu
    else {
      reply = `Asante kwa swali lako kuhusu "${userInput}". Kama Muungano X AI, ninafahamu kwa kina muundo wa nchi yetu, katiba, nembo za taifa, na historia ya viongozi wetu. Unaweza kuuliza kwa usahihi kama: 'Rais wa sasa ni nani?', 'Nani alikuwa Rais wa awamu ya pili?', au 'Muungano ulianza lini?' ili nikupe majibu sahihi ya papo kwa papo!`;
    }

    return { reply, recommendedVideos };
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg = { role: 'user', text: input };
    setMessages((prev) => [...prev, userMsg]);
    
    const userQuery = input;
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      try {
        const result = generateAiFlowResponse(userQuery);
        setMessages((prev) => [
          ...prev, 
          { role: 'bot', text: result.reply, videos: result.recommendedVideos }
        ]);
      } catch (error) {
        console.error("React Error Catch:", error);
      }
    }, 900);
  };

  return (
    <div className="flex min-h-screen bg-slate-100 items-start justify-center px-2 py-4 font-sans">
      <div className="w-full max-w-md h-[92vh] bg-white rounded-[24px] border border-slate-200 shadow-2xl flex flex-col overflow-hidden relative">
        
        {/* Top Header */}
        <div className="p-4 bg-gradient-to-r from-blue-700 via-indigo-700 to-emerald-700 text-white flex items-center justify-between shadow-md">
          <button onClick={() => navigate('/home')} className="p-1.5 hover:bg-white/10 rounded-xl transition">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div className="text-center">
            <div className="flex items-center gap-1 justify-center">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" />
              <h1 className="text-sm font-black tracking-wide uppercase">Muungano X Copilot</h1>
            </div>
            <span className="text-[9px] text-emerald-200 font-bold bg-black/20 px-2 py-0.5 rounded-full mt-0.5 inline-block">
              Gemma Engine Live
            </span>
          </div>
          <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></div>
        </div>

        {/* Chat Stream */}
        <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50/70">
          {messages.map((msg, index) => (
            <div key={index} className="space-y-2">
              <div className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`flex gap-2 max-w-[88%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                  
                  {/* Avatars */}
                  <div className={`h-7 w-7 rounded-full flex items-center justify-center shrink-0 shadow-sm ${msg.role === 'user' ? 'bg-blue-600 text-white' : 'bg-emerald-600 text-white'}`}>
                    {msg.role === 'user' ? <User className="h-3.5 w-3.5" /> : <Bot className="h-3.5 w-3.5" />}
                  </div>

                  {/* Text Bubble */}
                  <div className={`rounded-2xl p-3 text-xs font-semibold leading-relaxed shadow-sm ${
                    msg.role === 'user' 
                      ? 'bg-blue-600 text-white rounded-tr-none' 
                      : 'bg-white text-slate-800 border border-slate-200 rounded-tl-none'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              </div>

              {/* Video Recommendations Box (Inatokea TU kama video zipo) */}
              {msg.role === 'bot' && msg.videos && msg.videos.length > 0 && (
                <div className="ml-9 p-3 bg-indigo-50 border border-indigo-100 rounded-2xl space-y-2 shadow-inner animate-fadeIn">
                  <div className="flex items-center gap-1.5 text-[10px] font-black text-indigo-700 uppercase tracking-wider">
                    <Video className="h-3.5 w-3.5 text-indigo-600" />
                    <span>Mada za Video Zinazohusiana:</span>
                  </div>
                  <div className="grid grid-cols-1 gap-1.5">
                    {msg.videos.map((vid) => (
                      <div 
                        key={vid.id}
                        onClick={() => navigate('/shorts')}
                        className="bg-white hover:bg-indigo-100/50 p-2 rounded-xl border border-indigo-200/60 cursor-pointer flex items-center justify-between transition group"
                      >
                        <div className="flex items-center gap-2">
                          <div className="h-6 w-6 rounded-lg bg-indigo-600 flex items-center justify-center text-white group-hover:scale-105 transition">
                            <Play className="h-2.5 w-2.5 fill-white text-white" />
                          </div>
                          <span className="text-[11px] font-bold text-slate-700 group-hover:text-indigo-900">{vid.title}</span>
                        </div>
                        <span className="text-[9px] bg-indigo-100 text-indigo-700 px-1.5 py-0.5 rounded-md font-black">{vid.duration}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}

          {/* Typing Loading State */}
          {isTyping && (
            <div className="flex justify-start gap-2">
              <div className="h-7 w-7 rounded-full bg-emerald-600 flex items-center justify-center text-white">
                <Bot className="h-3.5 w-3.5" />
              </div>
              <div className="bg-white border border-slate-200 rounded-2xl rounded-tl-none px-4 py-2.5 shadow-sm text-xs text-slate-400 font-bold italic animate-pulse">
                Muungano X anatafuta jibu...
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Controls */}
        <div className="p-3 bg-white border-t border-slate-200 flex items-center gap-2 shadow-lg">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Uliza mf: 'Rais wa sasa ni nani?'"
            className="flex-1 bg-slate-50 text-xs font-semibold px-4 py-3 rounded-xl border border-slate-200 outline-none focus:border-indigo-600 focus:bg-white transition"
          />
          <button 
            onClick={handleSend} 
            className="bg-indigo-600 hover:bg-indigo-700 text-white p-3 rounded-xl transition shadow-md flex items-center justify-center active:scale-95"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>

      </div>
    </div>
  );
}