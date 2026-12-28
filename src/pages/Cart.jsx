import { useState } from "react";
import { Link } from "react-router";

export default function Cart({ cart, changeQty, removeItem, clearCart }) {
  const [form, setForm] = useState({ name: "", phone: "", time: "" });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  const total = cart.reduce((sum, c) => sum + c.price * c.qty, 0);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const found = {};
    if (form.name.trim() === "") found.name = "Please enter your name";
    if (!/^\d{9,10}$/.test(form.phone)) found.phone = "Phone must be 9 to 10 digits";
    if (form.time === "") found.time = "Please choose a pickup time";
    setErrors(found);

    if (Object.keys(found).length === 0) {
      setMessage(`Thank you, ${form.name.trim()}! Your order will be ready at ${form.time}.`);
      clearCart();
    }
  }

  // Check success first, because the cart is empty after ordering
  if (message && cart.length === 0) {
    return (
      <section>
        <p className="success">{message}</p>
        <Link className="button" to="/menu">Go to Menu</Link>
      </section>
    );
  }

  if (cart.length === 0) {
    return (
      <section>
        <h1>Your cart is empty</h1>
        <Link className="button" to="/menu">Go to Menu</Link>
      </section>
    );
  }

  return (
    <section>
      <h1>Cart</h1>
      {cart.map((c) => (
        <div className="row" key={c.id}>
          <img className="thumb" src={c.image} alt={c.name} />
          <span>{c.name}</span>
          <button aria-label="Decrease" onClick={() => changeQty(c.id, -1)}>−</button>
          <span>{c.qty}</span>
          <button aria-label="Increase" onClick={() => changeQty(c.id, 1)}>+</button>
          <span>${(c.price * c.qty).toFixed(2)}</span>
          <button onClick={() => removeItem(c.id)}>Remove</button>
        </div>
      ))}
      <h2>Total: ${total.toFixed(2)}</h2>
      <p><Link className="button" to="/menu">Go to Menu</Link></p>

      <form onSubmit={handleSubmit} noValidate>
        <label>
          Name
          <input name="name" value={form.name} onChange={handleChange} />
        </label>
        {errors.name && <p className="error">{errors.name}</p>}

        <label>
          Phone
          <input name="phone" type="tel" value={form.phone} onChange={handleChange} />
        </label>
        {errors.phone && <p className="error">{errors.phone}</p>}

        <label>
          Pickup time
          <select name="time" value={form.time} onChange={handleChange}>
            <option value="">Choose a time</option>
            <option value="11:30">11:30</option>
            <option value="12:00">12:00</option>
            <option value="12:30">12:30</option>
          </select>
        </label>
        {errors.time && <p className="error">{errors.time}</p>}

        <button type="submit">Place Order</button>
      </form>
    </section>
  );
}
