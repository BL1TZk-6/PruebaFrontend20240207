import { useState, useEffect, useRef } from 'react'

const DataForm = ({ initialData = {}, onSubmit, submitting = false, onClose }) => {
  const [form, setForm] = useState(() => ({
    title: '',
    description: '',
    ...initialData
  }))
  const isEditing = !!initialData?.id 

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit && onSubmit(form) // Enviamos el payload limpio directo a Products.jsx
  }

  const overlayRef = useRef(null)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose && onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const handleOverlayClick = (e) => {
    if (e.target === overlayRef.current) {
      onClose && onClose()
    }
  }

  return (
    <div
      ref={overlayRef}
      onMouseDown={handleOverlayClick}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 py-6 backdrop-blur-xs"
      aria-modal="true"
      role="dialog"
    >
      <div className="w-full max-w-lg rounded-2xl bg-slate-900 p-6 shadow-2xl ring-1 ring-slate-800">
        <div className="flex items-start justify-between border-b border-slate-800 pb-4">
          <h3 className="text-lg font-semibold text-slate-100">
            {isEditing ? 'Editar publicación' : 'Nueva publicación'}
          </h3>
          <button
            type="button"
            onClick={() => onClose && onClose()}
            className="-mr-2 inline-flex items-center justify-center rounded-full p-2 text-slate-400 hover:bg-slate-800 hover:text-slate-200 transition"
            aria-label="Cerrar"
          >
            ✕
          </button>
        </div>

        <form className="mt-4 space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-medium text-slate-300">Título</label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Escribe el título de la publicación..."
              className="mt-1 w-full rounded-xl bg-slate-950 px-4 py-2.5 text-base text-slate-100 outline-1 -outline-offset-1 outline-slate-800 placeholder:text-slate-600 focus:outline-2 focus:-outline-offset-2 focus:outline-emerald-500 sm:text-sm"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300">Descripción / Contenido</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Escribe el contenido principal aquí..."
              className="mt-1 w-full rounded-xl bg-slate-950 px-4 py-2.5 text-base text-slate-100 outline-1 -outline-offset-1 outline-slate-800 placeholder:text-slate-600 focus:outline-2 focus:-outline-offset-2 focus:outline-emerald-500 sm:text-sm"
              rows={5}
              required
            />
          </div>
          <div className="mt-6 flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => onClose && onClose()}
              className="rounded-xl border border-slate-800 bg-transparent px-4 py-2 text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition"
            >
              Cancelar
            </button>

            <button
              type="submit"
              disabled={submitting}
              className="rounded-xl bg-emerald-600 px-5 py-2 text-sm font-semibold text-white shadow-xs hover:bg-emerald-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 disabled:cursor-not-allowed disabled:bg-slate-800 disabled:text-slate-600 transition"
            >
              {submitting ? 'Guardando...' : isEditing ? 'Actualizar' : 'Guardar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default DataForm