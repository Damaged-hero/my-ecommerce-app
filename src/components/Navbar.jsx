import { Link } from 'react-router-dom'
import { useContext } from 'react'
import { CartContext } from '../context/CartContext.jsx'

function Navbar() {
    const { totalItems } = useContext(CartContext)

    return (
        <nav style={{
            background: 'linear-gradient(135deg, rgba(18, 5, 26, 0.9) 0%, rgba(42, 16, 65, 0.9) 100%)',
            backdropFilter: 'blur(15px)',
            padding: '1.5rem 3rem',
            color: '#e0d9ff',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            position: 'sticky',
            top: 0,
            zIndex: 1000,
            borderBottom: '1px solid rgba(255, 0, 255, 0.2)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4), 0 0 20px rgba(255, 0, 255, 0.1)'
        }}>
            <Link
                to="/"
                style={{
                    color: '#00ffff',
                    textDecoration: 'none',
                    fontSize: '2.2rem',
                    fontWeight: 'bold',
                    letterSpacing: '3px',
                    textShadow: '0 0 15px rgba(0, 255, 255, 0.4)',
                    transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                    e.target.style.textShadow = '0 0 25px rgba(0, 255, 255, 0.6)'
                }}
                onMouseLeave={(e) => {
                    e.target.style.textShadow = '0 0 15px rgba(0, 255, 255, 0.4)'
                }}
            >
                TECHSTORE
            </Link>

            <div style={{ display: 'flex', gap: '3rem', alignItems: 'center' }}>
                <Link
                    to="/"
                    style={{
                        color: '#d0c8ff',
                        textDecoration: 'none',
                        fontSize: '1.2rem',
                        fontWeight: '600',
                        letterSpacing: '1px',
                        transition: 'all 0.3s ease',
                        padding: '0.5rem 1rem'
                    }}
                    onMouseEnter={(e) => {
                        e.target.style.color = '#00ffff'
                        e.target.style.textShadow = '0 0 15px rgba(0, 255, 255, 0.4)'
                    }}
                    onMouseLeave={(e) => {
                        e.target.style.color = '#d0c8ff'
                        e.target.style.textShadow = 'none'
                    }}
                >
                    HOME
                </Link>

                <Link
                    to="/cart"
                    style={{
                        color: '#ff00ff',
                        textDecoration: 'none',
                        fontSize: '1.2rem',
                        fontWeight: '600',
                        letterSpacing: '1px',
                        position: 'relative',
                        padding: '0.5rem 1rem',
                        transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                        e.target.style.textShadow = '0 0 20px rgba(255, 0, 255, 0.5)'
                    }}
                    onMouseLeave={(e) => {
                        e.target.style.textShadow = 'none'
                    }}
                >
                    CART
                    {totalItems > 0 && (
                        <span style={{
                            position: 'absolute',
                            top: '-12px',
                            right: '-20px',
                            background: 'linear-gradient(135deg, #ff00ff, #00ffff)',
                            color: '#0f0f17',
                            width: '28px',
                            height: '28px',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '0.95rem',
                            fontWeight: 'bold',
                            boxShadow: '0 0 20px rgba(255, 0, 255, 0.4)',
                            border: '2px solid rgba(255, 255, 255, 0.3)'
                        }}>
                            {totalItems}
                        </span>
                    )}
                </Link>
            </div>
        </nav>
    )
}

export default Navbar