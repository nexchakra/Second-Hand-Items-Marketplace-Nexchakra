async function groqChat({ apiKey, model, messages, temperature = 0.2 }) {
  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model,
      messages,
      temperature
    })
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = (data && (data.error?.message || data.error || data.message)) || `Groq request failed (${res.status})`;
    throw new Error(msg);
  }
  return data;
}

function isGroqConfigured() {
  return Boolean(process.env.GROQ_API_KEY);
}

function getGroqModel() {
  return process.env.GROQ_MODEL || "llama-3.1-70b-versatile";
}

module.exports = { groqChat, isGroqConfigured, getGroqModel };
