import { useEffect, useState } from 'react'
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

    useEffect(() => {
        async function getMovies() {
            try {
                const response = await fetch('/api/movies')

                if (response.ok === false) {
                    alert('Could not load saved movies.')
                    return
                }

                const movies = await response.json()

                for (let movie of movies) {
                    movie.databaseId = movie.id
                    movie.id = 'saved-movie-' + movie.id
                }

                setInventory(movies)
            } catch {
                alert('Could not reach the movie API.')
            }
        }

        getMovies()
    }, [])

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
            } else {
                setInventory(current => [...current, movie])
            }
        }
    }

    async function deleteFromInventory(movie) {
        if (movie.databaseId != null) {
            try {
                const response = await fetch('/api/movies/delete/' + movie.databaseId, {
                    method: 'DELETE',
                })

                if (response.ok === false) {
                    alert('GeekVault could not delete this movie.')
                    return
                }
            } catch {
                alert('GeekVault could not reach the movie API.')
                return
            }
        }

        setInventory((currentInventory) => {
            const updatedInventory = currentInventory.filter((item) => item !== movie)
            return updatedInventory
        })
    }

    return (
        <div id="bodyContainer">
            <Navbar />
            <main className="mainContent">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/movies" element={<Movies addToInventory={addToInventory} />} />
                    <Route path="/comics" element={<Comics addToInventory={addToInventory} />} />
                    <Route
                        path="/inventory"
                        element={
                            <Inventory
                                inventory={inventory}
                                deleteFromInventory={deleteFromInventory}
                            />
                        }
                    />
                    <Route path="/about" element={<About />} />
                </Routes>
            </main>
            <Footer />
        </div>
    )
}

export default App
