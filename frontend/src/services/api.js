const API_URL = "http://localhost:8000"

export const searchDocuments = async (query) => {
  const response = await fetch(`${API_URL}/documents/?query=${query}`);
  if (!response.ok) {
    throw new Error("Failed to search documents.")
  }
  return response.json()
};

export const createDocument = async (content) => {
  const response = await fetch(`${API_URL}/documents/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ content })
  });
  if (!response.ok) {
    throw new Error("Failed to create document.")
  }
  return response.json()
};
