import axios from 'axios'
import React, { useEffect, useState } from 'react'
import DrinkCard from '../components/DrinkCard'

function Alcoholic() {
  const [kind, setKind] = useState('Alcoholic')
  const [adrink, setAdrink] = useState([])

  useEffect(() => {
    axios.get(`https://www.thecocktaildb.com/api/json/v1/1/filter.php?a=${kind}`)
      .then((response) => setAdrink(response.data?.drinks ?? []))
      .catch(console.error)
  }, [kind])

  const title = kind === 'Alcoholic' ? 'Alcoholic' : 'Non-Alcoholic'

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-6">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
          <p className="text-sm text-gray-500">{adrink.length} drinks</p>
        </div>

        <div className="flex gap-2">
          <button onClick={() => setKind('Alcoholic')} className={`rounded-full border px-3 py-1 text-xs ${
              kind === 'Alcoholic' ? 'bg-gray-900 text-white border-gray-900' : 'border-gray-300 hover:bg-gray-100'}`}>
            Alcoholic
          </button>
          <button onClick={() => setKind('Non_Alcoholic')} className={`rounded-full border px-3 py-1 text-xs ${
              kind === 'Non_Alcoholic' ? 'bg-gray-900 text-white border-gray-900' : 'border-gray-300 hover:bg-gray-100'}`}>
            Non-Alcoholic
          </button>
        </div>
      </div>

      {adrink.length > 0 ? (
        <div className="container mx-auto my-12 grid grid-cols-4 gap-6">
          {adrink.map((d) => (
            <DrinkCard key={d.idDrink} {...d} strAlcoholic={kind === 'Alcoholic' ? 'Alcoholic' : 'Non-Alcoholic'}/>
          ))}
        </div>
      ) : (
        <div className="py-20 text-center text-gray-500">No drinks found.</div>
      )}
    </div>
  )
}

export default Alcoholic
