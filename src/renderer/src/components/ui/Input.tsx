import React from 'react'

interface InputProps {
  label?: string
  type?: string
  placeholder?: string
  value?: any
  onChange?: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void
  options?: { label: string; value: string }[]
}

export function Input({ label, type = 'text', placeholder, value, onChange }: InputProps) {
  return (
    <div className="space-y-1">
      {label && <label className="text-[10px] text-[#64748B] font-medium uppercase tracking-wider">{label}</label>}
      {type === 'textarea' ? (
        <textarea
          className="w-full bg-[#1E293B]/60 border border-white/10 rounded-lg px-3 py-2 text-xs text-[#F1F5F9] placeholder-[#64748B] outline-none focus:border-[#F59E0B]/40 transition-all min-h-[60px] resize-y font-mono"
          placeholder={placeholder}
          value={value ?? ''}
          onChange={onChange}
        />
      ) : (
        <input
          type={type}
          className="w-full bg-[#1E293B]/60 border border-white/10 rounded-lg px-3 py-2 text-xs text-[#F1F5F9] placeholder-[#64748B] outline-none focus:border-[#F59E0B]/40 transition-all"
          placeholder={placeholder}
          value={value ?? ''}
          onChange={onChange}
        />
      )}
    </div>
  )
}

export function Select({ label, options, value, onChange }: InputProps) {
  return (
    <div className="space-y-1">
      {label && <label className="text-[10px] text-[#64748B] font-medium uppercase tracking-wider">{label}</label>}
      <select
        className="w-full bg-[#1E293B]/60 border border-white/10 rounded-lg px-3 py-2 text-xs text-[#F1F5F9] outline-none focus:border-[#F59E0B]/40 transition-all appearance-none cursor-pointer"
        value={value ?? ''}
        onChange={onChange}
      >
        {(options || []).map((opt) => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
    </div>
  )
}

export function Toggle({ label, checked, onChange }: { label?: string; checked?: boolean; onChange?: (checked: boolean) => void }) {
  return (
    <div className="flex items-center justify-between">
      {label && <label className="text-[10px] text-[#64748B] font-medium uppercase tracking-wider">{label}</label>}
      <button
        className={`w-8 h-4 rounded-full transition-all duration-200 relative ${checked ? 'bg-[#F59E0B]' : 'bg-[#334155]'}`}
        onClick={() => onChange?.(!checked)}
      >
        <div className={`w-3 h-3 rounded-full bg-white absolute top-0.5 transition-all duration-200 ${checked ? 'left-[18px]' : 'left-0.5'}`} />
      </button>
    </div>
  )
}
