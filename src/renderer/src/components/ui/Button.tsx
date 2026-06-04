import React from 'react'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost' | 'danger' | 'outline' | 'glass'
  size?: 'sm' | 'md' | 'lg'
  icon?: React.ReactNode
  children?: React.ReactNode
}

const variantStyles: Record<string, string> = {
  primary: 'bg-gradient-to-r from-[#F59E0B] to-[#22C55E] text-white hover:from-[#D97706] hover:to-[#16A34A] shadow-lg shadow-amber-500/20',
  ghost: 'text-[#94A3B8] hover:text-[#F1F5F9] hover:bg-white/5',
  danger: 'bg-red-500/20 text-red-400 hover:bg-red-500/30 border border-red-500/20',
  outline: 'border border-white/10 text-[#94A3B8] hover:text-[#F1F5F9] hover:border-[#F59E0B]/30',
  glass: 'glass text-[#94A3B8] hover:text-[#F1F5F9] hover:border-[#F59E0B]/30'
}

const sizeStyles: Record<string, string> = {
  sm: 'text-xs px-2.5 py-1.5 rounded-lg',
  md: 'text-sm px-3 py-2 rounded-xl',
  lg: 'text-sm px-4 py-2.5 rounded-xl'
}

export function Button({ variant = 'ghost', size = 'sm', icon, children, className = '', ...props }: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-1.5 font-medium transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      {...props}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </button>
  )
}
