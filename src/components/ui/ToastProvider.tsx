import { useCallback, useEffect, useState, type ReactNode } from 'react'
import { AlertCircle, Check, X } from 'lucide-react'
import { ToastContext, type ToastKind } from './toastContext'

type ToastMessage = { message: string; kind: ToastKind }

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<ToastMessage | null>(null)
  const showToast = useCallback((message: string, kind: ToastKind = 'success') => {
    setToast({ message, kind })
  }, [])

  useEffect(() => {
    if (!toast) return
    const timeout = window.setTimeout(() => setToast(null), 3500)
    return () => window.clearTimeout(timeout)
  }, [toast])

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      {toast && (
        <div className={`toast toast--${toast.kind}`} role={toast.kind === 'error' ? 'alert' : 'status'} aria-atomic="true">
          <span className="toast__icon" aria-hidden="true">
            {toast.kind === 'error' ? <AlertCircle size={18} /> : <Check size={18} />}
          </span>
          <span className="toast__message">{toast.message}</span>
          <button type="button" className="toast__dismiss" aria-label="Dismiss notification" onClick={() => setToast(null)}>
            <X size={16} />
          </button>
        </div>
      )}
    </ToastContext.Provider>
  )
}
