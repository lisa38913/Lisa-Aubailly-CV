import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Mail, Phone, MapPin, Calendar, Briefcase, GraduationCap, 
  Globe, Award, Heart, ChevronRight, ExternalLink, MessageSquare,
  Sparkles, Languages, Terminal, User, FileText
} from 'lucide-react';
import { LISA_RESUME } from './constants';
import { LiveAudio } from './components/LiveAudio';

const SectionHeader: React.FC<{ icon: any, title: string }> = ({ icon: Icon, title }) => (
  <div className="flex items-center gap-3 mb-8 group">
    <div className="p-2 rounded-lg bg-orange-500/10 text-orange-500 group-hover:bg-orange-500 group-hover:text-black transition-all duration-300">
      <Icon className="w-5 h-5" />
    </div>
    <h2 className="text-2xl font-semibold tracking-tight text-white">{title}</h2>
    <div className="flex-1 h-[1px] bg-zinc-800" />
  </div>
);

const ExperienceCard: React.FC<{ exp: typeof LISA_RESUME.experience[0] }> = ({ exp }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="relative pl-8 pb-12 last:pb-0 border-l border-zinc-800"
  >
    <div className="absolute left-[-5px] top-0 w-[9px] h-[9px] rounded-full bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.5)]" />
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
      <div>
        <h3 className="text-xl font-medium text-white">{exp.role}</h3>
        <p className="text-orange-500 font-medium tracking-wide uppercase text-xs mt-1">{exp.company}</p>
      </div>
      <div className="text-right">
        <p className="text-zinc-400 text-sm font-mono">{exp.period}</p>
        <p className="text-zinc-500 text-xs flex items-center justify-end gap-1 mt-1">
          <MapPin className="w-3 h-3" /> {exp.location}
        </p>
      </div>
    </div>
    <ul className="space-y-3">
      {exp.tasks.map((task, i) => (
        <li key={i} className="text-zinc-400 text-sm leading-relaxed flex gap-3">
          <ChevronRight className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
          {task}
        </li>
      ))}
    </ul>
  </motion.div>
);

export default function App() {
  const [activeTab, setActiveTab] = useState<'resume' | 'chat'>('resume');
  const [transcript, setTranscript] = useState<{ text: string, isUser: boolean }[]>([]);

  const handleTranscript = (text: string, isUser: boolean) => {
    setTranscript(prev => [...prev.slice(-10), { text, isUser }]);
  };

  return (
    <div className="min-h-screen bg-black text-zinc-300 font-sans selection:bg-orange-500 selection:text-black">
      {/* Sidebar / Rail Navigation */}
      <nav className="fixed left-0 top-0 bottom-0 w-16 border-r border-zinc-800 flex flex-col items-center py-8 gap-8 z-50 bg-black/50 backdrop-blur-xl">
        <div className="w-10 h-10 rounded-xl bg-orange-500 flex items-center justify-center text-black font-bold text-xl shadow-[0_0_20px_rgba(249,115,22,0.3)]">
          LA
        </div>
        <div className="flex-1 flex flex-col gap-4">
          <button 
            onClick={() => setActiveTab('resume')}
            className={`p-3 rounded-xl transition-all ${activeTab === 'resume' ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
          >
            <FileText className="w-6 h-6" />
          </button>
          <button 
            onClick={() => setActiveTab('chat')}
            className={`p-3 rounded-xl transition-all ${activeTab === 'chat' ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
          >
            <MessageSquare className="w-6 h-6" />
          </button>
        </div>
        <div className="flex flex-col gap-4 text-zinc-500">
          <Languages className="w-5 h-5" />
          <div className="w-[1px] h-8 bg-zinc-800 mx-auto" />
          <span className="text-[10px] font-bold tracking-widest uppercase rotate-180 [writing-mode:vertical-lr]">Esteban v1.0</span>
        </div>
      </nav>

      <main className="pl-16 grid grid-cols-1 lg:grid-cols-2 h-screen overflow-hidden">
        {/* Left Column: Resume Content */}
        <section className="h-full overflow-y-auto p-8 md:p-16 border-r border-zinc-800 custom-scrollbar">
          <header className="mb-20">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex flex-col md:flex-row md:items-end justify-between gap-8"
            >
              <div>
                <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-white mb-4">
                  LISA<br />AUBAILLY
                </h1>
                <p className="text-xl text-orange-500 font-medium tracking-widest uppercase">
                  {LISA_RESUME.title}
                </p>
              </div>
              <div className="flex flex-col gap-3 text-sm font-mono text-zinc-400">
                <a href={`mailto:${LISA_RESUME.contact.email}`} className="flex items-center gap-2 hover:text-white transition-colors">
                  <Mail className="w-4 h-4" /> {LISA_RESUME.contact.email}
                </a>
                <a href={`tel:${LISA_RESUME.contact.phone}`} className="flex items-center gap-2 hover:text-white transition-colors">
                  <Phone className="w-4 h-4" /> {LISA_RESUME.contact.phone}
                </a>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" /> {LISA_RESUME.contact.location}
                </div>
              </div>
            </motion.div>
          </header>

          <div className="space-y-24">
            {/* Experience */}
            <section>
              <SectionHeader icon={Briefcase} title="Expériences" />
              <div className="space-y-4">
                {LISA_RESUME.experience.map((exp, i) => (
                  <ExperienceCard key={i} exp={exp} />
                ))}
              </div>
            </section>

            {/* Education */}
            <section>
              <SectionHeader icon={GraduationCap} title="Formations" />
              <div className="grid gap-8">
                {LISA_RESUME.education.map((edu, i) => (
                  <div key={i} className="group">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-medium text-white group-hover:text-orange-500 transition-colors">{edu.degree}</h3>
                      <span className="text-zinc-500 font-mono text-xs">{edu.period}</span>
                    </div>
                    <p className="text-zinc-400 text-sm">{edu.school}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Skills */}
            <section className="grid md:grid-cols-2 gap-16">
              <div>
                <SectionHeader icon={Terminal} title="Compétences" />
                <div className="flex flex-wrap gap-2">
                  {LISA_RESUME.skills.it.map((skill, i) => (
                    <span key={i} className="px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs text-zinc-300">
                      {skill.name} <span className="text-zinc-600 ml-1">• {skill.level}</span>
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <SectionHeader icon={Languages} title="Langues" />
                <div className="space-y-4">
                  {LISA_RESUME.skills.languages.map((lang, i) => (
                    <div key={i}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-white font-medium">{lang.name}</span>
                        <span className="text-orange-500">{lang.level}</span>
                      </div>
                      <div className="h-1 bg-zinc-900 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: lang.level === 'Native' ? '100%' : '85%' }}
                          className="h-full bg-orange-500"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* International */}
            <section>
              <SectionHeader icon={Globe} title="International" />
              <div className="grid gap-6">
                {LISA_RESUME.international.map((item, i) => (
                  <div key={i} className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800">
                    <p className="text-white font-medium mb-1">{item.project}</p>
                    <p className="text-zinc-500 text-xs uppercase tracking-widest">
                      {item.location ? `${item.location} • ` : ''}{item.date}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <footer className="mt-32 pt-16 border-t border-zinc-800 text-center text-zinc-600 text-sm">
            <p>© 2026 Lisa Aubailly • Built with Esteban AI</p>
          </footer>
        </section>

        {/* Right Column: Esteban AI Interface */}
        <section className="h-full bg-zinc-950 flex flex-col items-center justify-center p-8 relative overflow-hidden">
          {/* Atmospheric Background */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500/10 blur-[120px] rounded-full" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/5 blur-[120px] rounded-full" />
          </div>

          <div className="w-full max-w-md relative z-10">
            <div className="text-center mb-12">
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-500 text-[10px] uppercase tracking-widest font-bold mb-4"
              >
                <Sparkles className="w-3 h-3" /> AI Assistant Active
              </motion.div>
              <h2 className="text-4xl font-bold text-white tracking-tight mb-2">I am Esteban</h2>
              <p className="text-zinc-500 text-sm">
                Salut, je suis Esteban, que voulez-vous savoir sur Lisa ?
              </p>
            </div>

            <LiveAudio onTranscript={handleTranscript} />

            <div className="mt-12 space-y-4">
              <h4 className="text-[10px] uppercase tracking-widest font-bold text-zinc-600 text-center">Recent Interaction</h4>
              <div className="h-48 overflow-y-auto custom-scrollbar space-y-4 p-4 rounded-2xl bg-black/40 border border-zinc-900 backdrop-blur-sm">
                <AnimatePresence mode="popLayout">
                  {transcript.length === 0 ? (
                    <div className="h-full flex items-center justify-center text-zinc-700 text-xs italic">
                      No voice activity yet...
                    </div>
                  ) : (
                    transcript.map((t, i) => (
                      <motion.div 
                        key={i}
                        initial={{ opacity: 0, x: t.isUser ? 10 : -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className={`flex flex-col ${t.isUser ? 'items-end' : 'items-start'}`}
                      >
                        <span className="text-[8px] uppercase tracking-widest text-zinc-600 mb-1">
                          {t.isUser ? 'You' : 'Esteban'}
                        </span>
                        <div className={`px-3 py-2 rounded-xl text-xs max-w-[80%] ${
                          t.isUser ? 'bg-orange-500 text-black' : 'bg-zinc-800 text-zinc-300'
                        }`}>
                          {t.text}
                        </div>
                      </motion.div>
                    ))
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-zinc-900/50 border border-zinc-800 text-[10px] text-zinc-500">
                <p className="font-bold text-zinc-400 mb-1 uppercase">Capabilities</p>
                <ul className="space-y-1">
                  <li>• Real-time Voice</li>
                  <li>• Bilingual Support</li>
                  <li>• Career Analysis</li>
                </ul>
              </div>
              <div className="p-3 rounded-xl bg-zinc-900/50 border border-zinc-800 text-[10px] text-zinc-500">
                <p className="font-bold text-zinc-400 mb-1 uppercase">Status</p>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                  <span>Online & Ready</span>
                </div>
                <p className="mt-1">Latency: ~200ms</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <style dangerouslySetInnerHTML={{ __html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #27272a;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #3f3f46;
        }
      `}} />
    </div>
  );
}

