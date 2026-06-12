import  './Produto.css'

function Produto (props) {
    return (  
        <>
        <section>
        <div className="produto">
        <h2>Nome: {props.produto}</h2>
        <p>Preço: {props.valor}</p>
        </div>
        </section>
        </>
    );
}

export default Produto 
