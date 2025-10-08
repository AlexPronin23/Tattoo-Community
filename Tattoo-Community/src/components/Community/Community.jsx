
import { Button } from '../Buttons/Buttons';
import './style.scss'
const Community = () => {
    return ( 
        <section className="community">


                <h1 className="title community__title">Сообщество</h1>

                <div className="community__content">

                <h2 className="community__question">О чем чат?</h2>
                <p className="community__anwser">Обмен опытом, разбор кейсов, обсуждение техники, <br /> материалов, стерилизации, риска и безопасности</p>

                <h2 className="community__question">Кому будет полезен?</h2>
                <p className="community__anwser">Мастерам любого уровня и похожим специалистам — <br /> ученикам, арт-директорам, владельцам студий и <br /> поставщикам материалов.</p>


                <Button name = 'Присоединяйся'/>
                
                </div>



        </section>
     );
}
 
export default Community;