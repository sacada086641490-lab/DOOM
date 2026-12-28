import { useState } from "react";
import { menu } from "../data/menu.js";
import FoodCard from "../components/FoodCard.jsx";

export default function Menu({ addToCart }) {
  const [search, setSearch] = useState("");
  const results = menu.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section>
      <h1>Menu</h1>
      <input
        aria-label="Search food"
        placeholder="Search food"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {results.length === 0 ? (
        <p>No food found</p>
      ) : (
        <div className="grid">
          {results.map((item) => (
            <FoodCard key={item.id} item={item} addToCart={addToCart} />
          ))}
        </div>
      )}
    </section>
  );
}
