import {useContext} from 'react'
import CartContext from '../../context/CartContext'
import './index.css'

const CartItem = props => {
  const {cartItem} = props

  const {
    dish_id: dishId,
    dish_name: dishName,
    dish_price: dishPrice,
    dish_currency: dishCurrency,
    dish_image: dishImage,
    quantity,
  } = cartItem

  const cartContext = useContext(CartContext)

  const {
    removeCartItem,
    incrementCartItemQuantity,
    decrementCartItemQuantity,
  } = cartContext

  const onClickIncrement = () => {
    incrementCartItemQuantity(dishId)
  }

  const onClickDecrement = () => {
    decrementCartItemQuantity(dishId)
  }

  const onClickRemove = () => {
    removeCartItem(dishId)
  }

  const totalPrice = dishPrice * quantity

  return (
    <li className="cart-item">
      <img src={dishImage} alt={dishName} className="cart-item-image" />

      <div className="cart-item-details">
        <h1 className="cart-item-name">{dishName}</h1>

        <p className="cart-item-price">
          {dishCurrency} {totalPrice.toFixed(2)}
        </p>

        <div className="cart-quantity-container">
          <button
            type="button"
            className="quantity-button"
            onClick={onClickDecrement}
          >
            -
          </button>

          <p className="cart-quantity">{quantity}</p>

          <button
            type="button"
            className="quantity-button"
            onClick={onClickIncrement}
          >
            +
          </button>
        </div>
      </div>

      <button type="button" className="remove-button" onClick={onClickRemove}>
        Remove
      </button>
    </li>
  )
}

export default CartItem
