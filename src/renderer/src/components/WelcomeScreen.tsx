import React from 'react'
import { useEditorStore } from '../store/editorStore'
import { templates } from '../data/templates'
import { Button } from './ui/Button'
import { Sparkles, BookOpen, ArrowRight, LogIn, Gift, ShieldCheck, Github } from 'lucide-react'

const GITHUB_URL = 'https://github.com/vleasy'

const iconMap: Record<string, React.ReactNode> = {
  'log-in': <LogIn className="w-5 h-5" />,
  'gift': <Gift className="w-5 h-5" />,
  'shield-check': <ShieldCheck className="w-5 h-5" />
}

const difficultyColors: Record<string, string> = {
  easy: 'text-green-400 bg-green-500/10 border-green-500/20',
  medium: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20',
  hard: 'text-red-400 bg-red-500/10 border-red-500/20'
}

const difficultyLabels: Record<string, string> = { easy: 'Easy', medium: 'Medium', hard: 'Hard' }

export function WelcomeScreen() {
  const { loadTemplate, clearProject, setWelcomeScreen } = useEditorStore()

  return (
    <div className="h-screen flex flex-col items-center justify-center bg-[#0A0F1E] p-8">
      <div className="max-w-3xl w-full space-y-10">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-3 glass rounded-2xl px-5 py-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#F59E0B] to-[#22C55E] flex items-center justify-center shadow-lg shadow-amber-500/20">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="text-lg font-semibold text-[#F1F5F9]">Skript Constructor</span>
          </div>
          <h1 className="text-3xl font-bold text-[#F1F5F9] mt-4">
            Build Skripts visually, <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F59E0B] to-[#22C55E]">no coding needed</span>
          </h1>
          <p className="text-[#94A3B8] text-base max-w-lg mx-auto">
            Drag and drop blocks to create Minecraft Skript scripts. Connect events with actions, add conditions and variables — generate ready-to-use .sk files.
          </p>
        </div>
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-[#94A3B8] text-sm font-medium">
            <BookOpen className="w-4 h-4" /><span>Choose a template to start:</span>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {templates.map((tpl) => (
              <button key={tpl.id} onClick={() => loadTemplate(tpl.nodes, tpl.edges)}
                className="glass rounded-2xl p-6 text-left hover:bg-[rgba(245,158,11,0.08)] transition-all duration-200 group border border-white/5 hover:border-[#F59E0B]/30 animate-scale-in">
                <div className="flex items-start justify-between mb-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${tpl.difficulty === 'easy' ? 'bg-amber-500/20 text-amber-400' : tpl.difficulty === 'medium' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                    {iconMap[tpl.icon] || <Gift className="w-5 h-5" />}
                  </div>
                  <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full border ${difficultyColors[tpl.difficulty]}`}>{difficultyLabels[tpl.difficulty]}</span>
                </div>
                <h3 className="font-semibold text-lg text-[#F1F5F9] mb-1">{tpl.name}</h3>
                <p className="text-sm text-[#94A3B8] mb-3">{tpl.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#64748B] font-mono">{tpl.nodes.length} blocks</span>
                  <span className="text-[#F59E0B] opacity-0 group-hover:opacity-100 transition-opacity"><ArrowRight className="w-4 h-4" /></span>
                </div>
              </button>
            ))}
          </div>
        </div>
        <div className="text-center">
          <Button variant="ghost" size="lg" icon={<Sparkles className="w-4 h-4" />}
            onClick={() => { clearProject(); setWelcomeScreen(false) }}
            className="text-[#64748B] hover:text-[#F59E0B] transition-colors">Start from scratch</Button>
        </div>
      </div>
      <button onClick={() => window.open(GITHUB_URL, '_blank')}
        className="fixed bottom-4 left-4 flex items-center gap-1.5 px-3 py-1.5 rounded-lg glass text-[#64748B] hover:text-[#F59E0B] text-[11px] transition-all hover:border-[#F59E0B]/30" title="Open GitHub">
        <Github className="w-3.5 h-3.5" /><span>GitHub</span>
      </button>
    </div>
  )
}
