async function request(url, options) {
  const response = await fetch(url, options);
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || "Request failed");
  }
  return data;
}

const postJson = (url, body) =>
  request(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

export const registerUser = (userData) => postJson("/api/auth/register", userData);

export const loginUser = (credentials) => postJson("/api/auth/login", credentials);

export const getCurrentUser = () =>
  request("/api/auth/me", {
    headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
  });