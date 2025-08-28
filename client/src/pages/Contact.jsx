import { useEffect, useState } from 'react'
export default function Contact(){
  const [form, setForm] = useState({ email:'', message:'' })
  const [sent, setSent] = useState(false)
  useEffect(()=>{ document.title = 'Velvet Vogue — Contact' },[])
  const submit = (e)=>{
    e.preventDefault()
    if(!form.email || !form.message) return alert('Fill both fields')
    setSent(true)
  }
  if(sent) return <div className="card">Thanks! We received your message.</div>
  return (
    <form onSubmit={submit} className="grid gap-3 max-w-lg">
      <h2 className="text-2xl font-bold">Contact us</h2>
      <input className="input" placeholder="Your email" value={form.email} onChange={e=> setForm({...form, email: e.target.value})} />
      <textarea className="input min-h-[120px]" placeholder="Message" value={form.message} onChange={e=> setForm({...form, message: e.target.value})} />
      <button className="btn btn-primary">Send</button>
    </form>
  )
}
