import './Saudacao.css'

function Saudacao (props){
    return(
        <>
        <div className="subtitulo">
        <h2> {props.texto} </h2>
        </div>
        </>
    )
}

export default Saudacao