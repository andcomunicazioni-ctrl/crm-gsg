import type { InputHTMLAttributes, PropsWithChildren, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react'

export function Field({ label, children, hint }: PropsWithChildren<{ label: string; hint?: string }>) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-medium uppercase tracking-wide text-gray-500">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-gray-400">{hint}</span>}
    </label>
  )
}

export function Input(props: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={`w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100 ${props.className ?? ''}`}
    />
  )
}

export function Select(props: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      {...props}
      className={`w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100 ${props.className ?? ''}`}
    />
  )
}

export function Textarea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      className={`w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100 ${props.className ?? ''}`}
    />
  )
}

export function SiNoToggle({ value, onChange }: { value: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex overflow-hidden rounded-lg border border-gray-300">
      <button
        type="button"
        onClick={() => onChange(true)}
        className={`flex-1 px-3 py-2 text-sm font-medium ${value ? 'bg-brand-600 text-white' : 'bg-white text-gray-600'}`}
      >
        SI
      </button>
      <button
        type="button"
        onClick={() => onChange(false)}
        className={`flex-1 px-3 py-2 text-sm font-medium ${!value ? 'bg-brand-600 text-white' : 'bg-white text-gray-600'}`}
      >
        NO
      </button>
    </div>
  )
}

export function SectionCard({ title, children, right }: PropsWithChildren<{ title: string; right?: ReactNode }>) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-brand-700">{title}</h3>
        {right}
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">{children}</div>
    </div>
  )
}

export function PrimaryButton(props: PropsWithChildren<{ onClick?: () => void; type?: 'button' | 'submit'; disabled?: boolean; className?: string }>) {
  return (
    <button
      type={props.type ?? 'button'}
      onClick={props.onClick}
      disabled={props.disabled}
      className={`inline-flex items-center gap-1.5 rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-50 ${props.className ?? ''}`}
    >
      {props.children}
    </button>
  )
}

export function SecondaryButton(props: PropsWithChildren<{ onClick?: () => void; type?: 'button' | 'submit'; className?: string }>) {
  return (
    <button
      type={props.type ?? 'button'}
      onClick={props.onClick}
      className={`inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 ${props.className ?? ''}`}
    >
      {props.children}
    </button>
  )
}

export function IconButton(props: PropsWithChildren<{ onClick?: () => void; title?: string; variant?: 'default' | 'danger' }>) {
  return (
    <button
      type="button"
      onClick={props.onClick}
      title={props.title}
      className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-100 ${
        props.variant === 'danger' ? 'hover:border-red-200 hover:bg-red-50 hover:text-red-600' : 'hover:text-brand-700'
      }`}
    >
      {props.children}
    </button>
  )
}
