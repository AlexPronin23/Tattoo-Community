import headerLogo from '../../assets/icon/Header/Tattoo Community.svg'
import close from '../../assets/icon/Header/close.svg'


export const DesktopNav = () => {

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

                <a href="" className="header__item header__item-img">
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

export const MobileNav = ({closeMobileNav}) => {
    
    return(

       <div className="mobile__nav "> 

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
                    Тату мастера
                </a>

            </li>

            <li className="header__items">

                <a href="" className="header__item">
                    Услуги
                </a>

            </li>
        </ul>


          <button 
                        type='button' 

                        onClick={closeMobileNav}
                      
                        className='mobile__close'
                    >
                        <img src={close} alt="Close" />
                    </button>




       </div>

         
        



    )
    
   

}
 