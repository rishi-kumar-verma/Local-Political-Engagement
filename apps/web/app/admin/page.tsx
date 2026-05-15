"use client"
import { useEffect, useState } from 'react'
import { approvePolitician, getPendingPoliticians } from '../../lib/apiClient'
import { useT } from '../../lib/i18n'

const styles = `
  .approve-button:hover {
    background-color: #8b0010 !important;
  }
`

export default function AdminPage() {
  const [pending, setPending] = useState<any[]>([])

  useEffect(() => {
    getPendingPoliticians().then((d) => setPending(d)).catch(() => {})
  }, [])

  async function approve(id: string) {
    await approvePolitician(id)
    setPending((s) => s.filter((p) => p._id !== id))
    // refresh
    const d = await getPendingPoliticians()
    setPending(d)
  }

  const { t } = useT()

  return (
    <>
      <style>{styles}</style>
      <div style={{ padding: 24, backgroundColor: '#fff8f7', minHeight: '100vh' }}>
        <h2 style={{ fontFamily: "'Be Vietnam Pro', sans-serif", fontWeight: 700, color: '#2a1615', fontSize: '24px' }}>{t('admin')} Panel</h2>
        <h3 style={{ fontFamily: "'Be Vietnam Pro', sans-serif", fontWeight: 700, color: '#2a1615', fontSize: '20px' }}>{t('pending_politicians') || 'Pending Politicians'}</h3>
        <ul>
          {pending.length === 0 && (
            <li style={{ color: '#5e3f3c', fontFamily: "'Be Vietnam Pro', sans-serif" }}>{t('no_pending_politicians') || 'No pending politicians'}</li>
          )}
          {pending.map((p) => (
            <li key={p._id} style={{ color: '#5e3f3c', fontFamily: "'Be Vietnam Pro', sans-serif" }}>
              {p.name} <button className="approve-button" onClick={() => approve(p._id)} style={{ backgroundColor: '#b7001a', color: 'white', textTransform: 'none', fontWeight: 700, fontFamily: "'Be Vietnam Pro', sans-serif", padding: '8px 16px', borderRadius: '16px', border: 'none', cursor: 'pointer' }}>{t('approve')}</button>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
