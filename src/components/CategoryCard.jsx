import React from 'react'
import { Link } from 'react-router-dom'

function CategoryCard({ strCategory, strCategoryThumb }) {
  return (
    <Link to={`/drinks?name=${encodeURIComponent(strCategory)}`} className="group block overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:shadow-lg"
    >
      <div className="relative aspect-[4/3]">
        {!strCategoryThumb && (
          <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-gray-200 to-gray-100" />
        )}

        {strCategoryThumb && (
          <img src={`${strCategoryThumb}/preview`} alt={strCategory} className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-700" onLoad={(e) => e.currentTarget.classList.remove('opacity-0')} onError={(e) => (e.currentTarget.style.display = 'none')}/>
        )}

        <span className="absolute left-3 top-3 rounded-full bg-white/85 px-2 py-0.5 text-[10px] uppercase tracking-wide">
          Category
        </span>
      </div>

      <div className="p-4">
        <h3 className="font-medium truncate transition group-hover:text-blue-600">
          {strCategory}
        </h3>
        <p className="mt-1 text-xs text-gray-500">Tap to explore</p>
      </div>
    </Link>
  )
}

export default CategoryCard
