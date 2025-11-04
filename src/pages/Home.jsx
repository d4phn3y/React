import React, { useEffect, useState } from 'react'
import Slider from '../components/Slider'
import axios from "axios";
import CategoryCard from '../components/CategoryCard';

function Home() {
  const [categories, setCategories] = useState()

  useEffect(() => {
  axios.get('https://www.thecocktaildb.com/api/json/v1/1/list.php?c=list')
    .then(async (response) => {
      const list = response.data?.drinks || [];

      // 1) Shfaq kategorit
      const base = list.map(category => ({
        idCategory: category.strCategory,     
        strCategory: category.strCategory,
        strCategoryThumb: '',
        strCategoryDescription: '',
      }));
      setCategories(base);

      // 2) Merre thumb-in per secilen kategori, nja ka nja (anti-429)
      for (const category of list) {
        try {
          const r = await axios.get(`https://www.thecocktaildb.com/api/json/v1/1/filter.php?c=${encodeURIComponent(category.strCategory)}`);
          const firstThumb = r.data?.drinks?.[0]?.strDrinkThumb || '';

          // ndryshoje veq qat kategori
          setCategories(prev =>
            (prev || []).map(item =>
              item.strCategory === category.strCategory
                ? { ...item, strCategoryThumb: firstThumb }
                : item
            )
          );

          // me pushu mos me ra ne corps
          await new Promise(res => setTimeout(res, 250));
        } catch {
        }
      }
    })
    .catch(console.log);
}, []);



  return (
  <>
    <Slider />

    <section className="container mx-auto px-4 my-16">
      <div className="mb-8">
        <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
          Categories
        </h2>
        <p className="text-sm text-gray-500">
          Browse cocktail categories and discover new recipes
        </p>
      </div>


      <div className="grid gap-6 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {categories?.map((category) => (
          <CategoryCard key={category.strCategory} {...category} />
        ))}
      </div>
    </section>
  </>
)
}

export default Home
