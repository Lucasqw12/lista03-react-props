import './Titulo.css'

function Titulo (props) {
    return (
        <> 
        <div className="enzo">

    <h1 className='exercicio01'> 
        {props.texto}

    </h1>
        </div>

        </>
    )
}

export default Titulo