import { useState } from 'react'
import { sendForm } from './forms'

export default function useForm(form, success, extra = {}) {
  const [sending, setSending] = useState(false)
  const [status, setStatus] = useState({ text: '', error: false })

  async function onSubmit(event) {
    event.preventDefault()
    const element = event.currentTarget
    const { website, ...fields } = Object.fromEntries(new FormData(element))
    if (website) return // Hidden field: only bots fill it in.
    setSending(true)
    setStatus({ text: '', error: false })
    try {
      await sendForm(form, { ...fields, ...extra })
      element.reset()
      setStatus({ text: success, error: false })
    } catch (error) {
      setStatus({ text: error.message, error: true })
    } finally {
      setSending(false)
    }
  }

  return { onSubmit, sending, status }
}
