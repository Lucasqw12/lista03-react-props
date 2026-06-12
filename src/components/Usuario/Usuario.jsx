import './Usuario.css'

function Usuario (props) {
    return (  
<>
<section>
<div className="usuario">
    <h2>Nome: {props.nome}</h2>
    <p>Idade: {props.idade}</p>
</div>
</section>
</>
       )
}

export default Usuario 