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
    const [error, setError] = useState("")

    useEffect(() => {
        async function getInventory() {
            try {
                const movieResponse = await fetch('/api/movies')
                const comicResponse = await fetch('/api/comics')

                if (!movieResponse.ok || !comicResponse.ok) {
                    setError('Could not load inventory.')
                    return
                }

                const movies = await movieResponse.json()
                const comics = await comicResponse.json()

                for (let movie of movies) {
                    movie.databaseId = movie.id
                    movie.id = 'saved-movie-' + movie.id
                }

                for (let comic of comics) {
                    comic.databaseId = comic.id
                    comic.id = 'saved-comic-' + comic.id
                }

                setInventory([...movies, ...comics])
            } catch {
                setError('Could not load saved inventory.')
            }
        }

        getInventory()
    }, [])

    async function addToInventory(item) {
        const exists = inventory.find(savedItem =>
            savedItem.title === item.title &&
            savedItem.director === item.director &&
            savedItem.publisher === item.publisher
        )

        if (exists) {
            setError('Already in inventory.')

            setTimeout(function() {
                setError("")
            }, 3000)
            return
        }

        let url
        let data

        if (item.director) {
            url = '/api/movies/add'

            data = {
                title: item.title,
                director: item.director,
                genre: item.genre,
                image: item.image
            }
        } else {
            url = '/api/comics/add'

            data = {
                title: item.title,
                publisher: item.publisher,
                image: item.image
            }
        }

        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        })

        if (response.ok === false) {
            setError('Could not save item.')
            return
        }

        const savedItem = await response.json()

        item.databaseId = savedItem.id

        if (item.director) {
            item.id = 'saved-movie-' + savedItem.id
        } else {
            item.id = 'saved-comic-' + savedItem.id
        }

        setInventory([...inventory, item])
    }

    async function updateRating(item, rating) {
        setError("")
        let url

        if (item.director) {
            url = '/api/movies/rating/' + item.databaseId
        } else {
            url = '/api/comics/rating/' + item.databaseId
        }

        const response = await fetch(url, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(rating)
        })

        if (response.ok) {
            item.rating = rating
        }
    }

    async function deleteFromInventory(item) {
        setError("")
        let url

        if (item.director) {
            url = '/api/movies/delete/' + item.databaseId
        } else {
            url = '/api/comics/delete/' + item.databaseId
        }

        const response = await fetch(url, {
            method: 'DELETE'
        })

        if (response.ok === false) {
            setError('Could not delete item.')
            return
        }

        setInventory(inventory.filter(savedItem => savedItem.id !== item.id))
    }

    return (
        <div id="bodyContainer">
            <Navbar />

            <div className="mainContent">
                {error && <p role="alert">{error}</p>}
                <Routes>
                    <Route path="/" element={<Home />} />

                    <Route
                        path="/movies"
                        element={<Movies addToInventory={addToInventory} />}
                    />

                    <Route
                        path="/comics"
                        element={<Comics addToInventory={addToInventory} />}
                    />

                    <Route
                        path="/inventory"
                        element={
                            <Inventory
                                inventory={inventory}
                                deleteFromInventory={deleteFromInventory}
                                updateRating={updateRating}
                            />
                        }
                    />

                    <Route path="/about" element={<About />} />
                </Routes>
            </div>

            <Footer />
        </div>
    )
}

export default App
