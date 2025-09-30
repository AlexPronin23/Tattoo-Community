import './style.scss'
import pic1 from '../../assets/img/Main/TattooMasters/pic1.png'
const TattooMastersCard = () => {
    return ( 
        <div className="card tattoo__card">

            <div className="tattoo__card-content">

                <a href="#" className="tattoo__card-img">
                    <img className='tattoo__card-picture' src={pic1} alt="Picture 1" />
                </a>

                <h2 className="tattoo__card-name">Имя тату мастера</h2>

                <h3 className="tattoo__card-salon">Тату салон</h3>

                <p className="tattoo__card-style">Стиль мастера</p>
                





            </div>

        </div>
     );
}
 
export default TattooMastersCard;