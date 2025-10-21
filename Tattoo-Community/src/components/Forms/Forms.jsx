
import './style.scss'

import { useState } from 'react';
import { ButtonForm } from '../Buttons/Buttons';
import { useScroll } from '../Context/Scroll';




const Forms = () => {

    const[isActive,setIsAcitve] = useState('logIn')

    const handleState = (val) => {
        setIsAcitve(val)
    }

    const{formsRef} = useScroll()


    return ( 
        <section className="forms" ref={formsRef}>

            <div className="container">

                <h1 className="title forms__title">Форма</h1>

                <div className="form__tabs">

                    <button onClick={() => handleState('logIn')} className={`form__tab ${isActive === "logIn" ? 'active' : ''}`}>Войти</button>
                    <button  onClick={() => handleState('signIn')} className={`form__tab ${isActive === "signIn" ? 'active' : ''}`}>Регистрация</button>

                </div>

                <div className="forms__inner">

                       <h1 className="title form__title-logIn">Войти</h1>


                <form className='forms__logIn'>

                        <div className="forms__content">

                            <div className="forms__field">
                                 <label className='label' htmlFor="email">Email: </label>
                         <input 
                        className='input' 
                         type="email" 
                         id="emailLogIn"
                          placeholder="email"
                            />

                            </div>

                            <div className="forms__field">
                                
                        <label className='label' htmlFor="password">Пароль: </label>
                    <input 
                        className='input' 
                         type="passwordLogIn" 
                            id="password"
                        placeholder="password"
          />
                            </div>

                        </div>

                          <div className="forms__buttons">

                            <ButtonForm name = 'Войти'/>
                    
                            </div>

                        </form>



                </div>

               



            </div>

        </section>
     );
}
 
export default Forms;