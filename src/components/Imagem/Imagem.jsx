import './Imagem.css'

function Imagem (props) {
    return ( 
        <>
        <div className="img">
        <img src= {props.Foto} alt={props.chama}/>
        
      </div>
        </>
     );
}
export default Imagem