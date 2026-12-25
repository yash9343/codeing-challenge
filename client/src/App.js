import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import OrderSummary from './components/OrderSummary';
import Register from './pages/Register';
import Login from './pages/Login';
import Home from './pages/Home';
import FoodItems from './pages/FoodItems';
import ThankYou from './pages/ThankYou';
import './App.css';

const Private = ({ children }) =>
  localStorage.getItem('user') ? children : <Navigate to="/login" replace />;

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/signup" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Private><Home /></Private>} />
          <Route path="/menu" element={<Private><FoodItems /></Private>} />
          <Route path="/order-summary" element={<Private><FoodItems /><OrderSummary /></Private>} />
          <Route path="/checkout" element={<Private><ThankYou /></Private>} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}