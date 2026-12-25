import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <main className="home">
      <h1>Welcome to Food's Kitchen</h1>
      <Link className="btn auto" to="/menu">GO TO MENU</Link>
    </main>
  );
}