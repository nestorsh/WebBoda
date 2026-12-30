import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { useEffect, useState} from 'react'
import { supabase } from '../utils/supabase'
import logo from "../assets/logo.png";

export default function Documentos(){
    const [invitados, setInvitados]=useState([]);
    const [menus, setMenus]=useState([]);
    const [alergias, setAlergias]=useState([]);
    const [lista, setLista]=useState([]);
    const [actualiza, setActualiza]=useState(0);
    const [resumen, setResumen]=useState([]);

    async function obtenerInvitados(){
        const {data, error} = await supabase.schema('public').rpc("obtener_invitados_por_mesa");
        //console.log('Datos recibidos:', data);
        if(error){
            setError(error.message);
            //console.error('Error de Supabase:', error);
            return;
        }
        setInvitados(data);
    }

    async function obtenerResumenMenus(){
        const {data, error} = await supabase.schema('public').rpc("obtener_resumen_menus");
        //console.log('Datos recibidos:', data);
        if(error){
            setError(error.message);
            //console.error('Error de Supabase:', error);
            return;
        }
        setMenus(data);
    }

    async function obtenerAlergias(){
        const {data, error} = await supabase.schema('public').rpc("obtener_alergias_intolerancias");
        //console.log('Datos recibidos:', data);
        if(error){
            setError(error.message);
            //console.error('Error de Supabase:', error);
            return;
        }
        setAlergias(data);
        
    }

    async function obtenerCanciones(){
        const {data, error} = await supabase.schema('public').rpc("obtener_canciones");
        //console.log('Datos recibidos:', data);
        if(error){
            setError(error.message);
            //console.error('Error de Supabase:', error);
            return;
        }
        setLista(data);
    }

    async function obtenerResumen(){
        const {data, error} = await supabase.schema('public').rpc("obtener_resumen");
        //console.log('Datos recibidos:', data);
        if(error){
            setError(error.message);
            //console.error('Error de Supabase:', error);
            return;
        }
        setResumen(data);
    }

    useEffect(()=>{
        obtenerInvitados();
        obtenerResumenMenus();
        obtenerAlergias();
        obtenerCanciones();
        obtenerResumen();
    },{actualiza});

    function paginacion(doc,ancho, alto){

        const totalPaginas = doc.internal.getNumberOfPages();

        for (let pagina = 1; pagina <= totalPaginas; pagina++) {

            doc.setPage(pagina);

            doc.setFontSize(9);
            doc.setTextColor(120, 120, 120);

            doc.text(
                `Página ${pagina} de ${totalPaginas}`,
                ancho - 14,
                alto - 8,
                { align: 'right' }
            );
        }
    }

    function actualizar(){
        setActualiza(actualiza+1);
        window.location.reload();
        alert("Datos actualizados");
    }

    function obtenerInformacionMesas(){
        const doc = new jsPDF();

        const ancho = doc.internal.pageSize.getWidth();
        const alto = doc.internal.pageSize.getHeight();
        
        autoTable(doc, {
            head: [['Mesa','Invitado', 'Menú', 'Alergia', 'Dieta', 'Observaciones']],
            body: invitados.map(invitado =>[
                invitado.mesa,
                invitado.nombre,
                invitado.menu,
                invitado.alergia, 
                invitado.dieta, 
                invitado.observaciones
            ]),
            startY: 40,
            headStyles: {
                fillColor: [60, 100, 150],
                textColor: [255, 255, 255],
                fontStyle: 'bold'
            },
            styles: {
                fontSize: 9,
                cellPadding: 3
            },

            didDrawPage: function () {

                doc.addImage(logo, 'PNG', ancho / 2 - 10, 5, 20, 20);

                doc.setFontSize(14);
                doc.text("LISTADO DE INVITADOS POR MESA", ancho / 2, 32, {
                align: "center"
                });
            }
        })

        paginacion(doc, ancho, alto);
        doc.save("organizacion-mesas.pdf")

    }

    function obtenerInformacionMenusAlergias(){
        const doc = new jsPDF();

        const ancho = doc.internal.pageSize.getWidth();
        const alto = doc.internal.pageSize.getHeight();

        autoTable(doc, {
            head: [['Menú','Cantidad']],
            body: resumen.map(res =>[
                res.menu,
                res.cuenta
            ]),
            startY: 40,
            headStyles: {
                fillColor: [60, 100, 150],
                textColor: [255, 255, 255],
                fontStyle: 'bold'
            },
            styles: {
                fontSize: 9,
                cellPadding: 3
            },

            didDrawPage: function () {

                doc.addImage(logo, 'PNG', ancho / 2 - 10, 5, 20, 20);

                doc.setFontSize(14);
                doc.text("RESUMEN MENÚS", ancho / 2, 32, {
                align: "center"
                });
            }
        })

        doc.addPage();

        autoTable(doc, {
            head: [['Mesa','Carne', 'Pescado', 'Vegetariano', 'Infantil', 'Celicaco', 'Total']],
            body: menus.map(menu =>[
                menu.mesa, 
                menu.carne,
                menu.pescado,
                menu.vegetariana,
                menu.infantil,
                menu.celiaca,
                menu.total
            ]),
            startY: 40,
            headStyles: {
                fillColor: [60, 100, 150],
                textColor: [255, 255, 255],
                fontStyle: 'bold'
            },
            styles: {
                fontSize: 9,
                cellPadding: 3
            },

            didDrawPage: function () {

                doc.addImage(logo, 'PNG', ancho / 2 - 10, 5, 20, 20);

                doc.setFontSize(14);
                doc.text("LISTADO DE MENÚS", ancho / 2, 32, {
                align: "center"
                });
            }
        })

         doc.addPage();
        
        autoTable(doc, {
            head: [['Invitado','Alergias']],
            body: alergias.map(alergia =>[
                alergia.nombre, 
                alergia.alergia
            ]),
            startY: 40,
            headStyles: {
                fillColor: [60, 100, 150],
                textColor: [255, 255, 255],
                fontStyle: 'bold'
            },
            styles: {
                fontSize: 9,
                cellPadding: 3
            },

            didDrawPage: function () {

                doc.addImage(logo, 'PNG', ancho / 2 - 10, 5, 20, 20);

                doc.setFontSize(14);
                doc.text("LISTADO DE ALERGIAS", ancho / 2, 32, {
                align: "center"
                });
            }
        })

        paginacion(doc, ancho, alto);
        doc.save("organizacion-menus-alergias.pdf")

    }

    function obtenerPlayList(){
        const doc = new jsPDF();

        const ancho = doc.internal.pageSize.getWidth();
        const alto = doc.internal.pageSize.getHeight();
        
        autoTable(doc, {
            head: [['Canciones']],
            body: lista.map(cancion =>[
                cancion.canciones
            ]),
            startY: 40,
            headStyles: {
                fillColor: [60, 100, 150],
                textColor: [255, 255, 255],
                fontStyle: 'bold'
            },
            styles: {
                fontSize: 9,
                cellPadding: 3
            },

            didDrawPage: function () {

                doc.addImage(logo, 'PNG', ancho / 2 - 10, 5, 20, 20);

                doc.setFontSize(14);
                doc.text("LISTADO DE CANCIONES", ancho / 2, 32, {
                align: "center"
                });
            }
        })

        paginacion(doc, ancho, alto);
        doc.save("canciones.pdf")
    }

    return (
        <>
        <div className='botonera_exportar'>
            <button onClick={actualizar} className='btn-hecho'>Actualizar datos</button>
            <button onClick={obtenerInformacionMesas} className='btn-hecho'>Exportar documento de mesas</button>
            <button onClick={obtenerInformacionMenusAlergias} className='btn-hecho'>Exportar documento de menús y alergias</button>
            <button onClick={obtenerPlayList} className='btn-hecho'>Exportar playlist</button>

        </div>
        </>
    )

}