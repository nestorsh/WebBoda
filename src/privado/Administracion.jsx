import { useState, useEffect, useRef } from 'react'
import { supabase } from '../utils/supabase'
import "../styles/EstiloPrivado.css"
import Cabecera from "./CabeceraPrivada";
import Paginacion from "./Paginacion";
import {Link, useParams, useLocation } from "react-router-dom";
import Documentos from "../component/Documentos"


export default function Administracion(){
    const [invitados, setInvitados]=useState([]);
    const [mesas, setMesas]=useState([]);
    const [cambioMesa, setCambioMesa]=useState(false);
    const referenciaEnvio=useRef(null);
    const referenciaAsistencia=useRef(null);
    const [campo, setCampo]=useState("");
    const [envio, setEnvio]=useState(false);
    const [asistencia, setAsistencia]=useState(false);
    const [invitadosPaginados, setInvitadosPaginados]=useState([]);
    const [asistentes, setAsistentes]=useState([]);

    //Paginación
    const [paginaActual, setPaginaActual]=useState(1);
    const registrosPagina=20;
    const [paginas, setPaginas]=useState(10);
    var indiceInicial=0;
    var indiceFinal=0;

    const location = useLocation();

    const usuarioRegistrado = location.state?.usuario;



    async function obtenerInvitados () {
        const {data, error} = await supabase.schema('public').rpc("ver_estado");
        //console.log('Datos recibidos:', data);
        if(error){
            setError(error.message);
            //console.error('Error de Supabase:', error);
            return;
        }
        setInvitados(data);
        actualizarPaginacion(data)
    }

    async function obtenerMesas () {
        const {data, error} = await supabase.schema('public').rpc("ver_mesas");
        //console.log('Datos recibidos:', data);
        if(error){
            setError(error.message);
            //console.error('Error de Supabase:', error);
            return;
        }
        setMesas(data);
    }

    async function actualizaMesa(invitado, mesa){
        if(mesa>-1){
            setCambioMesa(true)
            let { data, error } = await supabase
            .rpc('actualiza_mesa', {
                ide:String(invitado), 
                mesaide:String(mesa)
            })
            if (error) console.error(error)
                setCambioMesa(false)
        } 

    }

    function filtrado(evento){
        setCampo(evento.target.value);
    }

    async function verEstadoFiltrado(campo1){
        let { data, error } = await supabase
            .rpc('ver_estado_filtrado', {
                filtrado:String(campo1)
            })
        if (error) console.error(error)
        setInvitados(data)
        actualizarPaginacion(data)
    }

    async function verEstadoFiltradoCompleto(campo1, asistencia1, envio1){
        
        let { data, error } = await supabase
            .rpc('ver_estado_filtrado', {
                filtrado:String(campo1),
                f_invitado:Boolean(envio1), 
                f_asistencia:Boolean(asistencia1)
            })
        if (error) console.error(error)
        //console.log(asistencia1, envio1);
        setInvitados(data)
        actualizarPaginacion(data)
    }

    async function verEstadoFiltradoEnvio(envio1, campo1){
        let { data, error } = await supabase
            .rpc('ver_estado_filtrado', {
                filtrado:String(campo1),
                f_invitado:Boolean(envio1)
                
            })
        if (error) console.error(error)
        setInvitados(data)
        actualizarPaginacion(data)
    }

    async function verEstadoFiltradoAsistencia(asistencia1, campo1){
        let { data, error } = await supabase
            .rpc('ver_estado_filtrado2', {
                filtrado:String(campo1),
                f_asistencia:Boolean(asistencia1)
                
            })
        if (error) console.error(error)
        setInvitados(data)
        actualizarPaginacion(data)
    }

    async function verEstadoEnvioAsistencia(asistencia1, envio1){
        let { data, error } = await supabase
            .rpc('ver_estado', {
                f_asistencia:Boolean(asistencia1), 
                f_envio:Boolean(envio1)     
            })
        if (error) console.error(error)
        setInvitados(data)
        actualizarPaginacion(data)
    }

    async function verEstadoEnvio(envio1){
        let { data, error } = await supabase
            .rpc('ver_estado', {
                f_envio:Boolean(envio1)     
            })
        if (error) console.error(error)
        setInvitados(data)
        actualizarPaginacion(data)
    }

    async function verEstadoAsistencia(asistencia1){
        let { data, error } = await supabase
            .rpc('ver_estado1', {
                f_asistencia:Boolean(asistencia1),  
            })
        if (error) console.error(error)
        setInvitados(data)
        actualizarPaginacion(data)
    
    }

    async function actualizarPaginacion(invitadosPaginar){
        setPaginas(Math.ceil(invitadosPaginar.length/registrosPagina));
        indiceInicial=(paginaActual-1)*registrosPagina;
        indiceFinal=indiceInicial+registrosPagina;
        setInvitadosPaginados(invitadosPaginar.slice(indiceInicial, indiceFinal))
    }

    async function obtenAsistententes(){
        const {data, error} = await supabase.schema('public').rpc("obtener_n_asistentes");
        //console.log('Datos recibidos:', data);
        if(error){
            setError(error.message);
            //console.error('Error de Supabase:', error);
            return;
        }
        setAsistentes(data);
    }



     useEffect (() => {
        obtenAsistententes();
     },[])


    useEffect (() => {
        if(campo!=="" && !asistencia && !envio){
            verEstadoFiltrado(campo);
        }else if (campo!=="" && asistencia && envio ){
            verEstadoFiltradoCompleto(campo, asistencia, envio)
        }else if (campo!=="" && envio){
            verEstadoFiltradoEnvio(campo, envio)
        }else if (campo!=="" && asistencia){
            verEstadoFiltradoAsistencia(campo, asistencia)
        }else if(envio && asistencia){
            verEstadoEnvioAsistencia(asistencia, envio)
        }else if(envio){
            verEstadoEnvio(envio)
        }else if(asistencia){
            verEstadoAsistencia(asistencia)
        }else{
            obtenerInvitados();
            obtenerMesas();
        }
        


    },[cambioMesa, campo, asistencia, envio, paginaActual]);

    return (
        <>
        <div className='pagina-privada'>
            <Cabecera />   
            <div className='fondo-privado'>    
                <div className="container-privado">
                    
                    <div className="administracion">

                        {/* Bienvenida */}
                        {usuarioRegistrado && (
                            <div className="bienvenida">
                                <div className="bienvenida-icono">
                                    <span>👋</span>
                                </div>

                                <div className="bienvenida-texto">
                                    <span className="bienvenida-etiqueta">
                                        SESIÓN INICIADA
                                    </span>
                                    <h4>¡Bienvenido!</h4>
                                    <p>{usuarioRegistrado.email}</p>
                                </div>
                            </div>
                        )}

                        {/* Encabezado */}
                        <div className="cabecera-inicial">
                            <div>
                                <h2>Gestión de invitados</h2>
                                <h4>Han confirmado su asistencia {asistentes[0]?.cuenta ?? 0} personas.</h4>
                            </div>
                        </div>

                        {/* Filtros */}
                        <div className="panel-filtros">

                            <div className="busqueda-filtrado">
                                <label htmlFor="buscarInvitado">
                                    Buscar invitados
                                </label>

                                <input
                                    id="buscarInvitado"
                                    type="text"
                                    placeholder="Escribe un nombre..."
                                    onChange={filtrado}
                                />
                            </div>

                            <div className="filtros-opciones">

                                <span className="filtros-titulo">
                                    Filtrar por
                                </span>

                                <label className="filtro-checkbox">
                                    <input
                                        type="checkbox"
                                        name="filtradoEnviado"
                                        value="enviado"
                                        onChange={(e) => setEnvio(e.target.checked)}
                                    />
                                    <span>Envío</span>
                                </label>

                                <label className="filtro-checkbox">
                                    <input
                                        type="checkbox"
                                        name="filtradoAsistencia"
                                        value="asiste"
                                        onChange={(e) => setAsistencia(e.target.checked)}
                                    />
                                    <span>Asiste</span>
                                </label>

                            </div>

                        </div>

                    </div>

                    <Documentos />

                    <table className="tabla-enlaces">
                        <thead>
                            <tr>
                                <th scope="col">Nombre</th>
                                <th scope="col">Grupo</th>
                                <th scope="col">Enlace</th>
                                <th scope="col">Invitación</th>
                                <th scope="col">Contestación</th>
                                <th scope="col">Mesa</th>
                            </tr>
                        </thead>
                        <tbody>
                            {invitadosPaginados.map((invitado, index) => (
                                <tr key={index}>
                                    <td>{invitado.nombre}</td>
                                    <td>{invitado.grupo}</td>
                                    <td>
                                        <Link to={`/confirmacion/${invitado.enlace.substring(invitado.enlace.lastIndexOf("/"))}/${invitado.id}`} target="_blank">Invitación</Link>
                                    </td>
                                    <td>
                                        {invitado.invitado?"Enviada":"No enviada"}
                                    </td>
                                    <td>
                                        {invitado.asistencia!==null?"Ha contestado":"Sin respuesta"}
                                    </td>
                                    <td>
                                        <select value={invitado.mesa} className="selector-gestion" name="selector_mesa" onChange={(e)=>actualizaMesa(invitado.id, e.target.value)} disabled={!invitado.asistencia}>
                                            <option value="-1">Elegir mesa...</option>
                                            {mesas.map((mesa, index) => (
                                                (mesa.cuenta < mesa.personas || mesa.id == invitado.mesa) && <option key={mesa.id} value={mesa.id}>{mesa.nombre} ({mesa.cuenta})</option>
                                            )
                                            )}
                                        </select>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    <Paginacion paginaActual={paginaActual} totalPagina={paginas} cambiarPagina={setPaginaActual}/>
                    <br></br>
                </div>
            </div> 

        </div>
        
        </>
    )
}

