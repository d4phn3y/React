import { useLocalStorage } from '@uidotdev/usehooks'
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

function Drink() {
  const [card, setCard] = useLocalStorage('card', [])
  const [drink, setDrink] = useState(null)
  const [qty, setQty] = useState(1)
  const { id } = useParams()

  useEffect(() => {
    axios
      .get(`https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${id}`)
      .then((response) => setDrink(response.data?.drinks?.[0] || null))
      .catch((error) => console.log(error))
  }, [id])

  if (!drink) return <div className="container mx-auto my-12">Loading...</div>

  //masat
  const ingredients = Array.from({ length: 15 }, (_, i) => {
    const ing = drink[`strIngredient${i + 1}`]
    const mea = drink[`strMeasure${i + 1}`]
    return ing ? { ing, mea: mea || "" } : null
  }).filter(Boolean)

  // cart
  const handleAddToCart = (e) => {
    e.preventDefault()
    if (card.length) {
    // kontrollo nese ekziston pija ne cart
    if (card.some(item => item.idDrink == id)) {
      setCard(card.map(item => {
        if (item.idDrink == id) {
          return { ...item, qty: item.qty + qty } // update qty
        } else {
          return item // kthe objektin e pandryshuar
        }
      }))
    } else {
      setCard([...card, { ...drink, qty: qty }]) // shto t re
    }
  } else {
    setCard([{ ...drink, qty: qty }]) // fillo cart me itemin e par
  }
  alert(`${drink.strDrink} was added to card`)
}

return (
  <div className="container mx-auto px-4 py-10">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
      {/* Foto / Card */}
      <div className="rounded-3xl overflow-hidden border border-gray-200 bg-white shadow-md">
        <img src={drink.strDrinkThumb} alt={drink.strDrink} className="w-full h-full object-cover"/>
      </div>

      {/* Detajet */}
      <div className="space-y-6">
        {/* Titulli + badge-t */}
        <div>
          <h1 className="text-4xl font-semibold tracking-tight text-gray-900">
            {drink.strDrink}
          </h1>
          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
            {drink.strCategory && (
              <span className="rounded-full border border-gray-300 bg-white px-3 py-1 text-gray-700">
                <i className="fa-solid fa-list mr-1 text-gray-400" /> {drink.strCategory}
              </span>
            )}
            {drink.strAlcoholic && (
              <span className="rounded-full border border-gray-300 bg-white px-3 py-1 text-gray-700">
                <i className="fa-solid fa-wine-glass mr-1 text-gray-400" /> {drink.strAlcoholic}
              </span>
            )}
            {drink.strGlass && (
              <span className="rounded-full border border-gray-300 bg-white px-3 py-1 text-gray-700">
                <i className="fa-solid fa-martini-glass mr-1 text-gray-400" /> {drink.strGlass}
              </span>
            )}
          </div>
        </div>

        {/* Instructions box */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <h3 className="text-lg font-semibold">Instructions</h3>
          <p className="mt-2 text-gray-600 leading-relaxed">
            {drink.strInstructions}
          </p>
        </div>

        {/* Ingredients */}
        {ingredients.length > 0 && (
          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <h3 className="text-lg font-semibold">Ingredients</h3>
            <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
              {ingredients.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-center justify-between rounded-xl bg-gray-50 px-3 py-2"
                >
                  <span className="font-medium text-gray-900">{item.ing}</span>
                  {item.mea && (
                    <span className="text-xs text-gray-600">{item.mea}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Add to cart */}
        <form className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center" onSubmit={handleAddToCart}>
          <input type="number" name="qty" min="1" max="100" value={qty} onChange={(e) =>
              setQty(parseInt(e.target.value || "1", 10))
            } className="w-full sm:w-28 rounded-xl border border-gray-300 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900" placeholder="Qty"/>
          <button type="submit" className="inline-flex justify-center rounded-xl bg-gray-900 text-white px-6 py-2.5 text-sm font-medium transition hover:bg-black">
            Add to cart
          </button>
        </form>
      </div>
    </div>
  </div>
)
}

export default Drink