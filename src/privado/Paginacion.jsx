export default function Paginacion({paginaActual, totalPagina, cambiarPagina}){
    return (
        <div className="paginacion">
            <button className="btn-hecho" onClick={()=>cambiarPagina(paginaActual-1)} disabled={paginaActual===1}>Anterior</button>
            <span> Página {paginaActual} de {totalPagina} </span>
            <button className="btn-hecho" onClick={()=>cambiarPagina(paginaActual+1)} disabled={paginaActual===totalPagina}>Siguiente</button>
        </div>
    )

}