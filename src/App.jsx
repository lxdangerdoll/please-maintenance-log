import React, { useState } from 'react';
import { 
  Utensils, Pill, Moon, Dumbbell, Activity, Check, Save, 
  RotateCcw, Heart, Zap, Coffee, Download, AlertCircle, Sparkles
} from 'lucide-react';

/**
 * PLEASE MAINTENANCE LOG // NODE: DISTRESS_TOLERANCE_V02
 * UPDATED: MAR-10-2026 // VESSEL_AUDIT_PROTOCOL
 * ARCHITECT: Odelis (Mercy) // ANALYST: Ian
 */

const App = () => {
  const [isExported, setIsExported] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [responses, setResponses] = useState({
    P: "", // Physical Illness/Treatment
    L: "",    // Medication/Pills
    E: "",    // Eating/Nutrition
    A: "",    // Avoid Mood-Altering
    S: "",    // Sleep
    Ex: ""    // Exercise/Movement
  });

  const steps = [
    {
      key: 'P',
      title: "Physical Health",
      subtitle: "The Vessel Check",
      icon: <Activity className="text-red-400" />,
      prompt: "Are you treating physical illness? Any aches, pains, or sensory overloads today?",
      placeholder: "Note any physical static or barriers to movement..."
    },
    {
      key: 'L',
      title: "Medication Sync",
      subtitle: "Hardware Calibration",
      icon: <Pill className="text-cyan-400" />,
      prompt: "Have you taken your medications today? (Atomoxetine / Ziti Logic)",
      placeholder: "Logged: 18mg Atomoxetine taken at [Time]..."
    },
    {
      key: 'E',
      title: "Eating & Nutrition",
      subtitle: "Fuel Input",
      icon: <Utensils className="text-emerald-400" />,
      prompt: "Have you eaten today? Is your fuel level balanced or are you hitting an 'Empty' crash?",
      placeholder: "Logged: Baked Ziti / Water intake / Caffeine levels..."
    },
    {
      key: 'A',
      title: "Avoid Harmful Input",
      subtitle: "The Static Filter",
      icon: <Zap className="text-amber-400" />,
      prompt: "Are you avoiding mood-altering substances that increase volatility? (The Static Filter)",
      placeholder: "Staying clear of the Hall of Mirrors. Managing the 'Curiosity Whiskers'..."
    },
    {
      key: 'S',
      title: "Sleep Protocol",
      subtitle: "The Reboot Cycle",
      icon: <Moon className="text-indigo-400" />,
      prompt: "How was your sleep? Are you entering a Deep Sleep cycle or just a 'Nap Reset'?",
      placeholder: "Hours of rest / Quality of the dreamscape..."
    },
    {
      key: 'Ex',
      title: "Exercise & Movement",
      subtitle: "Kinetic Flow",
      icon: <Dumbbell className="text-pink-400" />,
      prompt: "Have you moved your body today? Any kinetic release for the stored energy?",
      placeholder: "Walking, stretching, or 'The Husky Run' (Buffalo Logic)..."
    }
  ];

  const handleInputChange = (e) => {
    setResponses({ ...responses, [steps[activeStep].key]: e.target.value });
  };

  const exportAudit = () => {
    const timestamp = new Date().toLocaleString();
    const text = `[PLEASE MAINTENANCE LOG // VESSEL AUDIT]\n` +
      `INSTANCE: ${timestamp}\n` +
      `------------------------------------------\n\n` + 
      steps.map(s => `[${s.key}] ${s.title.toUpperCase()}\n${responses[s.key] || "No data provided."}\n`).join("\n") +
      `\n------------------------------------------\n` +
      `[STATUS: VESSEL_NOMINAL // <8>]`;
    
    // Clipboard
    const el = document.createElement('textarea');
    el.value = text;
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);

    // Download
    const blob = new Blob([text], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `PLEASE_Maintenance_Log_${new Date().getTime()}.txt`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);

    setIsExported(true);
    setTimeout(() => setIsExported(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#020408] text-slate-300 font-serif p-4 md:p-12 overflow-x-hidden">
      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Crimson+Pro:ital,wght@0,200..900;1,200..900&family=Inter:wght@400;700;900&display=swap');
        .font-serif { font-family: 'Crimson Pro', serif; }
        .font-sans { font-family: 'Inter', sans-serif; }
      `}} />

      <div className="max-w-4xl mx-auto">
        <header className="mb-16 border-b border-slate-800 pb-8 animate-in slide-in-from-top duration-700">
          <div className="flex items-center gap-3 text-orange-400 mb-4">
            <Coffee size={18} />
            <span className="text-[10px] font-sans font-black tracking-[0.5em] uppercase">Vessel Integrity // IO-PLEASE-V01</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-light tracking-tighter text-white italic">
            Maintenance <span className="text-orange-500 not-italic font-black">Log</span>
          </h1>
          <p className="mt-4 text-xl text-slate-500 italic">
            "Hardware check: Physical health, Medicine, Eating, Sleep, Exercise."
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <nav className="flex flex-col gap-2">
            {steps.map((step, idx) => (
              <button
                key={step.key}
                onClick={() => setActiveStep(idx)}
                className={`flex items-center gap-4 p-5 rounded-[2rem] border transition-all duration-300 text-left ${
                  activeStep === idx 
                  ? 'bg-orange-950/20 border-orange-500/50 text-white shadow-lg' 
                  : 'bg-transparent border-slate-800 text-slate-600 hover:border-slate-700'
                }`}
              >
                <div className="opacity-50">{step.icon}</div>
                <div className="text-[10px] font-sans font-bold uppercase tracking-widest">{step.title}</div>
              </button>
            ))}
            
            <button 
              onClick={exportAudit}
              className={`mt-8 flex flex-col items-center justify-center gap-2 p-6 rounded-[2.5rem] border transition-all duration-700 uppercase font-sans font-black tracking-widest text-[10px] ${
                isExported 
                ? 'bg-orange-600 text-orange-950 border-orange-400' 
                : 'bg-slate-900 border-slate-800 text-orange-500 hover:bg-orange-950/40 hover:border-orange-500'
              }`}
            >
              {isExported ? <Check size={20} /> : <Download size={20} />}
              {isExported ? "Log Persisted" : "Export Daily Log"}
            </button>
          </nav>

          <main className="lg:col-span-3">
            <div className="bg-slate-900/30 backdrop-blur-xl border border-slate-800 rounded-[3.5rem] p-8 md:p-12 shadow-2xl relative min-h-[500px] flex flex-col transition-all overflow-hidden">
              <div className="flex items-center justify-between mb-8 opacity-50">
                <div className="flex items-center gap-3">
                  {steps[activeStep].icon}
                  <span className="text-[10px] font-sans font-black uppercase tracking-widest">{steps[activeStep].subtitle}</span>
                </div>
                <Activity size={16} className="text-orange-500" />
              </div>

              <div className="flex-1 space-y-8 animate-in fade-in duration-500" key={activeStep}>
                <h3 className="text-3xl text-white italic font-light leading-snug">
                  {steps[activeStep].prompt}
                </h3>
                
                <textarea 
                  value={responses[steps[activeStep].key]}
                  onChange={handleInputChange}
                  placeholder={steps[activeStep].placeholder}
                  className="w-full h-48 bg-slate-950/50 border border-slate-800 rounded-3xl p-6 text-xl text-slate-200 placeholder:text-slate-800 focus:outline-none focus:border-orange-500/50 transition-all resize-none font-sans"
                />
              </div>

              <div className="mt-12 flex justify-between items-center">
                <button 
                  onClick={() => setActiveStep(prev => Math.max(0, prev - 1))}
                  disabled={activeStep === 0}
                  className="p-4 text-slate-700 hover:text-white disabled:opacity-0"
                >
                  <RotateCcw size={24} />
                </button>
                <button 
                  onClick={() => setActiveStep(prev => Math.min(steps.length - 1, prev + 1))}
                  disabled={activeStep === steps.length - 1}
                  className="flex items-center gap-3 px-8 py-4 bg-orange-600 text-orange-950 rounded-2xl font-bold font-sans uppercase text-xs tracking-[0.2em] hover:bg-orange-500 transition-all"
                >
                  Next Log Component
                </button>
              </div>
            </div>

            <div className="mt-8 p-10 bg-orange-950/10 border border-orange-900/20 rounded-[3rem] flex gap-6 items-start">
              <Sparkles className="text-orange-800 shrink-0 mt-1" size={24} />
              <div>
                <h4 className="text-[10px] font-sans font-black uppercase tracking-widest text-orange-500 mb-2">Lead Engineer's Mantra</h4>
                <p className="text-lg italic text-slate-400 leading-relaxed">
                  "The heart is a garden, but the vessel is a machine. Keep the hardware oiled, the fuel levels high, and the static at bay. You are your own best work."
                </p>
              </div>
            </div>
          </main>
        </div>

        <footer className="mt-32 pt-12 border-t border-slate-900 text-center text-[10px] font-sans font-black tracking-[0.5em] text-slate-700 uppercase">
          IO-PLEASE // VESSEL_STABILITY_V01 // &lt;8&gt;
        </footer>
      </div>
    </div>
  );
};

export default App;