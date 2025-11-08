import TattooMastersCard from '../TattooMastersCard/TattooMastersCard';
import './style.scss'
// import pic1 from '../../assets/img/Main/TattooMasters/pic1.png'
import  { ButtonTabs } from '../Buttons/Buttons';
import { useEffect, useState } from 'react';
const TattooMasters = () => {

    // Запрос к серверу

    const [usersData,setUsersData] = useState([])
   const [masterData,setMasters] = useState([])
   const [styles, setStyles] = useState([])
   const [filter, setFilter] = useState('')


 
    useEffect(() => {
        Promise.all([
            fetch('http://localhost:3000/users').then(res => res.json()),
            fetch('http://localhost:3000/masters').then(res => res.json()),
            fetch('http://localhost:3000/styles').then(res => res.json())
        ]).then(([usersData, mastersData, styles]) => {
            setUsersData(usersData);
            setMasters(mastersData);
            setStyles(styles);
        });
    }, []);


// const filterToSwitch = () => {
//     switch (filter) {
//         case "black":
//             return data.filter(data => data.isColored === "false")
        
//         case "colorful":
//             return data.filter(data => data.isColored === "true")
        
//         case "all":

//        default :
//        return data
//     }
// }


const combinatedData = masterData.map(master => {
    const user = usersData.find(u => u.user_id === master.user_id)
    return {
        ...master,
        first_name:user?.first_name || 'Неизвестно'
    }
})

const filteredData = combinatedData.filter(master => {
    if(filter === 'black') return master.isColored === "false";
    if(filter === 'colorful') return master.isColored === "true";
    return true
})


    

    return ( 
        <section className="tattoo-masters">

            <div className="container container-lr">

            <div className="tatoo-masters__content">

            <h1 className="title tattoo-masters__title">
                Тату Мастера
            </h1>

            <h2 className="tattoo-masters__color-style">Цвет татуировок: </h2>

            <div className="tattoo-masters__tabs">


                
                <ButtonTabs switchColor = {() => setFilter('all')} name =" Показать всех" />
                <ButtonTabs switchColor = {() => setFilter('black')} name =" Черный"  />
                <ButtonTabs switchColor = {() => setFilter('colorful')} name =" Разноцветный" />

    
            </div>

            <div className="tattoo-masters__card">
                        {filteredData.map(master => {

                            const masterStyle = styles
                                .filter(style => style.user_id === master.user_id).map(style => style.name).join(',');

                            return (
                                <TattooMastersCard 
                                    key={master.user_id} 
                                    {...master} 
                                    src={master.image} 
                                    style={masterStyle} // передаем строку
                                />
                            );
                        })}
                    </div>

            </div>


            </div>

        </section>
     );
}
 
export default TattooMasters;