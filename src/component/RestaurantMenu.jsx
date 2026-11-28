import { useParams } from "react-router-dom";

export default function Restaurent1() {

    const { id } = useParams();

    return (
        <div>
            <h1>Restaurant ID: {id}</h1>
        </div>
    );
}