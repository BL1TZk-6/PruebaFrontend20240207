import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router'
import Nav from '../components/Nav'
import DataForm from '../components/DataForm'
import ConfirmModal from '../components/ConfirmModal'

const Data = () => {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 8
  const navigate = useNavigate()
  const token = localStorage.getItem('fake_token') || sessionStorage.getItem('fake_token')

  const filteredPosts = posts.filter((post) => {
    const query = searchTerm.trim().toLowerCase()
    if (!query) return true
    return [post.title, post.description]
      .join(' ')
      .toLowerCase()
      .includes(query)
  })

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / itemsPerPage))
  const startIndex = (currentPage - 1) * itemsPerPage
  const currentPosts = filteredPosts.slice(startIndex, startIndex + itemsPerPage)

  useEffect(() => {
    if (!token) {
      navigate('/')
      return
    }

    const fetchPosts = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts')
        if (!response.ok) {
          throw new Error('Error al cargar las publicaciones')
        }

        const data = await response.json()
      
        const adaptedPosts = data.map((post) => ({
          id: post.id,
          title: post.title,
          description: post.body, 
          source: 'api'
        }))

        setPosts(adaptedPosts)
      } catch (err) {
        setError(err.message || 'No se pudieron cargar las publicaciones')
      } finally {
        setLoading(false)
      }
    }

    fetchPosts()
  }, [navigate, token])

  const handlePageChange = (page) => {
    setCurrentPage(page)
  }

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value)
    setCurrentPage(1)
  }

  const handleEditPost = async (postId) => {
    setPostError('')
    setLoadingPostDetail(true)

    const localPost = posts.find((post) => post.id === postId)
    if (localPost) {
      setEditingPost(localPost)
      setShowDataForm(true)
      setLoadingPostDetail(false)
      return
    }

    try {
      const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`)
      if (!response.ok) {
        throw new Error('Error al cargar la publicación')
      }

      const data = await response.json()
      
      setEditingPost({
        id: data.id,
        title: data.title,
        description: data.body,
        source: 'api'
      })
      setShowDataForm(true)
    } catch (err) {
      setPostError(err.message || 'No se pudo cargar la publicación')
    } finally {
      setLoadingPostDetail(false)
    }
  }

  const handleUpdatePost = async (formData) => {
    setPostError('')
    setPostSuccess('')
    setPostsSubmitting(true)

    const isLocalPost = editingPost?.source !== 'api'

    try {
      if (isLocalPost) {
        setPosts((prev) =>
          prev.map((p) =>
            p.id === editingPost.id ? { ...p, ...formData, source: p.source || 'local' } : p
          )
        )
        setPostSuccess('Publicación actualizada correctamente.')
        setShowDataForm(false)
        setEditingPost(null)
        return
      }

      const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${editingPost.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: editingPost.id,
          title: formData.title,
          body: formData.description,
          userId: 1
        })
      })

      if (!response.ok) {
        const text = await response.text()
        throw new Error(text || 'Error actualizando publicación')
      }

      setPosts((prev) =>
        prev.map((p) => (p.id === editingPost.id ? { ...p, ...formData, source: 'api' } : p))
      )
      setPostSuccess('Publicación actualizada correctamente.')
      setShowDataForm(false)
      setEditingPost(null)
    } catch (err) {
      setPostError(err.message || 'No se pudo actualizar la publicación')
    } finally {
      setPostsSubmitting(false)
    }
  }

  const handleDeletePost = async (postId) => {
    setPostToDelete(postId)
    setShowDeleteConfirm(true)
  }

  const confirmDeletePost = async () => {
    if (!postToDelete) return

    setPostError('')
    setPostSuccess('')
    setShowDeleteConfirm(false)

    try {
      const post = posts.find((p) => p.id === postToDelete)
      if (post?.source !== 'api') {
        setPosts((prev) => prev.filter((p) => p.id !== postToDelete))
        setPostSuccess('Publicación eliminada correctamente.')
        setPostToDelete(null)
        return
      }

      const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${postToDelete}`, {
        method: 'DELETE'
      })

      if (!response.ok) {
        const text = await response.text()
        throw new Error(text || 'Error eliminando publicación')
      }

      setPosts((prev) => prev.filter((p) => p.id !== postToDelete))
      setPostSuccess('Publicación eliminada correctamente.')
      setPostToDelete(null)
    } catch (err) {
      setPostError(err.message || 'No se pudo eliminar la publicación')
      setPostToDelete(null)
    }
  }

  const cancelDeletePost = () => {
    setShowDeleteConfirm(false)
    setPostToDelete(null)
  }

  const [showDataForm, setShowDataForm] = useState(false)
  const [postsSubmitting, setPostsSubmitting] = useState(false)
  const [postError, setPostError] = useState('')
  const [postSuccess, setPostSuccess] = useState('')
  const [editingPost, setEditingPost] = useState(null)
  const [loadingPostDetail, setLoadingPostDetail] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [postToDelete, setPostToDelete] = useState(null)

  const handleCreatePost = async (formData) => {
    setPostError('')
    setPostSuccess('')
    setPostsSubmitting(true)

    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: formData.title,
          body: formData.description,
          userId: 1
        })
      })

      if (!response.ok) {
        const text = await response.text()
        throw new Error(text || 'Error creando publicación')
      }

      const data = await response.json()
      
      const newPost = { 
        id: data.id || Date.now(), 
        title: formData.title,
        description: formData.description,
        source: 'local' 
      }
      
      setPosts((prev) => [ ...(prev || []),newPost])
      setPostSuccess('Publicación creada correctamente. ID: ' + (newPost.id || '—'))
      setShowDataForm(false)
      setEditingPost(null)
      setCurrentPage(newPost ? Math.ceil((filteredPosts.length + 1) / itemsPerPage) : currentPage)
    } catch (err) {
      setPostError(err.message || 'No se pudo crear la publicación')
    } finally {
      setPostsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {token && <Nav />}

      <main className="container mx-auto max-w-7xl px-4 py-8">
        <div className="mb-6 space-y-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-slate-100">Publicaciones</h1>
            </div>
            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-slate-900 px-4 py-2.5 shadow-md ring-1 ring-slate-800">
                <p className="text-xs font-medium text-slate-400">Total ítems</p>
                <p className="mt-0.5 text-lg font-semibold text-emerald-400">{filteredPosts.length}</p>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => {
                    setEditingPost(null)
                    setShowDataForm((s) => !s)
                  }}
                  className="rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-emerald-500 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
                >
                  Nueva publicación
                </button>
              </div>
            </div>
          </div>

          <div className="max-w-xl">
            <label htmlFor="post-search" className="sr-only">Buscar publicaciones</label>
            <input
              id="post-search"
              type="text"
              value={searchTerm}
              onChange={handleSearchChange}
              placeholder="Buscar por título o contenido..."
              className="w-full rounded-xl bg-slate-900 px-4 py-3 text-slate-100 placeholder:text-slate-500 outline-1 -outline-offset-1 outline-slate-800 shadow-md focus:outline-2 focus:-outline-offset-2 focus:outline-emerald-500 sm:text-sm"
            />
          </div>
        </div>
        
        {postError && <div className="mb-4 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">{postError}</div>}
        {postSuccess && <div className="mb-4 rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-400">{postSuccess}</div>}

        {showDataForm && (
          <DataForm
            initialData={editingPost || {}}
            onSubmit={editingPost ? handleUpdatePost : handleCreatePost}
            submitting={postsSubmitting || loadingPostDetail}
            onClose={() => {
              setShowDataForm(false)
              setEditingPost(null)
            }}
          />
        )}

        <ConfirmModal
          title="Confirmar eliminación"
          message="¿Estás seguro de que deseas eliminar esta publicación? Esta acción no se puede deshacer."
          isOpen={showDeleteConfirm}
          isDangerous={true}
          onConfirm={confirmDeletePost}
          onCancel={cancelDeletePost}
        />

        {/* Acá está la tabla de catalogo lol */}
        <div className="overflow-hidden rounded-xl bg-slate-900 shadow-2xl ring-1 ring-slate-800">
          <div className="border-b border-slate-800 px-6 py-4 bg-slate-900/50">
            <h2 className="text-lg font-semibold text-slate-100">Listado Principal</h2>
          </div>

          <div className="p-4">
            {loading ? (
              <div className="flex items-center justify-center py-20 text-slate-400">Cargando contenido...</div>
            ) : error ? (
              <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-6 text-red-400">{error}</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-800 text-left">
                  <thead className="bg-slate-950/40">
                    <tr>
                      <th className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-400">id</th>
                      <th className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-400 w-1/3">Título</th>
                      <th className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-400 w-1/2">Descripción / Contenido</th>
                      <th className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-400 text-medium">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800 bg-transparent">
                    {currentPosts.map((post) => (
                      <tr key={post.id} className="hover:bg-slate-950/30 transition">
                        <td className="px-6 py-4 align-top text-sm font-left text-slate-200 max-w-xs truncate">{post.id}</td>
                        <td className="px-6 py-4 align-top text-sm font-medium text-slate-200 max-w-xs truncate">{post.title}</td>
                        <td className="px-6 py-4 align-top text-sm text-slate-400 whitespace-normal break-words">{post.description}</td>
                        <td className="px-6 py-4 align-top text-sm text-right">
                          <div className="flex justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => handleEditPost(post.id)}
                              disabled={loadingPostDetail}
                              className="rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-700 transition disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              Editar
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeletePost(post.id)}
                              className="rounded-lg bg-red-950/40 border border-red-500/30 px-3 py-1.5 text-xs font-medium text-red-400 hover:bg-red-900/40 transition"
                            >
                              Eliminar
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {/* La paginación de toda la vida */}
                <div className="mt-6 flex flex-col gap-3 rounded-xl bg-slate-950/40 px-4 py-4 sm:flex-row sm:items-center sm:justify-between border border-slate-800/60">
                  <div className="text-sm text-slate-400">
                    Página <span className="font-semibold text-slate-200">{currentPage}</span> de <span className="font-semibold text-slate-200">{totalPages}</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                      disabled={currentPage === 1}
                      className="rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-900 disabled:opacity-40"
                    >
                      Anterior
                    </button>

                    {[...Array(totalPages)].map((_, index) => {
                      const page = index + 1
                      return (
                        <button
                          key={page}
                          type="button"
                          onClick={() => handlePageChange(page)}
                          className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                            currentPage === page
                              ? 'bg-emerald-600 text-white shadow-xs'
                              : 'bg-slate-900 text-slate-300 border border-slate-800 hover:bg-slate-800'
                          }`}
                        >
                          {page}
                        </button>
                      )
                    })}

                    <button
                      type="button"
                      onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                      disabled={currentPage === totalPages}
                      className="rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-900 disabled:opacity-40"
                    >
                      Siguiente
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

export default Data