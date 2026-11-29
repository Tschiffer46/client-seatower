import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="max-w-xl mx-auto px-4 py-24 text-center">
      <h1 className="text-4xl font-bold text-navy mb-3">Sidan finns inte</h1>
      <p className="text-slate-600 mb-8">Den kan ha flyttat när hemsidan gjordes om.</p>
      <Link to="/" className="bg-navy text-white px-6 py-3 rounded-full font-semibold">Till startsidan</Link>
    </div>
  )
}
