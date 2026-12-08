const API_URL = "http://localhost:3000/movies";

async function verifierReponse(response) {
  if (!response.ok) {
    let message = `Erreur ${response.status}`;
    try {
      const corps = await response.json();
      if (corps.errors) {
        message = corps.errors.join(" ");
      }
    } catch {
    }
    throw new Error(message);
  }
  return response;
}

export async function getFilms() {
  const response = await fetch(API_URL);
  await verifierReponse(response);
  return response.json();
}

export async function getFilmById(id) {
  const response = await fetch(`${API_URL}/${id}`);
  await verifierReponse(response);
  return response.json();
}

export async function addFilm(film) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(film),
  });
  await verifierReponse(response);
  return response.json();
}

export async function updateFilm(id, film) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(film),
  });
  await verifierReponse(response);
  return response.json();
}

export async function deleteFilm(id) {
  const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  await verifierReponse(response);
}
