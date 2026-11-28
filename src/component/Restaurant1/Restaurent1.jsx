import { useEffect, useState } from "react";
import RestaurentCard1 from "./RestaurnetCard1";
import Shimmer from "../../shimmer";

export default function Restaurent1(){
    const [dataset , setdataset] = useState([])

    useEffect(()=>{

        async function datafetch(){
            const proxyServer = "https://cors-anywhere.herokuapp.com/"
        const swiggyAPI = "https://www.swiggy.com/dapi/restaurants/list/v5?lat=28.7040592&lng=77.10249019999999&is-seo-homepage-enabled=true";
        const response = await fetch(proxyServer+swiggyAPI);
        const data = await response.json();
            setdataset(data.data.cards[1].card.card.gridElements.infoWithStyle.restaurants);
        }

        datafetch();

    },[]);
    // shimmer effect 
     if(dataset.length === 0){
        return <Shimmer />;
    }

    return (
        <div className="w-[80%] container mx-auto mt-20 gap-5    ">
        <h2  className="text-3xl font-bold mt-7 mb-7">Restaurants with online food delivery in Delhi</h2>
        <div className="w-full flex gap-5 flex-wrap">
            
            {
                dataset.map((item) => {
                    return (
                        <RestaurentCard1 key={item.info.id} dataset={item}></RestaurentCard1>
                    )
                })
            }
        </div>
        </div>
    )
}