// Calls your backend endpoint that wraps the OpenAI API.
// Never call OpenAI directly from the frontend — keep the API key server-side.

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export async function detectUrgency(description) {
  try {
    const res = await fetch(`${API_BASE}/ai/urgency`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ description }),
    });
    if (!res.ok) throw new Error('Urgency detection failed');
    return await res.json(); // expected: { level: 'Critical'|'High'|'Medium'|'Low', confidence: 0.0-1.0 }
  } catch (err) {
    console.error(err);
    return { level: 'Medium', confidence: 0 };
  }
}

export async function matchVolunteers(payload) {
  try {
    const res = await fetch(`${API_BASE}/ai/match-volunteers`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error('Volunteer matching failed');
    return await res.json();
  } catch (err) {
    console.error(err);
    return { volunteers: [] };
  }
}

export async function summarizeAlert(rawText) {
  try {
    const res = await fetch(`${API_BASE}/ai/summarize`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: rawText }),
    });
    if (!res.ok) throw new Error('Summarization failed');
    return await res.json(); // expected: { summary: string }
  } catch (err) {
    console.error(err);
    return { summary: rawText };
  }
}
