import React from 'react';
import { Zap, Battery, Sun, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';

const Home = () => {
    const { addToCart } = useCart();

    return (
        <div>

            <section style={{
                backgroundColor: 'var(--color-secondary)',
                color: 'white',
                padding: '6rem 0',
                backgroundImage: 'linear-gradient(rgba(0,43,91,0.9), rgba(0,43,91,0.8)), url("https://images.unsplash.com/photo-1509391366360-2e959784a276?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80")',
                backgroundSize: 'cover',
                backgroundPosition: 'center'
            }}>
                <div className="container" style={{ textAlign: 'center', maxWidth: '800px' }}>
                    <h1 style={{ fontSize: '3.5rem', marginBottom: '1.5rem', fontWeight: 700 }}>Power Your Future With Solar</h1>
                    <p style={{ fontSize: '1.25rem', marginBottom: '2.5rem', color: '#E2E8F0' }}>
                        Premium solar panels, batteries, and energy solutions for a sustainable home using the latest green technology.
                    </p>
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                        <Link to="/shop" className="btn btn-primary" style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}>Shop Now</Link>
                    </div>
                </div>
            </section>


            <section style={{ padding: '5rem 0' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                        <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: 'var(--color-secondary)' }}>Why Choose SolarStore?</h2>
                        <p style={{ color: 'var(--color-text-light)' }}>Leading the way in renewable energy solutions</p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                        <div style={{ padding: '2rem', backgroundColor: 'white', borderRadius: '1rem', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
                            <div style={{ width: '50px', height: '50px', backgroundColor: '#FEF3C7', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                                <Sun color="#D97706" size={24} />
                            </div>
                            <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem' }}>High Efficiency</h3>
                            <p style={{ color: 'var(--color-text-light)' }}>Our panels deliver maximum energy output even in low-light conditions.</p>
                        </div>

                        <div style={{ padding: '2rem', backgroundColor: 'white', borderRadius: '1rem', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
                            <div style={{ width: '50px', height: '50px', backgroundColor: '#D1FAE5', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                                <Battery color="#059669" size={24} />
                            </div>
                            <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem' }}>Advanced Storage</h3>
                            <p style={{ color: 'var(--color-text-light)' }}>State-of-the-art battery systems to keep your home powered 24/7.</p>
                        </div>

                        <div style={{ padding: '2rem', backgroundColor: 'white', borderRadius: '1rem', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
                            <div style={{ width: '50px', height: '50px', backgroundColor: '#DBEAFE', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                                <Zap color="#2563EB" size={24} />
                            </div>
                            <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem' }}>Smart Management</h3>
                            <p style={{ color: 'var(--color-text-light)' }}>Monitor and control your energy usage with our smart module systems.</p>
                        </div>
                    </div>
                </div>
            </section>


            <section style={{ padding: '5rem 0', backgroundColor: '#F1F5F9' }}>
                <div className="container">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', marginBottom: '3rem' }}>
                        <div>
                            <h2 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', color: 'var(--color-secondary)' }}>Best Sellers</h2>
                            <p style={{ color: 'var(--color-text-light)' }}>Top rated products for your solar setup</p>
                        </div>
                        <Link to="/shop" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-primary)', fontWeight: 600 }}>
                            View All <ArrowRight size={20} />
                        </Link>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' }}>
                        {products.slice(0, 4).map((product) => (
                            <div key={product.id} style={{ backgroundColor: 'white', borderRadius: '1rem', overflow: 'hidden', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}>
                                <Link to={`/product/${product.id}`} style={{ height: '200px', backgroundColor: '#E2E8F0', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                                    <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                </Link>
                                <div style={{ padding: '1.5rem' }}>
                                    <div style={{ fontSize: '0.8rem', color: 'var(--color-accent)', fontWeight: 600, marginBottom: '0.5rem', textTransform: 'uppercase' }}>{product.category}</div>
                                    <Link to={`/product/${product.id}`}>
                                        <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>{product.name}</h3>
                                    </Link>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem' }}>
                                        <span style={{ fontSize: '1.25rem', fontWeight: 700 }}>₹{product.price.toLocaleString('en-IN')}</span>
                                        <button
                                            className="btn btn-secondary"
                                            style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}
                                            onClick={() => addToCart(product)}
                                        >
                                            Add to Cart
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
