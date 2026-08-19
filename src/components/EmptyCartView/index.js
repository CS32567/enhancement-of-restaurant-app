import './index.css'

const EmptyCartView = () => (
  <div className="empty-cart-container">
    <img
      src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-empty-cart-img.png"
      alt="empty cart"
      className="empty-cart-image"
    />

    <h1 className="empty-cart-heading">Your Cart Is Empty</h1>

    <p className="empty-cart-description">
      Add some delicious dishes to your cart.
    </p>
  </div>
)

export default EmptyCartView
