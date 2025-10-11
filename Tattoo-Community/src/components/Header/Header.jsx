import './style.scss'
import avatar from '../../assets/icon/Header/Avatar.svg'
import burgerMenu from '../../assets/icon/Header/Burger menu.svg'
import headerLogo from '../../assets/icon/Header/Tattoo Community.svg'

import Nav from '../Nav/Nav';
import Modal from '../Modal/Modal';
import { useEffect, useState } from 'react';
const Header = () => {

//    const[isMobile,setMobile] = useState(false) 
   const [open,setOpen] = useState(false)

 
//    useEffect(() => {

//     const checkResize = () => {
//         setMobile(window.innerWidth <= 500)
//     }

//     checkResize()

//     window.addEventListener('resize', checkResize)

//     return () => window.removeEventListener('resize', checkResize)

//    })

    return ( 

        <header className="header">

            <div className="container">

                <div className="header__inner">
                    

                     <button className='header__burger'>
                        <img src={burgerMenu} alt="Burger menu" />
                    </button>

                    <a href="#" className="header__logo">
                        <img src={headerLogo} alt="Mobile header logo" />
                    </a>

                


                    <nav className="header__nav">

                    <Nav/>


                    </nav>

                <div className="header__avatar">
                    <button onClick={() => setOpen(true)}>
                        <img src={avatar} alt="" />
                    </button>
                </div>

                </div>

            </div>

            <div className={` modal ${open ? "open" : ''} `}>

                <Modal closeModal = {() => setOpen(false)} />

            </div>

           <div className="header__content">

            <div className="container container-sm">

                <div className="header__wrapper">

                <h1 className="title header--title">Вступай в клуб <br /> единомышленников</h1>

                <p className="header__descr">Добро пожаловать в дружное пространство для <br /> обмена идеями, поддержкой и совместных проектов <br /> — участвуй, вдохновляй и находи своих людей.</p>

                <h3 className="header__subtitle">Что мы предоставляем:</h3>

                <div className="header__services">

                <ul>

                    <li className="header__service">Общение и обмен опытом </li>

                    <li className="header__service">Оказания услуг</li>

                    <li className="header__service">Продвижение своего бренда</li>


                </ul>
                
                </div>


                </div>

            </div>

           </div>

        </header>
     );
}
 
export default Header;