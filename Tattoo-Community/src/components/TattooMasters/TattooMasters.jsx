import TattooMastersCard from '../TattooMastersCard/TattooMastersCard';
import './style.scss'
import pic1 from '../../assets/img/Main/TattooMasters/pic1.png'
const TattooMasters = () => {
    return ( 
        <section className="tattoo-masters">

            <div className="container container-lr">

            <div className="tatoo-masters__content">

            <h1 className="title tattoo-masters__title">
                Тату Мастера
            </h1>

            <h2 className="tattoo-masters__color-style">Цвет татуировок: </h2>

            <div className="tattoo-masters__tabs">

                <button  className="button button__tabs" data-tabs-color = 'black'>Показать всех</button>
                <button  className="button button__tabs" data-tabs-color = 'black'>Черный</button>
                <button className="button button__tabs" data-tabs-color = 'colerful'>Разноцветный</button>


            </div>

            <div className="tattoo-masters__card">

                <TattooMastersCard src={pic1} name='Имя тату мастера' salon = 'Тату салон:' color='Цвет татуировок::' style = 'Стиль тату мастера'/>
                <TattooMastersCard src={pic1} name='Имя тату мастера' salon = 'Тату салон:' color='Цвет татуировок:' style = 'Стиль тату мастера'/>
                <TattooMastersCard src={pic1} name='Имя тату мастера' salon = 'Тату салон:' color='Цвет татуировок:' style = 'Стиль тату мастера'/>

            </div>

            </div>


            </div>

        </section>
     );
}
 
export default TattooMasters;