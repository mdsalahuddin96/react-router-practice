import React from 'react';
import { useLoaderData } from 'react-router';
import ProductCard from './ProductCard';

const Products = () => {
    const products=useLoaderData();
    return (
        <div className='grid grid-cols-3 gap-4 my-5'>
            {products.map(product=><ProductCard key={product.id} product={product}></ProductCard>)}
        </div>
    );
};

export default Products;