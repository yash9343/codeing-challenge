import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function OrderSummary() {
  const { cart, change, clear } = useCart();
  const navigate = useNavigate();
  const items = Object.values(cart);
  const total = items.reduce((sum, i) => sum + i.qty * Number(i.price), 0);

  const checkout = () => {
    clear();
    navigate('/checkout');
  };

  return (
    <div className="overlay">
      <div className="dialog">
        <h2>Order Summary</h2>
        {items.map((i) => (
          <div className="row" key={i.name}>
            <span>{i.name} :</span>
            <span>{i.qty}</span>
            <div>
              <button className="qty" onClick={() => change(i, 1)}>+</button>
              <button className="qty minus" onClick={() => change(i, -1)}>−</button>
            </div>
          </div>
        ))}
        <p>Total (INR) : {total}</p>
        <div className="end">
          <button className="btn auto" disabled={!items.length} onClick={checkout}>SAVE AND CHECKOUT</button>
          <button className="link" onClick={() => navigate('/menu')}>CANCEL</button>
        </div>
      </div>
    </div>
  );
}