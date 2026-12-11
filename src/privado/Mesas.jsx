import { useState, useEffect, useRef } from 'react'
import { supabase } from '../utils/supabase'
import "../styles/EstiloPrivado.css"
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
        <div className='pagina-privada'>
            <Cabecera /> 
            <div className='fondo-privado'>
                <div className="container-privado">
                    <div className='administracion'>
                        <div className="cabecera-inicial">
                            <h2>Gestión de mesas</h2>

                            <div className="panel-mesas">
                                <form onSubmit={guardarRespuestas} className="form-mesas">

                                    <div className="campo-mesa">
                                        <label htmlFor="mesa">Nueva mesa</label>
                                        <input
                                            id="mesa"
                                            type="text"
                                            name="mesa"
                                            placeholder="Escribe el nombre de la mesa"
                                            required
                                        />
                                    </div>

                                    <div className="campo-personas">
                                        <label htmlFor="numerico">Número de personas</label>
                                        <input
                                            id="numerico"
                                            type="number"
                                            name="personas"
                                            min="1"
                                            max="10"
                                            step="1"
                                            defaultValue="6"
                                            required
                                        />
                                    </div>

                                    <div className="acciones-mesas">
                                        <input
                                            type="submit"
                                            value="Guardar"
                                            className="btn-hecho"
                                        />
                                    </div>

                                </form>
                            </div>
                        </div>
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
            </div>
        </div>
        </>
    )

}