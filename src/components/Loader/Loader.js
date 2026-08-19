import {ThreeDots} from 'react-loader-spinner'
import './Loader.css'

const Loader = () => (
  <div className="loader-container" data-testid="loader">
    <ThreeDots color="#f7931e" height="50" width="50" />
  </div>
)

export default Loader
