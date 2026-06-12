import './Card.css'

function Card (props){
    return(
        <>
        <section>
        <div className="card">
            <h1>{props.titulo}</h1>
            <p>{props.descricao}</p>
        </div>
        </section>
        </>
    )
}

export default Card

