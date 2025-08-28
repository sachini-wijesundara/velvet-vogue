import { Link } from 'react-router-dom'
export default function NotFound(){
  return (
    <div className="grid place-items-center py-20 text-center">
      <div>
        <h1 className="text-5xl font-black">404</h1>
        <p className="opacity-70">This page could not be found.</p>
        <Link to="/" className="btn btn-primary mt-6">Back home</Link>
      </div>
    </div>
  )
}
