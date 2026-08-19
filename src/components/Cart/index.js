import {useContext} from 'react'
import Header from '../Header/Header'
import CartItem from '../CartItem'
import EmptyCartView from '../EmptyCartView'
import CartContext from '../../context/CartContext'
import './index.css'

const Cart = () => {
  const cartContext = useContext(CartContext)

  const {cartList, removeAllCartItems} = cartContext

  const restaurantName = 'UNI Resto Cafe'

  const onClickRemoveAll = () => {
    removeAllCartItems()
  }

  if (cartList.length === 0) {
    return (
      <>
        <Header restaurantName={restaurantName} />
        <EmptyCartView />
      </>
    )
  }

  return (
    <>
      <Header restaurantName={restaurantName} />

      <div className="cart-page-container">
        <div className="cart-header-section">
          <h1 className="cart-heading">My Cart</h1>

          <button
            type="button"
            className="remove-all-button"
            onClick={onClickRemoveAll}
          >
            Remove All
          </button>
        </div>

        <ul className="cart-list">
          {cartList.map(eachItem => (
            <CartItem key={eachItem.dish_id} cartItem={eachItem} />
          ))}
        </ul>
      </div>
    </>
  )
}

export default Cart
