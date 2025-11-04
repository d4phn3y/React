import axios from 'axios';
import React, { useEffect } from 'react'
import { Link } from 'react-router-dom';

function DrinkCard({ idDrink, strDrink, strCategory, strDrinkThumb, strAlcoholic, strGlass }) {






  return (
    <>
    <Link to={`/drinks/${idDrink}`} className="p-4 rounded-xl space-y-5 border border-gray-300 text-gray-700 font-semibold">
      <img src={strDrinkThumb} alt={strDrink} className="rounded-xl" />
      <p className="text-blue-500 font-semibold text-xl">{strDrink}</p> {}
      <div className="flex items-center gap-4">
        {strCategory && (
          <span><i className="fa-solid fa-list text-gray-300"></i> {strCategory}</span>
        )}
        {strAlcoholic && (
          <span><i className="fa-solid fa-martini-glass"></i> {strAlcoholic}</span>
        )}
        {strGlass && (
          <span><i className="fa-solid fa-beer-mug-empty"></i> {strGlass}</span>
        )}
      </div>
    </Link>

    </>
  

  );
}


export default DrinkCard
