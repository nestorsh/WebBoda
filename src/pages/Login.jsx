import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from '../utils/supabase'
import "../styles/Login.css";

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [error, setError] = useState("");
    const [cargando, setCargando] = useState(false);
    const navigate = useNavigate();

    const gestionarLogin = async (evento) => {

        evento.preventDefault();

        setError("");
        setCargando(true);

        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password
        });

        setCargando(false);

        if (error) {
            setError("Correo o contraseña incorrectos.");
            return;
        }

        // Comunicamos el usuario autenticado al componente padre
        navigate("/gestion", {state: {usuario:data.user}});

    };

    return (

        <div className="login-container">

            <div className="login-card">

                <h1>Iniciar sesión</h1>

                <p>Accede al panel de administración</p>

                <form onSubmit={gestionarLogin}>

                    <label htmlFor="email">
                        Correo electrónico
                    </label>

                    <input
                        type="email"
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <label htmlFor="password">
                        Contraseña
                    </label>

                    <input
                        type="password"
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    {error && <p className="login-error">{error}</p>}

                    <button type="submit" disabled={cargando}>
                        {cargando ? "Accediendo..." : "Entrar"}
                    </button>

                </form>

            </div>

        </div>

    );

}

export default Login;