import Tour from "./Tour";
const Tours = ({ tours, setTours, fetchTours }) => {

    function removeTour(id) {
        setTours(prev => prev.filter(tour => tour.id !== id));
    }

    return (
        <div className="tours">
            {
                tours.length === 0 ? <div> <p>No tours left.</p> <button onClick={fetchTours}>Refresh</button> </div> :
                    <ul>{
                        tours.map((tour) => {
                            return (
                                <Tour key={tour.id} {...tour} removeTour={removeTour} />
                            )
                        })
                    }</ul>
            }
        </div>
    )
}

export default Tours;