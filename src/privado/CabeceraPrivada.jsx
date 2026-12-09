import "../styles/cabecera.css";
import { Link,useLocation,useParams } from "react-router-dom";
import logo from "../assets/logo.png";
import { useNavigate } from "react-router-dom";
import { supabase } from "../utils/supabase";
export default function Cabecera(){
	const navigate= useNavigate();

	async function cerrarSesion(){
		const {error}= await supabase.auth.signOut();

		if(error){
			return;
		}

		navigate("/")
	}


    return (
        <>
        <nav id="nave-privada" className="nave">
			<div className="logo"><img src={logo} alt="logo" /></div>
  			<ul className="menu">
			    <li><Link to={`/enlace`}>Enlaces invitados</Link></li>
			    <li><Link to={`/gestion`}>Gestión invitados</Link></li>
				<li><Link to={`/mesas`}>Gestión de mesas</Link></li>
				<li><button className="boton-cerrar-sesion" onClick={cerrarSesion}>
                	Cerrar sesión
            	</button></li>
 			</ul>
		</nav>
        </>
    )
}

