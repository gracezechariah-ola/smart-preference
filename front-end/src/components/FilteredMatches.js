
import React, { useEffect, useState } from 'react';

import client from '../graphs/client'
import { gql } from '@apollo/client';

import './FilteredMatches.css';



const FILTERED_PRODUCTS_QUERY = gql`
  query GetHeadphonesFullFilter($maxPrice: Float, $colour: String,   $descfeature: [String!], $match: String) {
    getHeadphonesFullFilter (
        price: $maxPrice,
        colour: $colour,
        descfeature: $descfeature,  match: $match)  {
      id
      name
      price
      make
      description
      imageFile
      colour
    }
  }
`;


const FilterMatches = ({ price, colour, descfilter }) => {
  const [products, setProducts] = useState([]);
  const [openId, setOpenId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError(null);
      try {   
             
 const features = descfilter
    .split(",")
    .map(item => item.replace(/['"]+/g, "").trim());  // Format for GraphQL - ['Earbuds', 'Wired']
     //  "OR"  match any not all
        
        const response = await client.query({
          query: FILTERED_PRODUCTS_QUERY,
          variables: {
            price: Number(price),
            colour: colour === 'any' ? null : colour,
             descfeature: features, match: "AND" },
          fetchPolicy: 'no-cache', // ensure latest data
        });
        setProducts(response.data.getHeadphonesFullFilter);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    // console.log({ price });
    // console.log({ colour });
    // console.log({ descfeature });
    

    fetchProducts();
  }, [price, colour, descfilter]);



  const toggleCard = (id) => {
    setOpenId(openId === id ? null : id);
  };

  if (loading) return <p>Loading products...</p>;
  if (error) return <p>Error: {error.message}</p>;
  if (!products.length) return <p>No products match your filters.</p>;


  return (
    <div className="grid-container">
      {products.map((product) => (
        <div
          className={`product-card ${openId === product.id ? 'open' : ''}`}
          key={product.id}
          onClick={() => toggleCard(product.id)}
        >
          <div className="product-header">
            <h2>{product.name}</h2>
            <span className="toggle-icon">{openId === product.id ? '-' : '+'}</span>
          </div>
          {openId === product.id && (
            <div className="product-body">
              <img src={product.imageFile} alt={product.name} className="product-image" />
              <p className="product-price">£{product.price}</p>
              <p><strong>Colour:</strong> {product.colour}</p>
              <p className="product-make">{product.make}</p>
              <p className="product-description">{product.description}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default FilterMatches;
