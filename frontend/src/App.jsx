import { useState } from 'react'  
import { Routes, Route } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import Movies from './pages/Movies'
import Comics from './pages/Comics'
import Footer from './components/Footer'
import Home from './pages/Home'
import Inventory from './pages/Inventory'
import About from './pages/About'

function App() {
 
  const [inventory, setInventory] = useState([])
  
  async function addToInventory(movie) {
    let alreadyAdded = false

    for (let item of inventory) {
        if (item.id === movie.id) {
            alreadyAdded = true
        }
    }

      if (alreadyAdded === false) {
          if (movie.director) {
              try {
                  const response = await fetch('/api/movies/add', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({
                          title: movie.title,
                          director: movie.director,
                      }),
                  })

                  if (!response.ok) {
                      alert('GeekVault could not save this movie.')
                      return
                  }

                  const savedMovie = await response.json()
                  setInventory(current => [...current, { ...movie, databaseId: savedMovie.id }])
              } catch {
                  alert('GeekVault could not reach the movie API.')
              }
          }
          else {
              setInventory(current => [...current, movie])
          }
      }
  }
  function deleteFromInventory(movie) {
    const updatedInventory = inventory.filter((item) => item !== movie)
    setInventory(updatedInventory)
}
  return (
    <div id="bodyContainer">
      <Navbar />
      <main className="mainContent">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movies" element={<Movies addToInventory={addToInventory} />} />
          <Route path="/comics" element={<Comics addToInventory={addToInventory} />} />
          <Route path="/inventory" element={<Inventory inventory={inventory} deleteFromInventory={deleteFromInventory} />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
export default App
