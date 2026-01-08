import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Check, ShoppingCart, Star } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';

const ProductDetails = () => {
    const { addToCart } = useCart();
    const { id } = useParams();
    const product = products.find(p => p.id === parseInt(id));

    if (!product) {
        return <div className="container" style={{ padding: '4rem 0' }}>Product not found</div>;
    }

    return (
        <div style={{ padding: '4rem 0', backgroundColor: '#F8FAFC' }}>
            <div className="container">
                <Link to="/shop" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', color: '#64748B' }}>
                    <ArrowLeft size={20} /> Back to Shop
                </Link>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', backgroundColor: 'white', padding: '2rem', borderRadius: '1rem', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>

                    <div style={{ borderRadius: '1rem', overflow: 'hidden', backgroundColor: '#F1F5F9' }}>
                        <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>

                    <div>
                        <div style={{ color: 'var(--color-primary)', fontWeight: 600, textTransform: 'uppercase', fontSize: '0.9rem', marginBottom: '0.5rem' }}>{product.category}</div>
                        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: 'var(--color-secondary)' }}>{product.name}</h1>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem' }}>
                            <div style={{ display: 'flex', color: '#FDB813' }}>
                                <Star size={20} fill="#FDB813" />
                                <Star size={20} fill="#FDB813" />
                                <Star size={20} fill="#FDB813" />
                                <Star size={20} fill="#FDB813" />
                                <Star size={20} fill="#FDB813" />
                            </div>
                            <span style={{ color: '#64748B' }}>(24 reviews)</span>
                        </div>

                        <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--color-secondary)', marginBottom: '1.5rem' }}>
                            ₹{product.price.toLocaleString('en-IN')}
                        </div>

                        <p style={{ color: '#475569', lineHeight: '1.7', marginBottom: '2rem' }}>
                            {product.description}
                        </p>

                        <ul style={{ listStyle: 'none', marginBottom: '2rem' }}>
                            <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem', color: '#475569' }}>
                                <Check size={20} color="var(--color-accent)" /> In Stock
                            </li>
                            <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem', color: '#475569' }}>
                                <Check size={20} color="var(--color-accent)" /> 25-Year Warranty
                            </li>
                            <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem', color: '#475569' }}>
                                <Check size={20} color="var(--color-accent)" /> Free Shipping
                            </li>
                        </ul>

                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <button
                                className="btn btn-primary"
                                style={{ flex: 1, padding: '1rem', fontSize: '1.1rem' }}
                                onClick={() => addToCart(product)}
                            >
                                Add to Cart
                            </button>
                            <button className="btn" style={{ border: '2px solid #E2E8F0', padding: '1rem' }}>
                                <ShoppingCart size={24} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
