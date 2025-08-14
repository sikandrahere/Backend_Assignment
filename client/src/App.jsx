import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import MongodbProducts from './components/MongodbProducts';
import ProductDetail from './components/ProductDetails';
import MySQLProducts from './components/MysqlProducts';

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<MongodbProducts/>} /> 
        <Route path="/:source" element={<MySQLProducts />} />
        <Route path="/:source/product/:id" element={<ProductDetail/>} />
      </Routes>
    </Router>
  );
}