import { useState, useEffect, useRef } from 'react'
import { supabase } from '../utils/supabase'
import "../styles/EstiloPrivado.css"
import Cabecera from "./CabeceraPrivada";

export default function Enlaces(){

    const [enlaces, setEnlaces]=useState([])
    const [hecho, setHecho]=useState(false);

    useEffect (() => {
        async function obtenerInvitados () {
            const {data, error} = await supabase.schema('public').rpc("ver_enlaces");
            //console.log('Datos recibidos:', data);
            if(error){
                setError(error.message);
                //console.error('Error de Supabase:', error);
                return;
            }
            setEnlaces(data);
        }

        obtenerInvitados();

    },[hecho]);

    
async function actualizaInvitacion(id_grupo) {
    setHecho(false);
    try {
        const { data, error } = await supabase.rpc(
            "actualiza_invitacion",
            { grupo: String(id_grupo) }
        );

        if (error) throw error;

        setHecho(true);

    } catch (error) {
        console.error("Error:", error);
    }
}


    return (
        <>
        <div className='pagina-privada'>
            <Cabecera />
            <div className='fondo-privado'>
                <div className="container-privado">
                    <div className='administracion'>
                        <div className='cabecera-inicial'>
                            <h2>Administración - Enlaces por grupo</h2>
                        </div>
                    </div>
                    {enlaces.length == 0 ? <h2 className='mensaje-enviados'>Ya se han enviado los enlaces</h2> :
                    <table className="tabla-enlaces">
                        <thead>
                            <tr>
                                <th scope="col">Grupo</th>
                                <th scope="col">Nombres</th>
                                <th scope="col">Enlace</th>
                                <th scope="col">Acción</th>
                            </tr>
                        </thead>
                        <tbody>
                            {enlaces.map((enlace, index) => (
                                !enlace.invitado && <><tr key={index}>
                                    <td>{enlace.denominacion}</td>
                                    <td>{enlace.nombres}</td>
                                    <td>
                                        {enlace.enlace}
                                    </td>
                                    <td>
                                        <button className="btn-hecho" onClick={() => actualizaInvitacion(enlace.id)}>Hecho</button>
                                    </td>
                                </tr></>
                            ))}
                        </tbody>
                    </table>}
                </div>
            </div>
            
        </div>
        
        </>
    )
}