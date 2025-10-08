import { useRef } from 'react';
import headerLogo from '../../assets/icon/Header/Tattoo Community.svg'
const Nav = () => {

    return ( 

        <ul className="header__list">

            <li className="header__items">

                <a href="" className="header__item">
                    О нас
                </a>
                
            </li>

            <li className="header__items">

                <a href="" className="header__item">
                    Контакты
                </a>
            </li>

            <li className="header__items">

                <a href="" className="header__item">
                    <img src={headerLogo} alt="" />
                </a>

            </li>

            <li className="header__items">

                <a href="" className="header__item">
                    Тату мастера
                </a>

            </li>

            <li className="header__items">

                <a href="" className="header__item">
                    Услуги
                </a>

            </li>
        </ul>
     );
}
 
export default Nav;