import React, { useCallback, useEffect, useState } from 'react'

function App() {

  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState('');

  const getProducts = async (query) => {
    const response = await fetch(`http://localhost:3333/products?search=${query}`);
    const data = await response.json();
    setProducts(data);
    console.log(data);
  };

  useEffect(() => {
    getProducts(query);
  }, [query])

  return (
    <div className='container'>
      <h1>Autocomplete</h1>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        type="text"
        placeholder='Cerca prodotti...'
      />
      {query.length > 0 && (
        <div className='suggestionContainer'>
          <ul className='suggestionList'>
            {products.map((p) => (
              <li
                key={p.id}
                className='suggestionItem'
              >
                {p.name}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export default App