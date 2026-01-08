import React from 'react';
import { Link } from 'react-router-dom';
import { Sun, ShoppingCart, Menu } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Navbar = () => {
    const { getCartCount } = useCart();
    const count = getCartCount();

    return (
        <nav style={{
            backgroundColor: 'var(--color-white)',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
            padding: '1rem 0'
        }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 'bold', fontSize: '1.5rem', color: 'var(--color-secondary)' }}>
                    <Sun color="var(--color-primary)" size={28} />
                    <span>SolarStore</span>
                </Link>

                <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                    <Link to="/" style={{ fontWeight: 500 }}>Home</Link>
                    <Link to="/shop" style={{ fontWeight: 500 }}>Shop</Link>
                    <Link to="/about" style={{ fontWeight: 500 }}>About</Link>
                </div>

                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <Link to="/cart" style={{ position: 'relative' }}>
                        <ShoppingCart size={24} />
                        {count > 0 && (
                            <span style={{
                                position: 'absolute',
                                top: '-8px',
                                right: '-8px',
                                backgroundColor: 'var(--color-accent)',
                                color: 'white',
                                borderRadius: '50%',
                                width: '18px',
                                height: '18px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '0.7rem'
                            }}>{count}</span>
                        )}
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
