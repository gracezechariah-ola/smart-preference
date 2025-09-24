// ProductList.js
import React, { useEffect, useState } from 'react';
import client from '../graphs/client'
import { gql } from '@apollo/client';


const GET_PRODUCTS = gql`
  query GetAllProducts {
    getAllProducts {
      id
      make
      price
      description
      imageFile
    }
  }
`;


const ProductList = () => {
    const [products, setProducts] = useState([]);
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



    if (loading) return <p style={{ textAlign: 'center' }}>Loading products...</p>;
    if (error) return <p style={{ textAlign: 'center', color: 'red' }}>{error}</p>;


    return (
        <div className="product-list">
            {Array.isArray(products) && products.length > 0 ? (
                products.map((product) => (

                   <div key={product.id} style={styles.card}>
          <img src={product.imageFile} alt={product.make} style={styles.image} />
          <h2 style={styles.make}>{product.make}</h2>
          <p style={styles.description}>{product.description}</p>
          <p style={styles.price}>£{product.price}</p>
        </div>

                ))
            ) : (
                <p>No products found.</p>
            )}
        </div>
    );
};



// Inline styles
const styles = {
    container: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
        gap: '20px',
        padding: '20px',
    },
    card: {
        border: '1px solid #ddd',
        borderRadius: '10px',
        padding: '15px',
        textAlign: 'center',
        boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
        transition: 'transform 0.2s',
    },
    image: {
        width: '100%',
        height: '200px',
        objectFit: 'cover',
        borderRadius: '10px',
    },
    make: {
        fontSize: '18px',
        margin: '10px 0 5px 0',
    },
    description: {
        fontSize: '14px',
        color: '#555',
        height: '40px',
        overflow: 'hidden',
    },
    price: {
        fontSize: '16px',
        fontWeight: 'bold',
        marginTop: '10px',
    },
};

export default ProductList;
