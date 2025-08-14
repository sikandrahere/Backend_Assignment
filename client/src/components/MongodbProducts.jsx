import { useEffect, useState } from 'react';
import { decrypt } from '../utils/encryption';
import { Link } from 'react-router-dom';
import axios from 'axios';

export default function MongodbProducts() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    axios.get('http://localhost:3000/api/mongodb-products')
      .then(res => {
        const decrypted = decrypt(res.data.encrypted);
        setProducts(decrypted);
      })
      .catch(err => {
        console.error('MongoDB fetch failed:', err.message);
        setError('Failed to load MongoDB products.');
      });
  }, []);

  return (
    <div >
      <h2>MongoDB Products</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {products.map(p => (
        <div key={p.id} style={{ border: '1px solid', padding: '10px', marginBottom: '10px' }}>
          <h3>{p.title}</h3>
          <p>{p.category}</p>
          <Link to={`/mongodb/product/${p.id}`}>View Details</Link>
        </div>
      ))}
    </div>
  );
}