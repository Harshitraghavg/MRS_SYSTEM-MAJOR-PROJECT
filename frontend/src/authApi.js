const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

export async function authRequest(path, payload) {
  let response;

  try {
    response = await fetch(`${API_URL}/api/auth/${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new Error(
      "Cannot reach the CineMatch API. Start the backend on port 5000 and try again.",
    );
  }

  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error("The CineMatch API returned an invalid response.");
  }

  if (!response.ok) {
    throw new Error(data.message || `Request failed (${response.status})`);
  }

  return data;
}
