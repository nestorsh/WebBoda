import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { supabase } from './utils/supabase.js'

import Portada from "./pages/Portada.jsx";
import Login from "./pages/Login.jsx";
import Formulario from "./pages/Formulario.jsx";
import Enlace from "./privado/Enlaces.jsx";
import Gestion from "./privado/Administracion.jsx";
import Mesa from "./privado/Mesas.jsx";



export default function App() {
    const [usuario, setUsuario] = useState(null);
    const [comprobando, setComprobando] = useState(true);

    useEffect(() => {

        // Recuperar sesión existente
        supabase.auth.getSession().then(({ data }) => {
            setUsuario(data.session?.user ?? null);
            setComprobando(false);
        });

        // Detectar inicio y cierre de sesión
        const { data: listener } = supabase.auth.onAuthStateChange(
            (evento, session) => {
                setUsuario(session?.user ?? null);
                setComprobando(false);
            }
        );

        return () => listener.subscription.unsubscribe();

    }, []);

    if (comprobando) {
        return <p>Comprobando sesión...</p>;
    }

    return (
            <Routes>
                <Route
                    path="/"
                    element={<Portada />}
                />

                <Route
                    path="/confirmacion/:grupo"
                    element={<Formulario />}
                />

                <Route
                    path="/inicio/:grupo"
                    element={<Portada />}
                />

                <Route
                    path="/login"
                    element={<Login/>}
                />


                <Route
                    path="/enlace"
                    element={
                        usuario ? <Enlace/>
                        :<Navigate to='/login'/>}
                />

                <Route
                    path="/gestion"
                    element={
                        usuario ? <Gestion/>
                        :<Navigate to='/login'/>}
                />

                <Route
                    path="/mesas"
                    element={usuario ? <Mesa/>
                        :<Navigate to='/login'/>}
                />

                <Route
                    path="/confirmacion/:grupo/:id"
                    element={usuario ? <Formulario/>
                        :<Navigate to='/login'/>}
                />

                


            </Routes>
    );
}

