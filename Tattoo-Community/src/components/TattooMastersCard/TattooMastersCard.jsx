import './style.scss'
const TattooMastersCard = ({src,name,salon,color,style}) => {
    return ( 
        <div className="card tattoo__card">

            <div className="tattoo__card-content">

                <a href="#" className="tattoo__card-img">
                    <img className='tattoo__card-picture' src={src} alt="Picture 1" />
                </a>

                <h2 className="tattoo__card-name">{name}</h2>

                <h3 className="tattoo__card-salon">{salon}</h3>

                <p className="tattoo__card-color">{color}</p>

                <p className="tattoo__card-style">{style}</p>
                





            </div>

        </div>
     );
}
 
export default TattooMastersCard;