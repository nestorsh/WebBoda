import { useState, useEffect, useRef } from 'react'
import { supabase } from '../utils/supabase'
import "./EstiloPrivado.css"
import Cabecera from "./CabeceraPrivada";

export default function Mesas(){
    const [mesas, setMesas]=useState([]);
    const [guardando, setGuardar]=useState(false);

    async function verMesasCompleto(){
        const {data, error} = await supabase.schema('public').rpc("ver_mesas_completo");
        if(error){
            setError(error.message);
            //console.error('Error de Supabase:', error);
            return;
        }
        setMesas(data);
    }

    async function borrarMesa(id){
        setGuardar(true);
        const {error} =await supabase.schema("public").rpc("elimina_mesa", {
                ide: String(id),
            });
        setGuardar(false);
    }

     async function guardarRespuestas(event){
        event.preventDefault();
        const formulario=new FormData(event.currentTarget);
        setGuardar(true);
        const {error} =await supabase.schema("public").rpc("inserta_mesa", {
                mesa: formulario.get("mesa") ?? null,
                personas: formulario.get("personas") ?? null,
            });
        setGuardar(false);
     }

    useEffect (() => {
        verMesasCompleto();
    },[guardando])

    return (
        <>
        <Cabecera /> 
        <div className="container">
            <h2>Administración - Gestión mesas</h2>
            <div className="busquedaFiltrado box-mesas">
                <form onSubmit={guardarRespuestas}>
                    <input type="text" name="mesa" placeholder="Escribe la nueva mesa" required></input>
                    <input id="numerico" type="number" name="personas" min="1" max="10" step="1" defaultValue="6" required></input>
                    <input type="submit" value="Guardar" className='btn-hecho'></input>
                </form>
            </div>
            <table className="tabla-enlaces">
                <thead>
                    <tr>
                        <th scope="col">Nombre</th>
                        <th scope="col">Invitados</th>
                        <th scope="col">Nº invitados</th>
                        <th scope="col">Máximo invitados</th>
                        <th scope="col">Acción</th>
                    </tr>
                </thead>
                <tbody>
                    {mesas.map((mesa, index) => (
                        <tr key={index}>
                            <td>{mesa.nombre}</td>
                            <td>{mesa.invitados}</td>
                            <td>{mesa.ninvitados}</td>
                            <td>{mesa.personas}</td>
                            <td><button className='btn-hecho' onClick={()=>{borrarMesa(mesa.id)}}>Eliminar</button></td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
        </>
    )

}