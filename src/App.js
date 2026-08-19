import {Component} from 'react'
import {Switch, Route} from 'react-router-dom'

import Home from './components/Home'
import LoginForm from './components/LoginForm'
import Cart from './components/Cart'
import ProtectedRoute from './components/ProtectedRoute'

import CartContext from './context/CartContext'

import './App.css'

class App extends Component {
  state = {
    cartList: [],
  }

  removeAllCartItems = () => {
    this.setState({
      cartList: [],
    })
  }

  addCartItem = dish => {
    this.setState(prevState => {
      const {cartList} = prevState

      const existingItem = cartList.find(
        eachItem => eachItem.dish_id === dish.dish_id,
      )

      if (existingItem !== undefined) {
        return {
          cartList: cartList.map(eachItem => {
            if (eachItem.dish_id === dish.dish_id) {
              return {
                ...eachItem,
                quantity: eachItem.quantity + dish.quantity,
              }
            }

            return eachItem
          }),
        }
      }

      return {
        cartList: [...cartList, dish],
      }
    })
  }

  removeCartItem = id => {
    this.setState(prevState => ({
      cartList: prevState.cartList.filter(eachItem => eachItem.dish_id !== id),
    }))
  }

  incrementCartItemQuantity = id => {
    this.setState(prevState => ({
      cartList: prevState.cartList.map(eachItem => {
        if (eachItem.dish_id === id) {
          return {
            ...eachItem,
            quantity: eachItem.quantity + 1,
          }
        }

        return eachItem
      }),
    }))
  }

  decrementCartItemQuantity = id => {
    this.setState(prevState => {
      const updatedCartList = prevState.cartList
        .map(eachItem => {
          if (eachItem.dish_id === id) {
            return {
              ...eachItem,
              quantity: eachItem.quantity - 1,
            }
          }

          return eachItem
        })
        .filter(eachItem => eachItem.quantity > 0)

      return {
        cartList: updatedCartList,
      }
    })
  }

  render() {
    const {cartList} = this.state

    return (
      <CartContext.Provider
        value={{
          cartList,
          removeAllCartItems: this.removeAllCartItems,
          addCartItem: this.addCartItem,
          removeCartItem: this.removeCartItem,
          incrementCartItemQuantity: this.incrementCartItemQuantity,
          decrementCartItemQuantity: this.decrementCartItemQuantity,
        }}
      >
        <Switch>
          <Route exact path="/login" component={LoginForm} />
          <ProtectedRoute exact path="/" component={Home} />
          <ProtectedRoute exact path="/cart" component={Cart} />
        </Switch>
      </CartContext.Provider>
    )
  }
}

export default App
