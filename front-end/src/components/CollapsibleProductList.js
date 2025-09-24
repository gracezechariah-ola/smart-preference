import React, { useEffect, useState } from 'react';


import './CollapsibleProductList.css';

import client from '../graphs/client'
import { gql } from '@apollo/client';


const GET_PRODUCTS = gql`
  query GetAllProducts {
    getAllProducts {
      id
      name
      make
      price
      description
      imageFile
    }
  }
`;

const CollapsibleProductList = () => {
    const [products, setProducts] = useState([]);
    const [openId, setOpenId] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await client.query({ query: GET_PRODUCTS });
                setProducts(response.data.getAllProducts);
            } catch (err) {
                setError(err);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    const toggleCard = (id) => {
        setOpenId(openId === id ? null : id);
    };

    if (loading) return <p>Loading products...</p>;
    if (error) return <p>Error loading products: {error.message}</p>;

    return (
        <div className="product-list">

            {Array.isArray(products) && products.length > 0 ? (
                products?.map((product) => (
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
                                <p className="product-make">{product.make}</p>
                                <p className="product-price">£{product.price}</p>
                                <p className="product-description">{product.description}</p>
                               <img src={product.imageFile} alt={product.make} className="product-image" />
                             </div>
                        )}
                    </div>


                ))
            ) : (
                <p>No products found.</p>
            )}
        </div>
    );
};

export default CollapsibleProductList;
