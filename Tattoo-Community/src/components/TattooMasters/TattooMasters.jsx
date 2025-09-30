import TattooMastersCard from '../TattooMastersCard/TattooMastersCard';
import './style.scss'
const TattooMasters = () => {
    return ( 
        <section className="tattoo-masters">

            <div className="container container-lr">

            <div className="tatoo-masters__content">

            <h1 className="title tattoo-masters__title">
                Тату Мастера
            </h1>

            <div className="tattoo-masters__card">

                <TattooMastersCard/>

            </div>

            </div>


            </div>

        </section>
     );
}
 
export default TattooMasters;