import { useCart } from '../context/CartContext';

export default function FoodCard({ item }) {
  const { cart, change } = useCart();
  const qty = cart[item.name]?.qty || 0;

  return (
    <article className="food">
      <img src={`/assets/${item.image}`} alt={item.name} />
      <div className="info">
        <h2>{item.name}</h2>
        <p>Price: {item.price}</p>
        {qty > 0 && (
          <>
            <p>Total: {qty}</p>
            <p>Cost (INR): {qty * Number(item.price)}</p>
          </>
        )}
      </div>
      <div className="actions">
        <button className="qty" onClick={() => change(item, 1)}>+</button>
        <button className="qty minus" disabled={!qty} onClick={() => change(item, -1)}>−</button>
      </div>
    </article>
  );
}