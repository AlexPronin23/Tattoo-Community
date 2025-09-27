import Card from "../Card/Card";
import './style.scss'
import pic1 from '../../assets/img/Main/Services/pic1.png'
import pic2 from '../../assets/img/Main/Services/pic2.png'
import pic3 from '../../assets/img/Main/Services/pic3.png'

const Services = () => {
    return ( 

        <section className="services">

            <div className="container container-lr">

            <h1 className="title services__title">Услуги</h1>
            

            <div className="services__card">


            <Card src = {pic1} title = 'Профиль и портфолио мастера' />
            <Card src = {pic2} title = 'Продвижение бренда' />
            <Card src = {pic3}  title = 'Общение с коллегами по цеху' />


            </div>

            </div>


        </section>
     );
}
 
export default Services;