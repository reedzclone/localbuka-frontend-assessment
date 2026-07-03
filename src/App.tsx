import './App.css'
import Header from './components/Header/Header'
import RestaurantGrid from './components/RestaurantGrid/RestaurantGrid'
import PointsPanel from './components/PointsPanel/PointsPanel'
import { mockRestaurants } from './data/mockData'

function App() {
  return (
    <div className="app-layout">
      <Header />
      <main className="app-main">
        <RestaurantGrid restaurants={mockRestaurants} />
        <PointsPanel />
      </main>
    </div>
  )
}

export default App
