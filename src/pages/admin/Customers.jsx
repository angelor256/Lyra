import { useEffect, useMemo, useState } from 'react'
import { Copy, Download, MessageCircle, Trash2 } from 'lucide-react'
import { api } from '../../lib/api'
import { customerWhatsappUrl } from '../../lib/whatsapp'

const siteUrl = () => window.location.origin + import.meta.env.BASE_URL
const DEFAULT_MSG = '¡Hola {nombre}! Llegó ropa nueva a LYRA ✦ Míralo aquí: {enlace}'
const csvCell = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`

export default function Customers() {
  const [list, setList] = useState(null)
  const [err, setErr] = useState('')
  const [msg, setMsg] = useState(DEFAULT_MSG)
  const [note, setNote] = useState('')
  const load = () => api.listSubscribers().then(setList).catch((e) => setErr(e.message))
  useEffect(() => { load() }, [])

  const text = (c) => msg.replace(/\{nombre\}/g, (c.name || '').split(' ')[0] || '').replace(/\{enlace\}/g, siteUrl()).replace(/\s+([!,.])/g, '$1')
  const emails = useMemo(() => (list || []).map((c) => c.email).filter(Boolean), [list])
  const flash = (t) => { setNote(t); setTimeout(() => setNote(''), 2500) }

  const copyEmails = async () => {
    try { await navigator.clipboard.writeText(emails.join(', ')); flash(`${emails.length} correos copiados`) }
    catch { flash('No se pudo copiar. Descarga el CSV.') }
  }
  const exportCsv = () => {
    const rows = [['Nombre', 'WhatsApp', 'Correo', 'Fecha'], ...(list || []).map((c) => [c.name, c.phone, c.email, new Date(c.createdAt).toLocaleDateString('es-CR')])]
    const blob = new Blob(['\ufeff' + rows.map((r) => r.map(csvCell).join(',')).join('\n')], { type: 'text/csv;charset=utf-8' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob); a.download = 'clientes-lyra.csv'; a.click(); URL.revokeObjectURL(a.href)
  }
  const del = async (c) => {
    if (!window.confirm(`¿Borrar a ${c.name || c.phone || c.email} de la lista?`)) return
    await api.deleteSubscriber(c.id); load()
  }

  return (
    <div className="max-w-4xl">
      <h1 className="text-3xl font-bold">Clientes</h1>
      <p className="mt-1 text-sm text-ink-500">Personas que aceptaron recibir ofertas al hacer su pedido. Solo escribe a quienes están en esta lista.</p>

      <section className="mt-6 bg-white p-5">
        <label className="label" htmlFor="m">Mensaje (usa {'{nombre}'} y {'{enlace}'})</label>
        <textarea id="m" className="input min-h-[84px]" value={msg} onChange={(e) => setMsg(e.target.value)} />
        <div className="mt-3 flex flex-wrap gap-2 text-xs">
          <button type="button" className="inline-flex items-center gap-2 border border-ink/20 px-3 py-2 hover:border-ink disabled:opacity-40" onClick={copyEmails} disabled={!emails.length}><Copy className="h-3.5 w-3.5" /> Copiar correos ({emails.length})</button>
          <button type="button" className="inline-flex items-center gap-2 border border-ink/20 px-3 py-2 hover:border-ink disabled:opacity-40" onClick={exportCsv} disabled={!list?.length}><Download className="h-3.5 w-3.5" /> Descargar CSV</button>
          {note && <span className="self-center text-sage-deep">{note}</span>}
        </div>
      </section>

      {err && <p className="mt-4 text-sm text-red-700">{err}</p>}
      {list === null ? <p className="mt-6 text-sm">Cargando…</p> : list.length === 0 ? (
        <p className="mt-6 bg-white p-6 text-sm text-ink-500">Todavía no hay clientes en la lista. Aparecen aquí cuando alguien marca «Recibir ofertas» en el carrito.</p>
      ) : (
        <ul className="mt-6 divide-y divide-ink/10 bg-white">
          {list.map((c) => (
            <li key={c.id} className="flex flex-wrap items-center gap-3 p-4">
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{c.name || 'Sin nombre'}</p>
                <p className="truncate text-xs text-ink-500">{[c.phone, c.email].filter(Boolean).join(' · ')}</p>
              </div>
              {c.phone && (
                <a className="inline-flex items-center gap-2 bg-[#25D366] px-3 py-2 text-xs font-semibold text-ink hover:brightness-95" target="_blank" rel="noopener noreferrer" href={customerWhatsappUrl(c.phone, text(c))}>
                  <MessageCircle className="h-3.5 w-3.5" /> Enviar por WhatsApp
                </a>
              )}
              <button aria-label="Borrar" className="p-2 text-ink-500 hover:text-ink" onClick={() => del(c)}><Trash2 className="h-4 w-4" /></button>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-4 text-xs text-ink-500">WhatsApp se abre con el mensaje listo; toca enviar en cada chat. Los números de 8 dígitos se envían con el código de Costa Rica (506).</p>
    </div>
  )
}
