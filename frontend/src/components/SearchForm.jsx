import { useState } from "react"

function SearchForm({ searchInventory }) {

    const [search, setSearch] = useState("")
    const [category, setCategory] = useState("all")
    const [error, setError] = useState("")

    function changeSearch(event) {
        setSearch(event.target.value)
    }

    function changeCategory(event) {
        setCategory(event.target.value)
    }

    function handleSearch(event) {
        event.preventDefault()

        if (search.trim() === "" && category === "all") {
            setError("Enter a title or select a category.")
        } else {
            setError("")
            searchInventory(search.trim(), category)
        }
    }

    function handleClear() {
        setSearch("")
        setCategory("all")
        setError("")
        searchInventory("", "all")
    }

    return (
        <form className="searchForm" onSubmit={handleSearch}>

            <label htmlFor="search">Search by Title</label>
            <input
                type="search"
                id="search"
                value={search}
                onChange={changeSearch}
            />

            <label htmlFor="category">Category</label>
            <select
                id="category"
                value={category}
                onChange={changeCategory}
            >
                <option value="all">All</option>
                <option value="movies">Movies</option>
                <option value="comics">Comics</option>
            </select>

            <button type="submit">Search</button>
            <button type="button" onClick={handleClear}>Clear</button>

            <p>{error}</p>

        </form>
    )
}

export default SearchForm