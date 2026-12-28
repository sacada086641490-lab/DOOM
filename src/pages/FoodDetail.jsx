import { useParams, Link } from "react-router";
import { menu } from "../data/menu.js";

export default function FoodDetail({ addToCart }) {
  const { id } = useParams();
  // useParams gives a string, so convert it to a number
  const item = menu.find((m) => m.id === Number(id));

  if (!item) {
    return (
      <section>
        <h1>Item not found</h1>
        <Link to="/menu">Back to Menu</Link>
      </section>
    );
  }

  return (
    <section>
      <img
        className={`photo large${item.id === 14 ? " crucible-image" : ""}`}
        src={item.image}
        alt={item.name}
      />
      <h1>{item.name}</h1>
      {item.subtitle && <p className="detail-subtitle">{item.subtitle}</p>}
      {item.description && <p className="detail-description">{item.description}</p>}
      {item.category && <p>Category: {item.category}</p>}
      <p>Price: ${item.price.toFixed(2)}</p>
      {!item.available && <p className="sold-out">Sold Out</p>}
      <button disabled={!item.available} onClick={() => addToCart(item)}>
        Add to Cart
      </button>
      <p><Link to="/menu">Back to Menu</Link></p>
    </section>
  );
}
