import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Restaurent1() {

    const { id } = useParams();
    const [restaurantData, setRestaurantData] = useState([]);

    useEffect(() => {
        async function datafetch() {
            const proxyServer = "https://cors-anywhere.herokuapp.com/"
            const swiggyAPI = `https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=28.7040592&lng=77.10249019999999&restaurantId=${id}`;
            const response = await fetch(proxyServer + swiggyAPI);
            const data = await response.json();
            setRestaurantData(data.data);
        }
        datafetch();
    }, []);

    return (
        <div>
            <h1>Restaurant ID: {id}</h1>
        </div>
    );
}