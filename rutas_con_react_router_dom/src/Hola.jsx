import NavBar from "./NavBar";
import { useNavigate } from "react-router-dom"

function Hola() {
    const navigate = useNavigate();
    function llevar() {
        navigate("/mensaje")
    }
    return(
        <div>
            <h1>este es mi componente Hola</h1>
            <button onClick={llevar}>Click</button>
        </div>
    )
}
export default Hola;