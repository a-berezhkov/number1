export async function getAll() {
  const res = await fetch(import.meta.env.VITE_BACKEND_URL);
  return await res.json();
}

export async function getOne(id) {
  const res = await fetch(import.meta.env.VITE_BACKEND_URL + id);
  return await res.json();
}

export async function create(item) {
  const res = await fetch(import.meta.env.VITE_BACKEND_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(item),
  });
  return await res.json();
}

export async function update(item, id) {
  const res = await fetch(import.meta.env.VITE_BACKEND_URL + id, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(item),
  });
  return await res.json();
}

export async function del(id) {
  const res = await fetch(import.meta.env.VITE_BACKEND_URL + id, {
    method: "DELETE",
  });
  return res.status === 200;
}

export async function delAll() {
  const res = await fetch(import.meta.env.VITE_BACKEND_URL, {
    method: "DELETE",
  });
  return res.status === 200;
}
