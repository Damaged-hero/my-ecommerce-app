import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { CartContext } from '../context/CartContext.jsx'

function Cart() {
    const { cart, removeFromCart, updateQuantity, totalPrice } = useContext(CartContext)

    if (cart.length === 0) {
        return (
            <div style={{ padding: '4rem 2rem', textAlign: 'center' }}>
                <h2 style={{ color: '#f0e6ff', marginBottom: '1rem' }}>Your cart is empty 🛒</h2>
                <p style={{ color: '#f0e6ff', marginBottom: '2rem' }}>
                    Looks like you haven't added anything yet.
                </p>
                <Link
                    to="/"
                    style={{
                        background: '#F70874',
                        color: 'white',
                        padding: '1rem 2rem',
                        borderRadius: '12px',
                        textDecoration: 'none',
                        fontWeight: 'bold',
                        fontSize: '1.1rem',
                        boxShadow: '0 6px 20px rgba(247, 8, 116, 0.4)'
                    }}
                >
                    Continue Shopping
                </Link>
            </div>
        )
    }

    return (
        <div style={{ padding: '2rem', maxWidth: '1000px', margin: '0 auto' }}>
            <h1 style={{
                textAlign: 'center',
                margin: '2rem 0',
                fontSize: '2.5rem',
                background: 'linear-gradient(45deg, #F70874, #ff8cc4)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
            }}>
                Your Cart
            </h1>

            <div style={{ background: '#6a1b5e33', borderRadius: '16px', padding: '1.5rem' }}>
                {cart.map((item) => (
                    <div
                        key={item.id}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '1.5rem',
                            padding: '1.5rem',
                            marginBottom: '1.5rem',
                            background: '#57184C',
                            borderRadius: '12px',
                            boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
                        }}
                    >
                        <img
                            src={item.image}
                            alt={item.name}
                            style={{ width: '120px', height: '120px', objectFit: 'cover', borderRadius: '8px' }}
                        />

                        <div style={{ flex: 1, color: '#FFFCFF' }}>
                            <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.3rem' }}>{item.name}</h3>
                            <p style={{ color: '#E0B0D5', margin: '0.5rem 0' }}>{item.description}</p>
                            <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#F70874' }}>
                                R{item.price}
                            </p>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <button
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                disabled={item.quantity <= 1}
                                style={{
                                    background: item.quantity <= 1 ? '#444' : '#F70874',
                                    color: 'white',
                                    border: 'none',
                                    width: '40px',
                                    height: '40px',
                                    borderRadius: '50%',
                                    fontSize: '1.5rem',
                                    cursor: item.quantity <= 1 ? 'not-allowed' : 'pointer'
                                }}
                            >
                                −
                            </button>

                            <span style={{ fontSize: '1.3rem', fontWeight: 'bold', color: '#FFFCFF', minWidth: '40px', textAlign: 'center' }}>
                                {item.quantity}
                            </span>

                            <button
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                style={{
                                    background: '#F70874',
                                    color: 'white',
                                    border: 'none',
                                    width: '40px',
                                    height: '40px',
                                    borderRadius: '50%',
                                    fontSize: '1.3rem',
                                    cursor: 'pointer'
                                }}
                            >
                                +
                            </button>
                        </div>

                        <button
                            onClick={() => removeFromCart(item.id)}
                            style={{
                                background: '#ff4444',
                                color: 'white',
                                border: 'none',
                                padding: '0.8rem 1rem',
                                borderRadius: '8px',
                                cursor: 'pointer',
                                fontWeight: 'bold'
                            }}
                        >
                            Remove
                        </button>
                    </div>
                ))}

                <div style={{
                    textAlign: 'right',
                    padding: '2rem',
                    fontSize: '2rem',
                    fontWeight: 'bold',
                    color: '#F70874',
                    borderTop: '3px solid #F70874',
                    marginTop: '2rem'
                }}>
                    Total: R{totalPrice.toFixed(2)}
                </div>

                <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                    <button style={{
                        background: 'linear-gradient(45deg, #F70874, #ff4da6)',
                        color: 'white',
                        padding: '1.2rem 3rem',
                        border: 'none',
                        borderRadius: '16px',
                        fontSize: '1.3rem',
                        fontWeight: 'bold',
                        cursor: 'pointer',
                        boxShadow: '0 8px 25px rgba(247, 8, 116, 0.5)'
                    }}>
                        Proceed to Checkout
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Cart