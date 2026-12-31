const endpoint = import.meta.env.VITE_FORM_ENDPOINT

// Sends a form as JSON to VITE_FORM_ENDPOINT. Resolves only when the server accepts it.
export async function sendForm(form, fields) {
  if (!endpoint) {
    throw new Error('This form is not connected yet. Set VITE_FORM_ENDPOINT to receive messages.')
  }
  let response
  try {
    response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ form, ...fields }),
    })
  } catch {
    throw new Error('We could not reach the server. Check your connection and try again.')
  }
  if (!response.ok) throw new Error('Something went wrong and nothing was sent. Please try again.')
}
