import { useState, useRef, useEffect, useCallback } from "react";
import { MessageCircle, X, Send, Mic, MicOff, Bot, User, Volume2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface Message {
  id: number;
  role: "user" | "assistant";
  content: string;
  typing?: boolean;
}

const responses: Record<string, { text: string; navigate?: string }> = {
  traffic: { text: "🚗 Current traffic level is Medium at 55% congestion. The best route is MG Road → Cyber Hub with only 35% congestion. Best time to travel is 3–5 PM. Want me to open the detailed view?", navigate: "/traffic" },
  air: { text: "🌫️ The current AQI is 180 (Poor). PM2.5 is at 85 µg/m³. I recommend staying indoors and using air purifiers. Shall I show you the detailed trends?", navigate: "/air-quality" },
  pass: { text: "🚇 Your Monthly Metro Pass expires in 2 days! You've taken 47 trips and saved ₹1,240 this month. I'd suggest renewing soon.", navigate: "/metro-pass" },
  metro: { text: "🚇 Your metro pass is expiring in 2 days. You can renew it from the Metro Pass page. Want me to take you there?", navigate: "/metro-pass" },
  ev: { text: "⚡ There are 8 EV stations nearby with 3 slots available. The closest is Sector 7 EV Hub (1.2 km). I can show you the map!", navigate: "/ev-charging" },
  charging: { text: "⚡ Looking for EV charging? There are 5 stations with available slots near you. The cheapest is Solar Park Charger at ₹6/kWh.", navigate: "/ev-charging" },
  hello: { text: "👋 Hello Monika! I'm your AI City Assistant. Ask me about traffic, air quality, metro pass, or EV stations!" },
  hey: { text: "👋 Hi there! How can I help you today? I can assist with traffic updates, air quality, your metro pass, or finding EV stations." },
  help: { text: "I can help you with:\n• **Traffic** – routes & congestion\n• **Air quality** – AQI & health tips\n• **Metro pass** – status & renewal\n• **EV charging** – nearby stations\n\nJust ask or say 'Hey CitySync'!" },
  predict: { text: "🔮 Based on current patterns:\n• Traffic will surge 40% at 6 PM\n• AQI may worsen to 220 in 2 hours\n• Best travel window: 3–5 PM" },
  weather: { text: "☁️ Currently 28°C and partly cloudy. Humidity at 65%. No rain expected today." },
  route: { text: "🗺️ The best route right now is MG Road → Cyber Hub with 35% congestion, taking about 18 minutes for 12 km.", navigate: "/traffic" },
};

const getResponse = (input: string): { text: string; navigate?: string } => {
  const lower = input.toLowerCase();
  // Remove "hey citysync" prefix if present
  const cleaned = lower.replace(/hey\s*city\s*sync\s*/i, "").trim();
  const searchStr = cleaned || lower;
  
  for (const [key, value] of Object.entries(responses)) {
    if (searchStr.includes(key)) return value;
  }
  return { text: "I can help with traffic, air quality, metro pass, and EV charging. Try asking about any of these topics!" };
};

const AIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: 0, role: "assistant", content: '👋 Hi Monika! I\'m your AI City Assistant. Say **"Hey CitySync"** or type to get started!' },
  ]);
  const [input, setInput] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [isWakeListening, setIsWakeListening] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);
  const wakeRecognitionRef = useRef<any>(null);
  const navigate = useNavigate();

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Wake word listener
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    const startWakeListener = () => {
      const recognition = new SpeechRecognition();
      wakeRecognitionRef.current = recognition;
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = "en-US";

      recognition.onresult = (event: any) => {
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript.toLowerCase();
          if (transcript.includes("hey city") || transcript.includes("hey citysync") || transcript.includes("a city sync")) {
            setIsOpen(true);
            setIsWakeListening(true);
            // Get the full command after wake word
            if (event.results[i].isFinal) {
              const command = transcript.replace(/hey\s*city\s*sync?/i, "").trim();
              if (command.length > 2) {
                processVoiceCommand(command);
              } else {
                // Start listening for follow-up
                speakResponse("Yes, I'm listening. How can I help?");
              }
            }
          }
        }
      };

      recognition.onerror = () => {
        setTimeout(startWakeListener, 1000);
      };

      recognition.onend = () => {
        setTimeout(startWakeListener, 500);
      };

      try {
        recognition.start();
      } catch (e) {
        // Already started
      }
    };

    startWakeListener();

    return () => {
      wakeRecognitionRef.current?.stop();
    };
  }, []);

  const speakResponse = useCallback((text: string) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const clean = text.replace(/[*#🚗🌫️⚡🚇👋🔮☁️🗺️•\n]/g, " ").replace(/\s+/g, " ").trim();
      const utterance = new SpeechSynthesisUtterance(clean);
      utterance.rate = 1;
      utterance.pitch = 1;
      utterance.volume = 0.8;
      window.speechSynthesis.speak(utterance);
    }
  }, []);

  const processVoiceCommand = useCallback((command: string) => {
    setMessages((prev) => [...prev, { id: Date.now(), role: "user", content: command }]);
    const response = getResponse(command);
    setTimeout(() => {
      addTypingMessage(response.text);
      speakResponse(response.text);
      if (response.navigate) {
        setTimeout(() => navigate(response.navigate!), 2000);
      }
    }, 500);
  }, [navigate, speakResponse]);

  const addTypingMessage = useCallback((content: string) => {
    const id = Date.now() + Math.random();
    setMessages((prev) => [...prev, { id, role: "assistant", content: "", typing: true }]);
    let i = 0;
    const interval = setInterval(() => {
      i += 3;
      if (i >= content.length) {
        clearInterval(interval);
        setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, content, typing: false } : m)));
      } else {
        setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, content: content.slice(0, i) } : m)));
      }
    }, 15);
  }, []);

  const handleSend = useCallback(() => {
    const trimmed = input.trim();
    if (!trimmed) return;
    setMessages((prev) => [...prev, { id: Date.now(), role: "user", content: trimmed }]);
    setInput("");
    const response = getResponse(trimmed);
    setTimeout(() => {
      addTypingMessage(response.text);
      if (response.navigate) {
        setTimeout(() => navigate(response.navigate!), 2500);
      }
    }, 500);
  }, [input, addTypingMessage, navigate]);

  const handleVoice = useCallback(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      addTypingMessage("Voice input is not supported in this browser. Try Chrome or Edge.");
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognitionRef.current = recognition;
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = "en-US";

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      processVoiceCommand(transcript);
      setIsListening(false);
    };

    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
    recognition.start();
    setIsListening(true);
  }, [isListening, processVoiceCommand]);

  return (
    <>
      {/* Wake Word Indicator */}
      {!isOpen && (
        <div className="fixed bottom-24 right-6 z-40 flex items-center gap-2 px-3 py-2 rounded-xl bg-card shadow-soft border border-border/50 animate-fade-in">
          <Volume2 className="w-3.5 h-3.5 text-primary animate-pulse-soft" />
          <span className="text-[11px] text-muted-foreground">Say <span className="font-medium text-foreground">"Hey CitySync"</span></span>
        </div>
      )}

      {/* FAB */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-2xl bg-primary text-primary-foreground shadow-elevated hover:shadow-lg transition-all duration-300 flex items-center justify-center hover:scale-105 active:scale-95"
        >
          <MessageCircle className="w-6 h-6" />
        </button>
      )}

      {/* Chat Panel */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-[360px] h-[520px] bg-card rounded-2xl shadow-elevated border border-border flex flex-col animate-scale-in overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-primary/5">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <Bot className="w-4 h-4 text-primary" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">AI City Assistant</p>
                <p className="text-[10px] text-muted-foreground">Voice enabled · Always listening</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="p-1.5 rounded-lg hover:bg-muted transition-colors">
              <X className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex gap-2 ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                {msg.role === "assistant" && (
                  <div className="w-6 h-6 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                    <Bot className="w-3 h-3 text-primary" />
                  </div>
                )}
                <div className={`max-w-[75%] px-3 py-2 rounded-xl text-sm leading-relaxed ${
                  msg.role === "user"
                    ? "bg-primary text-primary-foreground rounded-br-md"
                    : "bg-muted text-foreground rounded-bl-md"
                } ${msg.typing ? "typing-cursor" : ""}`}>
                  {msg.content}
                </div>
                {msg.role === "user" && (
                  <div className="w-6 h-6 rounded-md bg-pastel-lavender flex items-center justify-center flex-shrink-0 mt-1">
                    <User className="w-3 h-3 text-accent-foreground" />
                  </div>
                )}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-3 border-t border-border">
            <div className="flex items-center gap-2">
              <button
                onClick={handleVoice}
                className={`p-2.5 rounded-xl transition-colors ${
                  isListening ? "bg-status-danger/10 text-status-danger animate-pulse-soft" : "bg-muted text-muted-foreground hover:bg-secondary"
                }`}
              >
                {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </button>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder={isListening ? "Listening..." : 'Try "traffic" or "air quality"'}
                className="flex-1 bg-muted rounded-xl px-3 py-2.5 text-sm outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-primary/20 transition-all"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim()}
                className="p-2.5 rounded-xl bg-primary text-primary-foreground disabled:opacity-40 hover:bg-primary/90 transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AIAssistant;
