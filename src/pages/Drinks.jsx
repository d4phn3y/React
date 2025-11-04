import React, { useEffect, useState } from 'react';
import axios from 'axios'; 
import { Link } from 'react-router-dom';
import DrinkCard from "../components/DrinkCard";
import { getNameParam, urlHasNameParam } from '../helpers/url';

function Drinks() {
  const [drinks, setDrinks] = useState([]);
  const [search, setSearch] = useState('');
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");

  // useEffect per load fillestar
  useEffect(() => {
    if (urlHasNameParam()) {
      axios.get(`https://www.thecocktaildb.com/api/json/v1/1/filter.php?c=${encodeURIComponent(getNameParam())}`)
      .then((response) => setDrinks(response.data?.drinks || []))
      .catch((error) => console.log(error));
    } else {
      // perndryshe merr disa default (me shkronjen s)
      axios.get("https://www.thecocktaildb.com/api/json/v1/1/search.php?f=s")
        .then((response) => setDrinks(response.data?.drinks || []))
        .catch((error) => console.log(error));
    }

    // fetch kategorit per dropdown
    axios.get("https://www.thecocktaildb.com/api/json/v1/1/list.php?c=list")
      .then((res) => { const opts = res.data?.drinks || [];
        setCategories(opts);
      })
      .catch((err) => console.log(err));
  }, []);

  // search me Enter
  const handleSearch = (event) => {
    if (event.keyCode === 13) {
      axios.get(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${encodeURIComponent(search)}`)
      .then((response) => setDrinks(response.data?.drinks || [])) 
      .catch((error) => console.log(error));
    }
  };

  // filter sipas kategoris
  const handleCategoryFilter = (e) => {
    const value = (e.target.value ?? "").trim();
    setSelectedCategory(value);

    if (!value) {
      // reset -> kthe default
      axios.get("https://www.thecocktaildb.com/api/json/v1/1/search.php?f=s")
        .then((r) => setDrinks(r.data?.drinks || []))
        .catch(console.log);
      return;
    }

    axios.get(`https://www.thecocktaildb.com/api/json/v1/1/filter.php?c=${encodeURIComponent(value)}`)
    .then((res) => setDrinks(res.data?.drinks || []))
    .catch((err) => console.log(err));
  };

  return (
  <>
    <section className="bg-gradient-to-b from-slate-50 to-white">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-5">
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">Explore drinks</h1>
        </div>

        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <div className="relative flex-1">
            <input type="search" placeholder="Search by drink name (press Enter)" value={search} onKeyUp={handleSearch} onChange={(e) => setSearch(e.target.value)} className="w-full rounded-full border border-gray-300 bg-white pl-10 pr-28 py-2.5 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-gray-900"/>
            <svg viewBox="0 0 24 24" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="7" />
              <path d="M21 21l-4.3-4.3" />
            </svg>
            <Link to="/drinks" reloadDocument className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full border border-gray-300 bg-white px-3 py-1 text-xs hover:bg-gray-100" title="Clear search">
              Clear
            </Link>
          </div>

          {/* Category filter */}
          <div className="md:w-64">
            <div className="relative">
              <select value={selectedCategory} onChange={handleCategoryFilter} className="w-full appearance-none rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-gray-900">
                <option value="">Filter by category</option>
                {categories.map((cat) => (
                  <option key={cat.strCategory} value={cat.strCategory}>
                    {cat.strCategory}
                  </option>
                ))}
              </select>
              {/* chevron */}
              <svg
                viewBox="0 0 24 24"
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400"
                fill="none" stroke="currentColor" strokeWidth="2"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>

    {drinks && drinks.length ? (
      <div className="container mx-auto px-4 pb-12">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {drinks.map((drink) => (
            <DrinkCard key={drink.idDrink} {...drink} />
          ))}
        </div>
      </div>
    ) : (
      // Empty state elegant
      <div className="container mx-auto px-4 py-24">
        <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-10 text-center">
          <div className="mx-auto mb-3 grid h-10 w-10 place-content-center rounded-full bg-gray-100">
            <svg viewBox="0 0 24 24" className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="7" />
              <path d="M21 21l-4.3-4.3" />
            </svg>
          </div>
          <h3 className="font-medium">No drinks found</h3>
          <p className="text-sm text-gray-500">Try a different name or pick a category.</p>
        </div>
      </div>
    )}
  </>
)

}

export default Drinks;
