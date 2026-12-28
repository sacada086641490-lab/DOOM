import { Link } from "react-router";

export default function FoodCard({ item, addToCart }) {
  return (
    <div className="card">
      <Link
        className="card-details"
        to={`/menu/${item.id}`}
        aria-label={`View ${item.name} details`}
      >
        <img
          className={`photo${item.id === 14 ? " crucible-image" : ""}`}
          src={item.image}
          alt=""
        />
        <h2>{item.name}</h2>
        <p>${item.price.toFixed(2)}</p>
        {!item.available && <p className="sold-out">Sold Out</p>}
      </Link>
      {item.popular && <span className="popular-badge">POPULAR</span>}
      <button disabled={!item.available} onClick={() => addToCart(item)}>
        Add to Cart
      </button>
    </div>
  );
}
