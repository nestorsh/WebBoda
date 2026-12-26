import Cabecera from "./Cabecera";
import Footer from "./Footer";
import "../styles/Form.css"
import { useState, useEffect, useRef } from 'react'
import { supabase } from '../utils/supabase'
import Form from 'react-bootstrap/Form';
import { useParams } from "react-router-dom";
import iConfirmacion from "../assets/confirmacion.png";
import iDeclinacion from "../assets/declinacion.png";
import iAlergia from "../assets/iconoAlergia.png";
import iMusica from "../assets/iconoMusica.png";
import iObservaciones from "../assets/iconoObservaciones.png";
import iCarne from "../assets/carne.png";
import iPescado from "../assets/pescado.png";
import iSinGluten from "../assets/sinGluten.png";
import iVegetariana from "../assets/vegetariana.png";
import iInfantil from "../assets/menuInfantil.png";
 


export default function Formulario(){
    const codigoGrupo=useParams().grupo;
    const idInvitado=useParams().id;

    const [invitados, setInvitados] = useState([]);
    const [invitado, setInvitado]=useState([]);
    const [error, setError]=useState(null);
    const [guardando, setGuardando] = useState(false);
    const [guardandoInvitado, setGuardandoInvitado] = useState(false);
    const [mensaje, setMensaje] = useState("");
    const [invitadoSeleccionado, setInvitadoSeleccionado]=useState(idInvitado ?? 0);
    const [mensajeExitoso, setMensajeExitoso]=useState("");
    const [asistencia, setAsistencia]=useState(true);
    const [permiso, setPermiso]=useState(false);
    const [grupo, setGrupo]=useState("");
    const inputRef=useRef(null);
    var valorBusqueda=0;

    
    useEffect (() => {
        async function obtenerInvitados () {
            const {data, error} = await supabase.schema('public').rpc("ver_invitados", {grupo:codigoGrupo});
            setGrupo(data[0].denominacion);
            //console.log('Datos recibidos:', data);


            if(error){
                setError(error.message);
                //console.error('Error de Supabase:', error);
                return;
            }

            setInvitados(data);
            
        }

        obtenerInvitados();

    }, [guardando,guardandoInvitado]);

    useEffect (() => {
        manejadorSelector({target:{value:invitadoSeleccionado}},false)
    }, [invitados])

    function manejadorSelector(e, limpiar=true){
        setInvitadoSeleccionado(e.target.value);
        valorBusqueda=e.target.value;
        var nInvitado=invitados.find(buscarInvitado);
        console.log(nInvitado)
        if (nInvitado === undefined) {
            nInvitado={
                nombre:"",
                asistencia:null,
                menu:null,
                dieta:null, 
                alergia:null,
                denominacion: grupo,
                observaciones: null,
                cancion: null
            }   
        }
        setInvitado(nInvitado);
        setAsistencia(nInvitado.asistencia);
        setPermiso(nInvitado.permiso);
        setGrupo(nInvitado.denominacion);

        if(limpiar){
            setMensaje("");
            setMensajeExitoso("");
        }

    }

    function buscarInvitado(value, index, array){
        if(value.id===valorBusqueda){
            return value;
        }
        return null;
    }

    async function insertarInvitado(e){
        const nombreNuevo=inputRef.current.value;
        setGuardandoInvitado(true);
        try{
            if(invitado.permiso){
                const {error} =await supabase.schema("public").rpc("inserta", {
                    nombre_n: nombreNuevo,
                    grupo: String(invitado.idgrupo),
                    permiso:false,
                    id_i:String(invitado.id)
                });
                setPermiso(false);
                setMensajeExitoso("¡Invitado/a registrado/a!");
            }else{
                setMensaje("No se pudo agregar el invitado/a");
            }
            
        }catch(error){
            setError("No se pudo agregar el invitado/a");
            setMensaje("No se pudo agregar el invitado/a");
        }finally{
            setGuardandoInvitado(false);
        }

    }

    async function guardarRespuestas(event){
        setMensajeExitoso("");
        event.preventDefault();
        setError(null);

        const formulario=new FormData(event.currentTarget);
        const asistenciaValor = formulario.get("asistencia");

        if(asistenciaValor === null){
            setError("Se debe seleccionar un invitado e indicar si asistirá");
            setMensaje("Se debe seleccionar un invitado/a e indicar si asistirá");
            setMensajeExitoso("");
            return;
        }

        if(invitadoSeleccionado===0){
            setError("Se debe seleccionar un invitado");
            setMensaje("Se debe seleccionar un invitado/a");
            setMensajeExitoso("");
            return;
        }

        setGuardando(true);

        try{

            const {error} =await supabase.schema("public").rpc("actualiza", {
                ide: String(invitadoSeleccionado),
                asis: asistenciaValor,
                aler: formulario.get("alergias") ?? null,
                die: formulario.get("dieta") ?? null,
                men: formulario.get("comida") ?? null,
                obs: formulario.get("observaciones") ?? null,
                can: formulario.get("cancion") ?? null,
            });
            setMensajeExitoso("¡Datos guardados!");
            setInvitadoSeleccionado(0);
            setMensaje("");
        }catch(error){
            setError("No se pudieron guardar las respuestas.");
        } finally{
            setGuardando(false);
            setPermiso(false);
        }
    }

    return (
        <>
        <Cabecera />
        <div className="fondo">        
            <div className="container">
                <div id="intro-asistencia" className="caja">
                    <div><h3>Formulario Asistencia - {grupo ?? null}</h3></div>
                </div>

                <div id="caja_selector" className="caja">
                    <Form.Group id="selector" controlId="invitados">
                        <Form.Label>Selecciona un invitado/a: </Form.Label>
                        <Form.Select name="invitados" id="invitados" value={invitadoSeleccionado} onChange={manejadorSelector}>
                            <option key="0" value="0">Invitado...</option>
                            {invitados.map((invitado) => (
                                <option  key={invitado.id} value={invitado.id}>{invitado.nombre}</option>
                            ))}   
                        </Form.Select>
                    </Form.Group>
                    {!invitado.bebe && !invitado.menor && permiso && asistencia && <><div id="caja_extra">
                        <br></br>
                        <label htmlFor="invitado_nuevo">Introduce el nombre del invitado/a: </label>
                        <input type="text" ref={inputRef} id="invitado_nuevo" name="invitado_nuevo" placeholder="Escribe su nombre..."></input>
                        <button type="button" onClick={insertarInvitado}>Añadir</button>
                    </div></>}

                </div>
            
                <form key={invitado.id ?? "sin-invitado"} onSubmit={guardarRespuestas}>
                    <div id="sec_asitencia" className="caja">
                        <h4>¿Asistirás?</h4>
                        <div className="opcion-radio">
                            <input type="radio" id="input_si" name="asistencia" value="true" defaultChecked={invitado.asistencia===true} onChange={(e) => setAsistencia(true)} required></input>
                            <img className="iconos" src={iConfirmacion} alt="confirmacion" />
                            <label htmlFor="input_si">Sí </label>  
                        </div>
                        <div className="opcion-radio">
                            <input type="radio" id="input_no" name="asistencia" value="false" defaultChecked={invitado.asistencia===false} onChange={(e) => setAsistencia(false)} required></input>
                            <img className="iconos" src={iDeclinacion} alt="confirmacion" />
                            <label htmlFor="input_no">No </label>
                        </div>
                    </div>
                    {!invitado.bebe && <><div id="sec_comida" className="caja">
                        <h4>¿Qué te gustaría comer?</h4>
                        {!invitado.menor && !invitado.bebe &&
                        <>
                        <div className="opcion-radio">
                            <input type="radio" id="input_carne" name="comida" value="carne" defaultChecked={invitado.menu==="carne"} disabled={!asistencia} required></input>
                            <img className="iconos" src={iCarne} alt="carne" />
                            <label htmlFor="input_carne">Carne </label> 
                        </div>
                        
                        <div className="opcion-radio">
                            <input type="radio" id="input_pescado" name="comida" value="pescado" defaultChecked={invitado.menu==="pescado"} disabled={!asistencia} required></input>
                            <img className="iconos" src={iPescado} alt="pescado" />
                            <label htmlFor="input_pescado">Pescado</label> 
                        </div>
                        <div className="opcion-radio">
                            <input type="radio" id="input_vegetariano" name="comida" value="vegetariana" defaultChecked={invitado.menu==="vegetariana"} disabled={!asistencia} required></input>
                            <img className="iconos" src={iVegetariana} alt="vegetariana" />
                            <label htmlFor="input_vegtariano">Opción vegetariana</label>
                        </div>
                        <div className="opcion-radio">
                            <input type="radio" id="input_celiaco" name="comida" value="celiaca" defaultChecked={invitado.menu==="celiaca"} disabled={!asistencia} required></input>
                            <img className="iconos" src={iSinGluten} alt="sin gluten" />
                            <label htmlFor="input_celiaco">Opción celiaca</label>
                        </div>
                        </>}
                        {invitado.menor &&
                        <>
                        <div className="opcion-radio">
                            <input type="radio" id="input_infantil" name="comida" value="infantil" defaultChecked={invitado.menu==="infantil"} disabled={!asistencia} required></input>
                            <img className="iconos" src={iInfantil} alt="menú infantil" />
                            <label htmlFor="input_infantil">Menú infantil</label>
                        </div>
                        </>}
                                            
                    </div></>}
                    {!invitado.bebe && 
                    <><div id="sec_dieta" className="caja">
                        <div className="sec-alergias">  
                            <h4>¿Alguna alergia a tener en cuenta?</h4> 
                            {/*<img className="iconos" src={iAlergia} alt="alergias" /> */}
                        </div>
                        {invitado.alergia !== null && invitado.alergia !== ""
                            ? <div className="caja_texto">
                                <textarea type="text" id="alergias" name="alergias" rows="3" col="3" defaultValue={invitado.alergia} disabled={!asistencia}></textarea>
                            </div>
                            : <div className="caja_texto">
                                <textarea type="text" id="alergias" name="alergias" rows="3" col="3" placeholder="Escribe tus alergías aquí" disabled={!asistencia}></textarea>
                            </div>
                        }         
                        
                    </div></>}
                    {!invitado.bebe && !invitado.menor && 
                    <><div id="sec_cancion" className="caja">
                        <h4>¿Te gustaría que pusieramos alguna canción?</h4>
                        {invitado.cancion !== null && invitado.canción !== ""
                            ? <div className="caja_texto">
                                <textarea type="text" id="cancion" name="cancion" rows="3" col="3" defaultValue={invitado.canción} disabled={!asistencia}></textarea>
                            </div>
                            : <div className="caja_texto">
                                <textarea type="text" id="cancion" name="cancion" rows="3" col="3" placeholder="Escribe tu canción aquí" disabled={!asistencia}></textarea>
                            </div>
                        }         
                        
                    </div></>}
                    {!invitado.bebe && !invitado.menor && 
                    <><div id="sec_sugerencias" className="caja">
                        <h4>Por último... ¿te gustaría comentarnos algo que debamos tener en cuenta?</h4>
                        {invitado.observaciones !== null && invitado.observaciones !== ""
                            ? <div className="caja_texto">
                                <textarea id="observaciones" name="observaciones" rows="3" col="3" defaultValue={invitado.observaciones} disabled={!asistencia}></textarea>
                            </div>
                            : <div className="caja_texto">
                                <textarea id="observaciones" name="observaciones" rows="3" col="3" placeholder="Escribe tu comentario aquí" disabled={!asistencia}></textarea>
                            </div>
                        }         
                        
                    </div></>}
                    
                    <div className="botonera">
                        <input type="submit" value="Guardar"></input>
                    </div>
                    
                </form>
                {mensajeExitoso && <div id="mensajeExito" className="alerta">
                    <span className="alerta-mensaje">{mensajeExitoso}</span>
                </div>}
                {mensaje && <div id="mensajeAviso" className="alerta">
                    <span className="alerta-mensaje">{mensaje}</span>
                </div>}
    
            </div>
        </div>
        
        <Footer />

        </>
    )
}