/**
 * Chat Service
 * ------------
 * All AI chat communication lives here.
 * VibeChat component calls sendMessage() and gets a reply —
 * it doesn't care whether that comes from a real AI or a mock.
 *
 * When backend is ready:
 *   - Remove the mock block
 *   - The fetch() call below takes over automatically
 */

const API_BASE = 'http://localhost:8000/api'

// POST /api/chat
export async function sendMessage(prompt, blueprintId) {
  try {
    const res = await fetch(`${API_BASE}/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt, blueprintId }),
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const data = await res.json()
    return data.reply
  } catch {
    // Backend not ready yet — return a mock response
    console.warn('[chatService] API unavailable, using mock response')
    return mockReply(prompt)
  }
}

function mockReply(prompt) {
  const replies = [
    `Got it! Working on: "${prompt}". Changes will reflect once the backend is connected.`,
    `Sure! I'll update the code for: "${prompt}". Connect the backend to see real changes.`,
    `On it! "${prompt}" is queued. Backend integration coming soon.`,
  ]
  return replies[Math.floor(Math.random() * replies.length)]
}
