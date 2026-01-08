import React, { useState, useEffect } from 'react';
import { Filter, ShoppingCart, Sun } from 'lucide-react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';

const Shop = () => {
    const { addToCart } = useCart();


    const [displayProducts, setDisplayProducts] = useState(products);
    const [selectedCategories, setSelectedCategories] = useState([]);
    const [priceRange, setPriceRange] = useState(100000);


    const categories = ['panels', 'batteries', 'modules', 'inverters'];

    const handleCategoryChange = (category) => {
        setSelectedCategories(prev => {
            if (prev.includes(category)) {
                return prev.filter(c => c !== category);
            } else {
                return [...prev, category];
            }
        });
    };

    const handlePriceChange = (e) => {
        setPriceRange(Number(e.target.value));
    };

    const applyFilters = () => {
        let filtered = products;


        if (selectedCategories.length > 0) {
            filtered = filtered.filter(product => selectedCategories.includes(product.category));
        }


        filtered = filtered.filter(product => product.price <= priceRange);

        setDisplayProducts(filtered);
    };

    return (
        <div style={{ padding: '4rem 0' }}>
            <div className="container">
                <h1 style={{ fontSize: '2.5rem', marginBottom: '2rem', color: 'var(--color-secondary)' }}>Shop Solar Products</h1>

                <div style={{ display: 'grid', gridTemplateColumns: '250px 1fr', gap: '3rem' }}>


                    <aside>
                        <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '1rem', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid #E2E8F0' }}>
                                <Filter size={20} />
                                <h3 style={{ fontSize: '1.1rem' }}>Filters</h3>
                            </div>

                            <div style={{ marginBottom: '2rem' }}>
                                <h4 style={{ marginBottom: '1rem', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#64748B' }}>Categories</h4>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                    {categories.map(cat => (
                                        <label key={cat} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', textTransform: 'capitalize' }}>
                                            <input
                                                type="checkbox"
                                                checked={selectedCategories.includes(cat)}
                                                onChange={() => handleCategoryChange(cat)}
                                            /> {cat}
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <div style={{ marginBottom: '2rem' }}>
                                <h4 style={{ marginBottom: '1rem', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#64748B' }}>Max Price: ₹{priceRange.toLocaleString('en-IN')}</h4>
                                <input
                                    type="range"
                                    min="0"
                                    max="100000"
                                    step="100"
                                    value={priceRange}
                                    onChange={handlePriceChange}
                                    style={{ width: '100%' }}
                                />
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: '#64748B', marginTop: '0.5rem' }}>
                                    <span>₹0</span>
                                    <span>₹1,00,000</span>
                                </div>
                            </div>

                            <button
                                className="btn btn-primary"
                                style={{ width: '100%' }}
                                onClick={applyFilters}
                            >
                                Apply Filters
                            </button>
                        </div>
                    </aside>


                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' }}>
                        {displayProducts.length > 0 ? (
                            displayProducts.map(product => (
                                <div key={product.id} style={{ backgroundColor: 'white', borderRadius: '1rem', overflow: 'hidden', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', transition: 'transform 0.2s' }}>
                                    <Link to={`/product/${product.id}`} style={{ height: '220px', backgroundColor: '#F8FAFC', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                                        <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    </Link>
                                    <div style={{ padding: '1.5rem' }}>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--color-accent)', fontWeight: 600, marginBottom: '0.5rem', textTransform: 'uppercase' }}>{product.category}</div>
                                        <Link to={`/product/${product.id}`}>
                                            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--color-secondary)' }}>{product.name}</h3>
                                        </Link>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.5rem' }}>
                                            <span style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-primary)' }}>₹{product.price.toLocaleString('en-IN')}</span>
                                            <button
                                                className="btn btn-secondary"
                                                style={{ padding: '0.5rem 0.75rem', borderRadius: '50%' }}
                                                onClick={() => addToCart(product)}
                                            >
                                                <ShoppingCart size={20} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '4rem' }}>
                                <h3 style={{ color: '#64748B' }}>No products found with these filters.</h3>
                            </div>
                        )}
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Shop;
