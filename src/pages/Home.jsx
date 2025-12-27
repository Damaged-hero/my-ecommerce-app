import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { products } from '../data/products'
import { CartContext } from '../context/CartContext.jsx'

function Home() {
    const { addToCart } = useContext(CartContext)

    const handleAddToCart = (product) => {
        addToCart(product)

        // Subtle professional toast
        const toast = document.createElement('div')
        toast.textContent = `✓ ${product.name} added to cart`
        toast.style.cssText = `
      position: fixed;
      top: 100px;
      right: 30px;
      background: linear-gradient(135deg, #ff00ff, #00ffff);
      color: #0f0f17;
      padding: 1rem 1.8rem;
      border-radius: 50px;
      box-shadow: 0 4px 20px rgba(255, 0, 255, 0.3);
      z-index: 10000;
      font-weight: bold;
      font-size: 1.1rem;
      animation: slideIn 0.4s ease;
      pointer-events: none;
      backdrop-filter: blur(8px);
    `
        document.body.appendChild(toast)

        const style = document.createElement('style')
        style.textContent = `
      @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
      }
    `
        document.head.appendChild(style)

        setTimeout(() => {
            toast.style.opacity = '0'
            toast.style.transform = 'translateX(100%)'
            setTimeout(() => {
                toast.remove()
                style.remove()
            }, 400)
        }, 2500)
    }

    return (
        <div style={{ padding: '0 2rem', minHeight: '80vh' }}>
            <h1 style={{
                textAlign: 'center',
                margin: '4rem 0 3rem',
                fontSize: '3.8rem',
                fontWeight: 'bold',
                background: 'linear-gradient(90deg, #ff00ff, #00ffff)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                letterSpacing: '6px'
            }}>
                TECHSTORE
            </h1>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                gap: '3rem',
                padding: '2rem 0'
            }}>
                {products.map((product) => (
                    <div
                        key={product.id}
                        style={{
                            background: 'linear-gradient(135deg, #1a0f2b 0%, #251535 100%)',
                            border: '1px solid rgba(255, 0, 255, 0.3)',
                            borderRadius: '20px',
                            overflow: 'hidden',
                            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4), 0 0 20px rgba(255, 0, 255, 0.15)',
                            transition: 'all 0.4s ease',
                            padding: '2rem'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-8px)'
                            e.currentTarget.style.boxShadow = '0 12px 40px rgba(0, 0, 0, 0.5), 0 0 30px rgba(255, 0, 255, 0.25)'
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)'
                            e.currentTarget.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.4), 0 0 20px rgba(255, 0, 255, 0.15)'
                        }}
                    >
                        <img
                            src={product.image}
                            alt={product.name}
                            style={{
                                width: '100%',
                                height: '260px',
                                objectFit: 'cover',
                                borderRadius: '16px',
                                border: '1px solid rgba(0, 255, 255, 0.3)',
                                boxShadow: '0 4px 15px rgba(0, 255, 255, 0.1)'
                            }}
                        />

                        <h3 style={{
                            margin: '1.5rem 0 1rem',
                            color: '#00ffff',
                            fontSize: '1.6rem',
                            fontWeight: '600'
                        }}>
                            {product.name}
                        </h3>

                        <p style={{
                            color: '#d0c8ff',
                            fontSize: '1rem',
                            height: '4em',
                            overflow: 'hidden',
                            opacity: 0.85,
                            lineHeight: '1.5'
                        }}>
                            {product.description}
                        </p>

                        <p style={{
                            fontSize: '2.4rem',
                            fontWeight: 'bold',
                            background: 'linear-gradient(45deg, #ff00ff, #00ffff)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            margin: '2rem 0'
                        }}>
                            R{product.price}
                        </p>

                        <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                            <Link
                                to={`/product/${product.id}`}
                                style={{
                                    background: 'transparent',
                                    color: '#00ffff',
                                    padding: '1rem 2rem',
                                    border: '2px solid #00ffff',
                                    borderRadius: '50px',
                                    textDecoration: 'none',
                                    fontWeight: 'bold',
                                    fontSize: '1.1rem',
                                    boxShadow: '0 4px 15px rgba(0, 255, 255, 0.2)',
                                    transition: 'all 0.3s'
                                }}
                                onMouseEnter={(e) => {
                                    e.target.style.background = 'rgba(0, 255, 255, 0.1)'
                                    e.target.style.boxShadow = '0 6px 20px rgba(0, 255, 255, 0.3)'
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.background = 'transparent'
                                    e.target.style.boxShadow = '0 4px 15px rgba(0, 255, 255, 0.2)'
                                }}
                            >
                                View Details
                            </Link>

                            <button
                                onClick={() => handleAddToCart(product)}
                                style={{
                                    background: 'linear-gradient(135deg, #ff00ff, #00ffff)',
                                    color: '#0f0f17',
                                    padding: '1rem 2.5rem',
                                    border: 'none',
                                    borderRadius: '50px',
                                    cursor: 'pointer',
                                    fontWeight: 'bold',
                                    fontSize: '1.1rem',
                                    boxShadow: '0 6px 25px rgba(255, 0, 255, 0.4)',
                                    transition: 'all 0.3s'
                                }}
                                onMouseEnter={(e) => {
                                    e.target.style.transform = 'translateY(-3px)'
                                    e.target.style.boxShadow = '0 10px 35px rgba(255, 0, 255, 0.5)'
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.transform = 'translateY(0)'
                                    e.target.style.boxShadow = '0 6px 25px rgba(255, 0, 255, 0.4)'
                                }}
                            >
                                🛒 Add to Cart
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Home