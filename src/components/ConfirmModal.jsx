import { useRef, useEffect } from 'react' 

const ConfirmModal = ({ title, message, onConfirm, onCancel, isOpen = false, isDangerous = false }) => {
  const overlayRef = useRef(null)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onCancel && onCancel()
    }

    if (isOpen) {
      window.addEventListener('keydown', onKey)
    }

    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, onCancel])

  const handleOverlayClick = (e) => {
    if (e.target === overlayRef.current) {
      onCancel && onCancel()
    }
  }

  if (!isOpen) return null 
  return (
    <div
      ref={overlayRef}
      onMouseDown={handleOverlayClick}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 py-6 backdrop-blur-xs"
      aria-modal="true"
      role="dialog"
    >
      <div className="w-full max-w-md rounded-2xl bg-slate-900 p-6 shadow-2xl ring-1 ring-slate-800">
        <h3 className="text-lg font-semibold text-slate-100">{title}</h3>
        <p className="mt-2 text-sm text-slate-400">{message}</p>

        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => onCancel && onCancel()}
            className="rounded-xl border border-slate-800 bg-transparent px-4 py-2 text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition"
          >
            Cancelar
          </button>

          <button
            type="button"
            onClick={() => onConfirm && onConfirm()}
            className={`rounded-xl px-4 py-2 text-sm font-semibold text-white transition focus-visible:outline-2 focus-visible:outline-offset-2 ${
              isDangerous
                ? 'bg-red-600 hover:bg-red-500 focus-visible:outline-red-600'
                : 'bg-emerald-600 hover:bg-emerald-500 focus-visible:outline-emerald-600'
            }`}
          >
            Confirmar
          </button>
        </div>
      </div>
    </div>
  )
}

export default ConfirmModal