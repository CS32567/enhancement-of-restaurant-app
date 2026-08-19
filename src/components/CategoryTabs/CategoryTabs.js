import './CategoryTabs.css'

const CategoryTabs = props => {
  const {menuList, activeCategoryId, changeCategory} = props

  return (
    <ul className="tabs-container">
      {menuList.map(eachTab => (
        <li key={eachTab.menu_category_id} className="tab-list-item">
          <button
            type="button"
            className={
              activeCategoryId === eachTab.menu_category_id
                ? 'tab-item active-tab'
                : 'tab-item'
            }
            onClick={() => changeCategory(eachTab.menu_category_id)}
          >
            {eachTab.menu_category}
          </button>
        </li>
      ))}
    </ul>
  )
}

export default CategoryTabs
