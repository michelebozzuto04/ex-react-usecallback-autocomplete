import React, { useCallback, useEffect, useState } from 'react';
import { IoArrowBackOutline } from "react-icons/io5";

function App() {

  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState('');
  const [showProduct, setShowProduct] = useState(false);
  const [singleProduct, setSingleProduct] = useState({});


  const getProducts = async (query) => {
    const response = await fetch(`http://localhost:3333/products?search=${query}`);
    const data = await response.json();
    setProducts(data);
    console.log(data);
  };

  const getSingleProduct = async (id) => {
    const response = await fetch(`http://localhost:3333/products/${id}`);
    const data = await response.json();
    setSingleProduct(data);
    console.log(data);
  };

  const debounce = (func, delay) => {
    let timeoutId;
    return (...args) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => func(...args), delay);
    };
  };

  const handleSearch = useCallback(
    debounce((query) => {
      console.log(`Fetching results for ${query}`);
      getProducts(query);
    }, 300),
    []
  );

  const handleChange = (e) => {
    setQuery(e.target.value);
    setShowProduct(false)
    handleSearch(e.target.value);
  };

  const handleProductClick = (id) => {
    setShowProduct(true)
    getSingleProduct(id);
  }

  return (
    <div className='container'>
      <h1>Autocomplete</h1>
      <input
        value={query}
        onChange={(e) => handleChange(e)}
        type="text"
        placeholder='Cerca prodotti...'
      />
      {query.length > 0 && !showProduct && (
        <div className='suggestionContainer'>
          <ul className='suggestionList'>
            {products.map((p) => (
              <li
                key={p.id}
                className='suggestionItem'
                onClick={() => handleProductClick(p.id)}
              >
                {p.name}
              </li>
            ))}
          </ul>
        </div>
      )}

      {query.length > 0 && showProduct && (
        <div className='productContainer'>
          <div
            onClick={() => setShowProduct(false)}
            className='backButton'
          >
            <IoArrowBackOutline />
          </div>
          <img src={singleProduct.image} />
          <h2>{singleProduct.name}</h2>
          <p>Brand: <strong>{singleProduct.brand}</strong></p>
          <p>{singleProduct.description}</p>
          <h3>{singleProduct.price}€</h3>
        </div>
      )}
    </div>
  )
}

export default App