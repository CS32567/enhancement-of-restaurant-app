import {useContext} from 'react'
import CartContext from '../../context/CartContext'

import './DishItem.css'

const DishItem = props => {
  const {dish, count, increaseCount, decreaseCount} = props

  const {addCartItem} = useContext(CartContext)

  const {
    dish_id: dishId,
    dish_name: dishName,
    dish_price: dishPrice,
    dish_currency: dishCurrency,
    dish_description: dishDescription,
    dish_image: dishImage,
    dish_calories: dishCalories,
    dish_Availability: dishAvailability,
    dish_Type: dishType,
    addonCat = [],
  } = dish

  const vegColor = dishType === 2 ? 'green' : 'red'

  const onClickAddToCart = () => {
    const cartItem = {
      ...dish,
      quantity: count,
    }

    addCartItem(cartItem)
  }

  return (
    <li className="dish-item">
      <div className="dish-details">
        <div className="dish-name-container">
          <div className="dish-type" style={{borderColor: vegColor}}>
            <div
              className="dish-type-dot"
              style={{backgroundColor: vegColor}}
            />
          </div>

          <h1 className="dish-name">{dishName}</h1>
        </div>

        <p className="dish-price">
          {dishCurrency} {dishPrice}
        </p>

        <p className="dish-description">{dishDescription}</p>

        {dishAvailability && (
          <>
            <div className="counter-container">
              <button
                type="button"
                className="counter-btn"
                onClick={() => decreaseCount(dishId)}
              >
                -
              </button>

              <p className="count">{count}</p>

              <button
                type="button"
                className="counter-btn"
                onClick={() => increaseCount(dishId)}
              >
                +
              </button>
            </div>

            {count > 0 && (
              <button
                type="button"
                className="add-to-cart-button"
                onClick={onClickAddToCart}
              >
                ADD TO CART
              </button>
            )}
          </>
        )}

        {!dishAvailability && <p className="not-available">Not available</p>}

        {addonCat.length > 0 && (
          <p className="customization">Customizations available</p>
        )}
      </div>

      <div className="dish-right-section">
        <p className="calories">{dishCalories} Calories</p>

        <img src={dishImage} alt={dishName} className="dish-image" />
      </div>
    </li>
  )
}

export default DishItem
