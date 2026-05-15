"use client"
import { useEffect, useState } from 'react'
import { fetchPosts, uploadFile, createPost } from '../../lib/apiClient'
import { useT } from '../../lib/i18n'

export default function ObserverPage() {
  const [posts, setPosts] = useState<any[]>([])
  const [title, setTitle] = useState('')
  const [desc, setDesc] = useState('')
  const [file, setFile] = useState<File | null>(null)
  const  {t} = useT()

  useEffect(() => {
    fetchPosts().then((p) => setPosts(p)).catch(() => {})
  }, [])

  async function submit(e: any) {
    e.preventDefault()
    if (file) {
      const upl = await uploadFile(file)
      await createPost({ title, description: desc, ward_number: 1, media: [upl.url] })
      setTitle('')
      setDesc('')
      setFile(null)
      // refresh
      const p = await fetchPosts()
      setPosts(p)
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>{t('observer')} Dashboard</h2>
      <form onSubmit={submit}>
        <div>
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder={t('title')} />
        </div>
        <div>
          <textarea value={desc} onChange={(e) => setDesc(e.target.value)} placeholder={t('description')} />
        </div>
        <div>
          <input type="file" onChange={(e) => setFile(e.target.files ? e.target.files[0] : null)} />
        </div>
        <button type="submit">{t('create_post')}</button>
      </form>

      <h3>Recent Posts</h3>
      <ul>
        {posts.map((p) => (
          <li key={p._id}>{p.title} — votes: {p.votes}</li>
        ))}
      </ul>
    </div>
  )
}
