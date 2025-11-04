import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Slider() {
  const [drink, setDrink] = useState(null);

  useEffect(() => {
    // slide inicial kur komponenta bahet mound
      axios.get(`https://www.thecocktaildb.com/api/json/v1/1/random.php`)
        .then(response => setDrink(response.data.drinks[0]))
        .catch(error => console.log(error))

    const slider = setInterval(() => {
      axios.get(`https://www.thecocktaildb.com/api/json/v1/1/random.php`)
        .then(response => setDrink(response.data.drinks[0]))
        .catch(error => console.log(error))
    }, 4000)

    return () => {
      clearInterval(slider);
    }
  }, []);


  return (
  <>
    {drink && (
      <main className="relative">
        <div className="absolute inset-0 -z-10">
          <img src={drink.strDrinkThumb} alt="" className="h-[520px] w-full object-cover opacity-30 blur-sm"/>
          <div className="absolute inset-0 bg-gradient-to-b from-white/80 to-white" />
        </div>

        <div className="container mx-auto px-4 py-10">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            {/* karta e fotos */}
            <div className="order-2 md:order-1">
              <div className="rounded-3xl overflow-hidden border border-gray-200 bg-white shadow-md">
                <img src={drink.strDrinkThumb} alt={drink.strDrink} className="w-full aspect-[4/3] object-cover"
                />
              </div>
            </div>

            <div className="order-1 md:order-2">
              <h1 className="text-4xl md:text-5xl font-semibold text-gray-900 tracking-tight">
                {drink.strDrink}
              </h1>

              <div className="mt-3 flex flex-wrap gap-2 text-xs">
                {drink.strAlcoholic && (
                  <span className="rounded-full border border-gray-300 px-3 py-1 bg-white">
                    {drink.strAlcoholic}
                  </span>
                )}
                {drink.strCategory && (
                  <span className="rounded-full border border-gray-300 px-3 py-1 bg-white">
                    {drink.strCategory}
                  </span>
                )}
                {drink.strGlass && (
                  <span className="rounded-full border border-gray-300 px-3 py-1 bg-white">
                    {drink.strGlass}
                  </span>
                )}
              </div>

              <p className="mt-4 text-gray-600 leading-relaxed line-clamp-4">
                {drink.strInstructions}
              </p>

              <Link to={`/drinks/${drink.idDrink}`} className="mt-6 inline-block rounded-xl bg-gray-900 text-white px-6 py-2.5 text-sm hover:bg-black transition">
                Read more
              </Link>
            </div>
          </div>
        </div>
      </main>
    )}
  </>
)

}

export default Slider;