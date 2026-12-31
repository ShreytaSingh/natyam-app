const FALLBACK_INSPIRATIONS = [
  {
    quote: 'Where the hand goes, the eyes follow; where the eyes go, the mind follows.',
    author: 'Natyashastra (Yato Hasta Tato Drishti)',
  },
  {
    quote: 'Rhythm is the soul of Natyam; practice transforms technique into expression.',
    author: 'Natyam Studio',
  },
];

async function fetchWithTimeout(url, options = {}, timeoutMs = 4500) {
  const controller = new AbortController();
  const timerId = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    return await response.json();
  } finally {
    clearTimeout(timerId);
  }
}

export async function fetchDailyInspiration() {
  try {
    const data = await fetchWithTimeout('https://dummyjson.com/quotes/random');
    return {
      quote: data.quote,
      author: data.author,
      source: 'Live REST API',
    };
  } catch (error) {
    const fallback =
      FALLBACK_INSPIRATIONS[Math.floor(Math.random() * FALLBACK_INSPIRATIONS.length)];
    return {
      quote: fallback.quote,
      author: fallback.author,
      source: 'Offline Cache',
      errorMessage: error?.message || 'Network unavailable',
    };
  }
}

export async function registerStudentApi(studentPayload) {
  try {
    const created = await fetchWithTimeout(
      'https://jsonplaceholder.typicode.com/posts',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(studentPayload),
      },
      5000
    );
    return {
      synced: true,
      remoteId: created.id,
    };
  } catch (error) {
    return {
      synced: false,
      errorMessage: error?.message || 'Saved locally (offline mode)',
    };
  }
}
