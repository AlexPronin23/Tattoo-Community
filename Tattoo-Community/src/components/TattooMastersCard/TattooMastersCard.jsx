import './style.scss'
const TattooMastersCard = ({src,first_name,salon,experience,isColored,style}) => {
    return ( 
        <div className="card tattoo__card">

            <div className="tattoo__card-content">

                <a href="#" className="tattoo__card-img">
                    <img className='tattoo__card-picture' src={src} alt="Picture 1" />
                </a>

                <h2 className="tattoo__card-name">{first_name}</h2>

                <h3 className="tattoo__card-salon">{salon}</h3>

                <h3 className="tattoo__card-experience">Опыт:  {experience} лет</h3>

                <p className="tattoo__card-color"> Использую цветные краски : {isColored === "true" ? "Да" : "Нет"}</p>

                <p className="tattoo__card-style">{style} </p>
                
            </div>

        </div>
     );
}
 
export default TattooMastersCard;