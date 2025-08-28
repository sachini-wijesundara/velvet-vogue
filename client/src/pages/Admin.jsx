import { useState } from 'react'
import api from '../lib/axios'
export default function Admin(){
  const [form, setForm] = useState({ title:'', price:'', description:'', category:'Shirts', images:'https://picsum.photos/600?random=1' })
  const submit = async (e)=>{
    e.preventDefault()
    const body = { ...form, price: Number(form.price), images: [form.images] }
    await api.post('/products', body)
    alert('Product created! Go to Shop to see it.')
  }
  return (
    <section>
      <h2 className="text-2xl font-bold mb-4">Admin: Add Product</h2>
      <form onSubmit={submit} className="grid gap-3 max-w-xl">
        <input className="card" placeholder="Title" value={form.title} onChange={e=> setForm({...form, title: e.target.value})} />
        <input className="card" placeholder="Price" value={form.price} onChange={e=> setForm({...form, price: e.target.value})} />
        <input className="card" placeholder="Category" value={form.category} onChange={e=> setForm({...form, category: e.target.value})} />
        <textarea className="card" placeholder="Description" value={form.description} onChange={e=> setForm({...form, description: e.target.value})} />
        <input className="card" placeholder="Image URL" value={form.images} onChange={e=> setForm({...form, images: e.target.value})} />
        <button className="btn btn-primary">Create</button>
      </form>
    </section>
  )
}
