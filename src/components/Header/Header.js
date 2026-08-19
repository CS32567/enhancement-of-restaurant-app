import {withRouter, Link} from 'react-router-dom'
import Cookies from 'js-cookie'
import {AiOutlineShoppingCart} from 'react-icons/ai'
import CartContext from '../../context/CartContext'
import './Header.css'

const Header = props => {
  const {restaurantName, history} = props

  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  return (
    <CartContext.Consumer>
      {value => {
        const {cartList} = value

        return (
          <nav className="header-container">
            <Link to="/" className="restaurant-link">
              <h1 className="restaurant-name">{restaurantName}</h1>
            </Link>

            <div className="orders-container">
              <p className="orders-text">My Orders</p>

              <Link to="/cart" className="cart-link">
                <button
                  type="button"
                  className="cart-container"
                  data-testid="cart"
                >
                  <AiOutlineShoppingCart className="cart-icon" />

                  <span className="cart-count">{cartList.length}</span>
                </button>
              </Link>

              <button
                type="button"
                className="logout-button"
                onClick={onClickLogout}
              >
                Logout
              </button>
            </div>
          </nav>
        )
      }}
    </CartContext.Consumer>
  )
}

export default withRouter(Header)
