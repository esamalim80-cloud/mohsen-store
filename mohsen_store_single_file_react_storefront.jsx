import React, { useState } from 'react'

// Mohsen Store - Single-file React component
// Tailwind CSS required in the hosting project
// Drop this component into a React app (create-react-app / Vite) and it will render

export default function MohsenStore() {
  const [products, setProducts] = useState([
    // Example starter products (replace image with your own URLs)
    { id: 1, title: 'Classic White Tee', price: 29.99, img: '', tag: 'Bestseller' },
    { id: 2, title: 'Denim Jacket', price: 89.0, img: '', tag: 'New' },
    { id: 3, title: 'Tailored Chinos', price: 59.5, img: '', tag: 'Limited' }
  ])

  const [drawerOpen, setDrawerOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [form, setForm] = useState({ title: '', price: '', img: '', tag: '' })
  const [query, setQuery] = useState('')

  function resetForm() {
    setForm({ title: '', price: '', img: '', tag: '' })
    setEditingProduct(null)
  }

  function handleAddOrUpdate(e) {
    e.preventDefault()
    const price = parseFloat(form.price) || 0
    if (editingProduct) {
      setProducts(p => p.map(x => x.id === editingProduct.id ? { ...editingProduct, ...form, price } : x))
    } else {
      const id = Date.now()
      setProducts(p => [{ id, title: form.title || 'Untitled', price, img: form.img || '', tag: form.tag || '' }, ...p])
    }
    resetForm()
    setDrawerOpen(false)
  }

  function handleEdit(prod) {
    setEditingProduct(prod)
    setForm({ title: prod.title, price: prod.price.toString(), img: prod.img, tag: prod.tag })
    setDrawerOpen(true)
  }

  function handleDelete(id) {
    if (!confirm('Delete this product?')) return
    setProducts(p => p.filter(x => x.id !== id))
  }

  function exportJSON() {
    const blob = new Blob([JSON.stringify(products, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'mohsen-products.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  const filtered = products.filter(p => p.title.toLowerCase().includes(query.toLowerCase()))

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 text-gray-800">
      <header className="max-w-6xl mx-auto p-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold text-lg shadow">M</div>
          <div>
            <div className="text-2xl font-extrabold">Mohsen Store</div>
            <div className="text-sm text-gray-500">Contemporary apparel — global brand aesthetic</div>
          </div>
        </div>

        <nav className="flex items-center gap-4">
          <input
            className="px-3 py-2 border rounded-md bg-white text-sm outline-none w-64"
            placeholder="Search products..."
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
          <button onClick={() => { setDrawerOpen(true); resetForm() }} className="px-4 py-2 bg-orange-500 text-white rounded-md shadow hover:opacity-95">Add product</button>
          <button onClick={exportJSON} className="px-4 py-2 border rounded-md text-sm">Export JSON</button>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto p-6">
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="col-span-1 md:col-span-2">
            <div className="bg-white rounded-2xl p-6 shadow-md">
              <h2 className="text-xl font-semibold mb-3">Featured Collection</h2>
              <p className="text-sm text-gray-600">Curated pieces with premium fabrics and modern tailoring. Add your own product images and prices from the admin area.</p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filtered.map(product => (
                  <article key={product.id} className="bg-gray-50 rounded-lg p-4 flex flex-col">
                    <div className="aspect-w-3 aspect-h-2 bg-gray-200 rounded-md overflow-hidden flex items-center justify-center">
                      {product.img ? (
                        <img src={product.img} alt={product.title} className="object-cover w-full h-full" />
                      ) : (
                        <div className="text-gray-400">Upload image</div>
                      )}
                    </div>
                    <div className="mt-3 flex-1">
                      <div className="flex items-start justify-between">
                        <h3 className="font-semibold text-sm">{product.title}</h3>
                        <span className="text-sm text-gray-500">${product.price.toFixed(2)}</span>
                      </div>
                      <p className="text-xs text-gray-500 mt-2">{product.tag}</p>
                    </div>
                    <div className="mt-3 flex gap-2">
                      <button onClick={() => handleEdit(product)} className="flex-1 px-3 py-2 border rounded text-sm">Edit</button>
                      <button onClick={() => handleDelete(product.id)} className="flex-1 px-3 py-2 bg-red-500 text-white rounded text-sm">Delete</button>
                    </div>
                  </article>
                ))}

                {filtered.length === 0 && (
                  <div className="col-span-full text-center text-gray-400 py-12">No products found. Add your first product.</div>
                )}
              </div>
            </div>
          </div>

          <aside className="bg-white rounded-2xl p-6 shadow-md">
            <h3 className="font-semibold">Brand Tools</h3>
            <p className="text-sm text-gray-600 mt-2">Quick actions for your store</p>
            <div className="mt-4 flex flex-col gap-3">
              <button onClick={() => { setForm({ title: 'Basic Tee', price: '19.99', img: '', tag: 'Essentials' }); setDrawerOpen(true) }} className="px-3 py-2 border rounded">Quick Add Sample</button>
              <button onClick={() => navigator.clipboard.writeText(window.location.href)} className="px-3 py-2 border rounded">Copy store link</button>
              <a className="px-3 py-2 bg-gray-100 rounded text-sm text-gray-700" href="#">Brand guidelines (placeholder)</a>
            </div>

            <div className="mt-6 border-t pt-4">
              <h4 className="text-sm font-medium">Design notes</h4>
              <ul className="mt-2 text-xs text-gray-500 list-disc list-inside">
                <li>Use high-res lifestyle photos</li>
                <li>Maintain consistent color palette</li>
                <li>Show price and size options in product page</li>
              </ul>
            </div>
          </aside>
        </section>
      </main>

      {/* Drawer / modal for Add Product */}
      {drawerOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <form onSubmit={handleAddOrUpdate} className="bg-white rounded-xl shadow-lg w-full max-w-xl p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">{editingProduct ? 'Edit Product' : 'Add Product'}</h3>
              <button type="button" onClick={() => { setDrawerOpen(false); resetForm() }} className="text-gray-500">Close</button>
            </div>

            <div className="grid grid-cols-1 gap-3 mt-4">
              <label className="text-sm">Product Title</label>
              <input className="border px-3 py-2 rounded-md" value={form.title} onChange={e => setForm({...form, title: e.target.value})} />

              <label className="text-sm">Price (USD)</label>
              <input className="border px-3 py-2 rounded-md" value={form.price} onChange={e => setForm({...form, price: e.target.value})} />

              <label className="text-sm">Image URL</label>
              <input className="border px-3 py-2 rounded-md" value={form.img} onChange={e => setForm({...form, img: e.target.value})} placeholder="https://example.com/image.jpg" />

              <label className="text-sm">Tag (optional)</label>
              <input className="border px-3 py-2 rounded-md" value={form.tag} onChange={e => setForm({...form, tag: e.target.value})} />
            </div>

            <div className="mt-4 flex items-center justify-end gap-3">
              <button type="button" onClick={() => { resetForm(); setDrawerOpen(false) }} className="px-4 py-2 border rounded">Cancel</button>
              <button type="submit" className="px-4 py-2 bg-orange-500 text-white rounded">{editingProduct ? 'Save changes' : 'Add product'}</button>
            </div>
          </form>
        </div>
      )}

      <footer className="max-w-6xl mx-auto p-6 text-sm text-gray-500">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div>© {new Date().getFullYear()} Mohsen Store — All rights reserved</div>
          <div className="flex items-center gap-4 mt-2 md:mt-0">
            <a href="#" className="text-gray-500">Privacy</a>
            <a href="#" className="text-gray-500">Terms</a>
            <a href="#" className="text-gray-500">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
