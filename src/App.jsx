import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error(err));
  }, [])

  return (
    <div>
      <ul className="products-list">
        {products.map(prod => (
          <li key={prod.id} className='uli'>
            <img src={prod.image} alt={prod.title} />
            <p>{prod.title}</p>
            <p>${prod.price}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
