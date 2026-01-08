import React from 'react';
import { Trash2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Cart = () => {
    const { cart, removeFromCart, updateQuantity, getCartTotal } = useCart();
    const subtotal = getCartTotal();
    const tax = subtotal * 0.08;
    const total = subtotal + tax;

    if (cart.length === 0) {
        return (
            <div style={{ padding: '6rem 0', textAlign: 'center' }}>
                <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Your cart is empty</h2>
                <Link to="/shop" className="btn btn-primary">Start Shopping</Link>
            </div>
        )
    }

    return (
        <div style={{ padding: '4rem 0', backgroundColor: '#F8FAFC' }}>
            <div className="container">
                <h1 style={{ fontSize: '2.5rem', marginBottom: '2rem', color: 'var(--color-secondary)' }}>Your Cart</h1>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '2rem' }}>

                    <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '1rem', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                        {cart.map(item => (
                            <div key={item.id} style={{ display: 'flex', gap: '1.5rem', paddingBottom: '1.5rem', borderBottom: '1px solid #F1F5F9', marginBottom: '1.5rem' }}>
                                <img src={item.image} alt={item.name} style={{ width: '100px', height: '100px', backgroundColor: '#E2E8F0', borderRadius: '0.5rem', objectFit: 'cover' }} />
                                <div style={{ flex: 1 }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                        <h3 style={{ fontSize: '1.1rem' }}>{item.name}</h3>
                                        <span style={{ fontWeight: 600 }}>₹{item.price.toLocaleString('en-IN')}</span>
                                    </div>
                                    <div style={{ color: '#64748B', fontSize: '0.9rem', marginBottom: '1rem' }}>Category: {item.category}</div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                            <button
                                                style={{ width: '30px', height: '30px', border: '1px solid #E2E8F0', borderRadius: '4px', cursor: 'pointer' }}
                                                onClick={() => updateQuantity(item.id, -1)}
                                                disabled={item.quantity <= 1}
                                            >-</button>
                                            <span>{item.quantity}</span>
                                            <button
                                                style={{ width: '30px', height: '30px', border: '1px solid #E2E8F0', borderRadius: '4px', cursor: 'pointer' }}
                                                onClick={() => updateQuantity(item.id, 1)}
                                            >+</button>
                                        </div>
                                        <button
                                            style={{ color: '#EF4444', display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.9rem' }}
                                            onClick={() => removeFromCart(item.id)}
                                        >
                                            <Trash2 size={16} /> Remove
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>


                    <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '1rem', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', height: 'fit-content' }}>
                        <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Order Summary</h3>

                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', color: '#64748B' }}>
                            <span>Subtotal</span>
                            <span>₹{subtotal.toLocaleString('en-IN')}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', color: '#64748B' }}>
                            <span>Shipping</span>
                            <span>Free</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', color: '#64748B' }}>
                            <span>Tax (8%)</span>
                            <span>₹{tax.toLocaleString('en-IN')}</span>
                        </div>

                        <div style={{ borderTop: '1px solid #E2E8F0', paddingTop: '1rem', display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', fontSize: '1.1rem', fontWeight: 700 }}>
                            <span>Total</span>
                            <span>₹{total.toLocaleString('en-IN')}</span>
                        </div>

                        <button className="btn btn-primary" style={{ width: '100%', marginBottom: '1rem' }}>Proceed to Checkout</button>
                        <Link to="/shop" style={{ display: 'block', textAlign: 'center', color: '#64748B', fontSize: '0.9rem' }}>Or Continue Shopping</Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
