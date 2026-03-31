import { API_URL } from "./configApi";

export async function getPeople() {
  const response = await fetch(`${API_URL}/peoples`);
  return await response.json();
}

export async function createPerson(person) {
  const response = await fetch(`${API_URL}/peoples`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(person)
  });

  return await response.json();
}

export async function updatePerson(id, person) {
  const response = await fetch(`${API_URL}/peoples/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(person)
  });

  return await response.json();
}

export async function deletePerson(id) {
  await fetch(`${API_URL}/peoples/${id}`, {
    method: "DELETE"
  });
}