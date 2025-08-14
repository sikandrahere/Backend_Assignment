import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { decrypt } from '../utils/encryption';
import axios from 'axios';

export default function MySQLProducts() {
  const { source } = useParams();
  const [products, setProducts] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    axios.get(`http://localhost:3000/api/${source}-products`)
      .then(res => {
        const decrypted = decrypt(res.data.encrypted);
        setProducts(decrypted);
      })
      .catch(err => {
        console.error(`${source.toUpperCase()} fetch failed:`, err.message);
        setError(`Failed to load ${source.toUpperCase()} products.`);
      });
  }, [source]);

  return (
    <div>
      <h2>{source.toUpperCase()} Products</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {products.map(p => (
        <div key={p.id} style={{ border: '1px solid', padding: '10px', marginBottom: '10px' }}>
          <h3>{p.title}</h3>
          <p>{p.category}</p>
          <Link to={`/${source}/product/${p.id}`}>View Details</Link>
        </div>
      ))}
    </div>
  );
}