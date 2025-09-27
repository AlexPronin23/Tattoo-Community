
import './style.scss'
const Card = ({src,title}) => {
    return ( 

        <div className="card">

            <div className="card__content">

            <a href="#" className="card__img">
                <img className='card__picture' src={src} alt="Picture 1" />
            </a>

            <h2 className="card__title">{title}</h2>

            </div>


        </div>

        
     );
}
 
export default Card;