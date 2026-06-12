import './Paragrafo.css'

function Paragrafo (props) {
    return ( 
<>
<div className="enzo">

<p className="exercicio02">
    {props.conteudo}
</p>
</div>
</>
     )
}

export default Paragrafo