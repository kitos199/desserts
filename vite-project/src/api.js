const apiUrl = 'http://localhost:3000';
export async function getProducts() {
  const resp = await fetch(`${apiUrl}/products`);
  if (!resp.ok) {
    throw new Error('Ошибка получения товаров');
  }
  const data = await resp.json();
  return data;
}

export async function getProductbYid(id) {
  const resp = await fetch(`${apiUrl}/products/${id}`);
  if (!resp.ok) {
    throw new Error('Ошибка добовления товара');
  }
  const data = await resp.json();
  return data;
}
