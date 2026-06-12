import './Status.css'

function Status (props) {
    return ( 
        <>
        <div className="estilo">

        <span>
            {props.mensagem}
        </span>
        </div>
        </>
     );
}

export default Status 