// fetch wrapper: resolves with the JSON body, or throws an Error whose message
// is fit to show to a person. error.status is set when the API itself replied.
export async function request(path, { body, ...options } = {}) {
  const isForm = body instanceof FormData;
  let response;
  try {
    response = await fetch(path, {
      ...options,
      headers: body && !isForm ? { "Content-Type": "application/json" } : undefined,
      body: body && !isForm ? JSON.stringify(body) : body,
    });
  } catch {
    throw new Error("We couldn't reach the server. Check your connection and try again.");
  }

  const data = await response.json().catch(() => null);
  if (!data) throw new Error("The server isn't responding properly. Try again in a minute.");
  if (!response.ok || data.success === false) {
    const error = new Error(data.message || "The request failed. Try again.");
    error.status = response.status;
    throw error;
  }
  return data;
}
