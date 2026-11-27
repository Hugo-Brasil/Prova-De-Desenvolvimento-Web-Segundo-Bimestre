import { Link } from 'react-router-dom';

function NavBar(){
    return(
        <nav>
            <Link to="/">Home</Link>
            <Link to="/sobre">Sobre</Link>
            <Link to="/servicos">Serviços</Link>

        </nav>
    );
}

export default NavBar;