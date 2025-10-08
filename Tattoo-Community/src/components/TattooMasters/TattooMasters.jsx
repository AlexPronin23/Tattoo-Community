import TattooMastersCard from '../TattooMastersCard/TattooMastersCard';
import './style.scss'
import pic1 from '../../assets/img/Main/TattooMasters/pic1.png'
import  { ButtonTabs } from '../Buttons/Buttons';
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


                <ButtonTabs name =" Показать всех" dataTab = 'all'/>
                <ButtonTabs name =" Черный" dataTab = 'black'/>
                <ButtonTabs name =" Разноцветный" dataTab = 'colorful'/>

    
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