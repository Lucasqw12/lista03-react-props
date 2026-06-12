import './Botao.css'
function Botao (props) {
    return ( 
        <>
        <div className="botao">
        <button>
            {props.label}
        </button>
        </div>
        </>
     );
}

export default Botao