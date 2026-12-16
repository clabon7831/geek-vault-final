import Card from "../components/Card"
import Button from "../components/Button"
import Rating from "../components/Rating"
import SearchForm from "../components/SearchForm"
import { useState } from "react"

function Inventory({ inventory, deleteFromInventory, updateRating }) {

    const [search, setSearch] = useState("")
    const [category, setCategory] = useState("all")

    function searchInventory(title, type) {
        setSearch(title)
        setCategory(type)
    }

    function filterInventory(item) {

        const title = item.title.toLowerCase()
        const searchTitle = search.toLowerCase()

        if (title.includes(searchTitle) === false) {
            return false
        }

        if (category === "movies" && item.director == null) {
            return false
        }

        if (category === "comics" && item.publisher == null) {
            return false
        }

        return true
    }

    const results = inventory.filter(filterInventory)

    function isMovie(item) {
        return item.director
    }

    function isComic(item) {
        return item.publisher
    }

    const movies = results.filter(isMovie)
    const comics = results.filter(isComic)
    
    const inventoryMovieJSX = movies.map((movie) => {

        return (
            <div className="inventoryItem" key={movie.id}>
                <img
                    className="movieInventoryImage"
                    src={movie.image}
                    alt={movie.title}
                />

                <h2>{movie.title}</h2>
                <p>{movie.genre}</p>

                <Rating item={movie} updateRating={updateRating} />
                <Button onClick={() => deleteFromInventory(movie)}>
                    Delete
                </Button>
            </div>
        )
    })

    const inventoryComicJSX = comics.map((comic) => {
        return (
            <div className="inventoryItem" key={comic.id}>
                <img
                    className="comicInventoryImage"
                    src={comic.image}
                    alt={comic.title}
                />

                <h2>{comic.title}</h2>
                <p>{comic.publisher}</p>

                <Rating item={comic} updateRating={updateRating} />
                <Button onClick={() => deleteFromInventory(comic)}>
                    Delete
                </Button>
            </div>
        )
    })

    return (
    <>
        <div className="inventoryHeader">
            <h1>The Vault</h1>
            <p>YOUR PERSONAL COLLECTION</p>
        </div>

        <SearchForm searchInventory={searchInventory} />

       {inventory.length === 0 && (
            <div className="emptyVault">
                <p>Your vault is currently empty.</p>
            </div>
        )}

        <section className="inventorySection">
            <div className="inventorySectionTitle">
                <h2>My Movies</h2>
            </div>

            <div className="movieInventoryRow">
                {inventoryMovieJSX}
            </div>
        </section>

        <section className="inventorySection">
            <div className="inventorySectionTitle">
                <h2>My Comics</h2>
            </div>

            <div className="inventoryRow">
                {inventoryComicJSX}
            </div>
        </section>
    </>
)
}

export default Inventory