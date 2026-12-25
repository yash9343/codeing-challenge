import { useEffect, useState } from 'react';
import FoodCard from '../components/FoodCard';

export default function FoodItems() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('./data/feeds.json')
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then(setItems)
      .catch(() => setError('Could not load food items'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="status">Loading...</p>;
  if (error) return <p className="status error">{error}</p>;

  return (
    <main className="grid">
      {items.map((item) => <FoodCard key={item.name} item={item} />)}
    </main>
  );
}