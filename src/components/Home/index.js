import {Component} from 'react'

import Header from '../Header/Header'
import CategoryTabs from '../CategoryTabs/CategoryTabs'
import DishItem from '../DishItem/DishItem'

const apiStatusConstants = {
  initial: 'INITIAL',
  loading: 'LOADING',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

class Home extends Component {
  state = {
    restaurantName: '',
    menuList: [],
    activeCategoryId: '',
    cartItems: {},
    apiStatus: apiStatusConstants.initial,
  }

  componentDidMount() {
    this.getRestaurantData()
  }

  getRestaurantData = async () => {
    this.setState({
      apiStatus: apiStatusConstants.loading,
    })

    const response = await fetch(
      'https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details',
    )

    if (response.ok) {
      const data = await response.json()
      const restaurant = data[0]

      this.setState({
        restaurantName: restaurant.restaurant_name,
        menuList: restaurant.table_menu_list,
        activeCategoryId: restaurant.table_menu_list[0].menu_category_id,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({
        apiStatus: apiStatusConstants.failure,
      })
    }
  }

  changeCategory = id => {
    this.setState({
      activeCategoryId: id,
    })
  }

  increaseCount = id => {
    this.setState(prevState => ({
      cartItems: {
        ...prevState.cartItems,
        [id]: (prevState.cartItems[id] || 0) + 1,
      },
    }))
  }

  decreaseCount = id => {
    this.setState(prevState => {
      const currentCount = prevState.cartItems[id] || 0

      if (currentCount === 0) {
        return null
      }

      return {
        cartItems: {
          ...prevState.cartItems,
          [id]: currentCount - 1,
        },
      }
    })
  }

  renderSuccessView = () => {
    const {restaurantName, menuList, activeCategoryId, cartItems} = this.state

    const activeCategory = menuList.find(
      each => each.menu_category_id === activeCategoryId,
    )

    if (activeCategory === undefined) {
      return null
    }

    return (
      <>
        <Header restaurantName={restaurantName} />

        <CategoryTabs
          menuList={menuList}
          activeCategoryId={activeCategoryId}
          changeCategory={this.changeCategory}
        />

        <ul className="dish-list-container">
          {activeCategory.category_dishes.map(eachDish => (
            <DishItem
              key={eachDish.dish_id}
              dish={eachDish}
              count={cartItems[eachDish.dish_id] || 0}
              increaseCount={this.increaseCount}
              decreaseCount={this.decreaseCount}
            />
          ))}
        </ul>
      </>
    )
  }

  renderLoadingView = () => (
    <div className="loader-container">
      <h1>Loading...</h1>
    </div>
  )

  renderFailureView = () => (
    <div className="failure-view">
      <h1>Something Went Wrong</h1>
      <p>Please Try Again</p>
    </div>
  )

  render() {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstants.loading:
        return this.renderLoadingView()

      case apiStatusConstants.success:
        return this.renderSuccessView()

      case apiStatusConstants.failure:
        return this.renderFailureView()

      default:
        return null
    }
  }
}

export default Home
