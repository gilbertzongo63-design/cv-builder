const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000'

export async function fetchCVs() {
  const res = await fetch(`${API_URL}/api/cvs`)
  if (!res.ok) throw new Error('Erreur chargement CV')
  return res.json()
}

export async function fetchCV(id) {
  const res = await fetch(`${API_URL}/api/cvs/${id}`)
  if (!res.ok) throw new Error('CV introuvable')
  return res.json()
}

export async function createCV(data) {
  const res = await fetch(`${API_URL}/api/cvs`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error('Erreur création CV')
  return res.json()
}

export async function saveCV(id, data) {
  const res = await fetch(`${API_URL}/api/cvs/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error('Erreur sauvegarde CV')
  return res.json()
}

export async function deleteCV(id) {
  const res = await fetch(`${API_URL}/api/cvs/${id}`, {
    method: 'DELETE',
  })
  if (!res.ok) throw new Error('Erreur suppression CV')
  return res.json()
}
