// Form transport
// Add VITE_FORM_WEBHOOK_URL to .env to send form submissions to your own endpoint.
// Without it, the form runs in safe demo mode and still shows the success state.

export async function submitParticipant(data) {
  const payload = {
    source: 'science-of-breath-website',
    submitted_at: new Date().toISOString(),
    ...data,
  }

  const webhookUrl = import.meta.env.VITE_FORM_WEBHOOK_URL

  if (webhookUrl) {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })

    if (!response.ok) {
      throw new Error(`Form webhook failed with status ${response.status}`)
    }

    return { success: true, data: payload }
  }

  console.info('Science of Breath form submitted in demo mode:', payload)
  await new Promise((resolve) => setTimeout(resolve, 900))
  return { success: true, data: payload }
}
