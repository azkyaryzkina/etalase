const BASE_URL = 'https://dummyjson.com';

async function ambilJson(endpoint, pesanGagal) {
  const respons = await fetch(`${BASE_URL}${endpoint}`);
  if (!respons.ok) {
    throw new Error(`${pesanGagal} (HTTP ${respons.status})`);
  }
  return respons.json();
}

/**
 * Mengambil daftar produk dari DummyJSON yang sudah diurutkan berdasarkan rating tertinggi.
 */
export async function ambilDaftarProduk() {
  const data = await ambilJson(
    '/products?sortBy=rating&order=desc',
    'Gagal memuat daftar produk'
  );
  return Array.isArray(data?.products) ? data.products : [];
}

/**
 * Mengambil detail satu produk berdasarkan ID.
 */
export async function ambilDetailProduk(id) {
  return ambilJson(`/products/${id}`, 'Gagal memuat detail produk');
}
