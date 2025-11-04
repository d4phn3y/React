import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

export default function Favorites() {
  const [drinks, setDrinks] = useState([])
  const [i, setI] = useState(0)

  useEffect(() => {
    axios.get('https://www.thecocktaildb.com/api/json/v1/1/filter.php?c=Cocktail')
      .then(response => setDrinks(response.data?.drinks || []))
      .catch(console.error)
  }, [])

  // auto-rotate çdo 3s
  useEffect(() => {
    if (drinks.length < 2) return
    const id = setInterval(() => setI(v => (v + 1) % drinks.length), 3000)
    return () => clearInterval(id)
  }, [drinks.length])

  if (!drinks.length) {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-2xl font-semibold mb-4">Favorites</h1>
        <div className="py-20 text-center text-gray-500">No drinks found.</div>
      </div>
    )
  }

  const a = drinks[i]
  const b = drinks[(i + 1) % drinks.length]

  return (
  <div className="container mx-auto px-4 py-10">
    <div className="mb-6 flex items-baseline justify-between">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Favorites</h1>
        <p className="text-sm text-gray-500">Auto-rotating popular picks</p>
      </div>
    </div>


    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {[a, b].map((d, idx) => (
        <Link key={d.idDrink} to={`/drinks/${d.idDrink}`} className="block">
          <article className="rounded-3xl border border-gray-200 bg-white shadow-sm overflow-hidden">
            <div className={`flex flex-col md:flex-row md:items-stretch ` + (idx % 2 ? 'md:flex-row-reverse' : '')}>
              <div className="md:w-1/2 relative h-64 md:h-72">
                <img src={d.strDrinkThumb}  alt={d.strDrink}  className="absolute inset-0 h-full w-full object-cover"/>
              </div>

              <div className="md:w-1/2 p-5 md:p-7 flex flex-col justify-center">
                <span className="mb-2 inline-block rounded-full border border-gray-300 bg-white px-2.5 py-0.5 text-[10px] uppercase tracking-wide text-gray-700">
                  Popular
                </span>
                <h3 className="text-2xl font-semibold text-gray-900">{d.strDrink}</h3>
                <p className="mt-2 text-sm text-gray-600">
                  Discover the recipe and ingredients.
                </p>
                <span className="mt-4 inline-flex items-center gap-1 self-start rounded-xl bg-gray-900 px-4 py-2 text-xs text-white hover:bg-black">
                  View
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </span>
              </div>
            </div>
          </article>
        </Link>
      ))}
    </div>
  </div> 
)
}