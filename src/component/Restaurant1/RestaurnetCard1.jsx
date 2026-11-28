export default function RestaurentCard1({dataset}){
    const imageurl = dataset.info.cloudinaryImageId;

    return (
        <div className="w-[300px]  rounded-lg transform transition duration-300 hover:scale-105 hover:shadow-lg cursor-pointer">

            
            <img
                src={"https://media-assets.swiggy.com/swiggy/image/upload/" + imageurl}
                alt="image"
                className="w-full h-60 object-cover rounded-2xl"
            />
            <h2 className="text-xl font-bold">{dataset.info.name}</h2>
            <div className="flex  gap-2 p-2 items-center" >
            <span className="text-green-400 text-2xl">★</span>
                <p>{dataset.info.avgRating}</p>
                <p>{dataset.info.sla.slaString}</p>
            </div>
            <div className="p-2">{dataset.info.cuisines.join(", ")}</div>

        </div>
    )
}

// https://www.swiggy.com/restaurants/delhi/civil-lines/fateh-chand-kachori-832059/