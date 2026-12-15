import { useState } from "react"

function Rating({ item, updateRating }) {

    const [rating, setRating] = useState(item.rating)

    const stars = [1, 2, 3, 4, 5]

    async function handleRating(star) {
        await updateRating(item, star)
        setRating(star)
    }

    const starButtons = stars.map(function(star) {

        let starSymbol = "☆"

        if (star <= rating) {
            starSymbol = "★"
        }

        function selectStar() {
            handleRating(star)
        }

        return (
            <button
                key={star}
                type="button"
                onClick={selectStar}
            >
                {starSymbol}
            </button>
        )
    })

    return (
        <div className="rating">
            <p>My Rating</p>
            {starButtons}
        </div>
    )
}

export default Rating