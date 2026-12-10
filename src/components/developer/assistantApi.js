const assistantEndpoint = import.meta.env.VITE_DOCS_ASSISTANT_URL || '/api/assistant';
const maxMessageLength = 4000;

export async function askDocsAssistant(question, context = '') {
  const prompt = context
    ? `Documentation context: ${context}\n\nQuestion: ${question.trim()}`
    : question.trim();

  if (!question.trim()) {
    throw new Error('Enter a question before asking the assistant.');
  }
  if (prompt.length > maxMessageLength) {
    throw new Error('The question and documentation context exceed the 4,000-character limit.');
  }

  const response = await fetch(assistantEndpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      messages: [{ role: 'user', content: prompt }],
      context: { task: 'docs' },
    }),
  });

  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error('The assistant returned an invalid response.');
  }

  if (!response.ok) {
    throw new Error(data?.error || `Assistant request failed (HTTP ${response.status}).`);
  }

  const reply = typeof data?.reply === 'string'
    ? data.reply
    : typeof data?.answer === 'string'
      ? data.answer
      : '';
  if (!reply.trim()) {
    throw new Error('The assistant returned an empty response.');
  }

  return reply.trim();
}
