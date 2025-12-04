import { Link } from "react-router-dom"

function NavBar() {
    return(
        <nav>
            <Link to="/">Saludo</Link>
            <Link to="/hola">Hola</Link>
            <Link to="/mensaje">Mensaje</Link>
        </nav>
    )
}
export default NavBar;