export default function RestaurentCard1({dataset}){
    const imageurl = dataset.info.cloudinaryImageId;

    return (
        <div className="w-[300px] h-[400px] bg-slate-200 rounded-lg">
            <img
                src={"https://www.swiggy.com/restaurants/delhi/civil-lines/" + imageurl}
                alt="image"
                className="w-full h-[200px] rounded-t-lg"
            />
        </div>
    )
}

// https://www.swiggy.com/restaurants/delhi/civil-lines/fateh-chand-kachori-832059/