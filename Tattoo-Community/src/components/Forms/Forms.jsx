
import './style.scss'

import addButton from './../../assets/icon/Header/add button.svg'


import { useState } from 'react';
import { ButtonForm } from '../Buttons/Buttons';
import { useScroll } from '../Context/Scroll';
import { use } from 'react';




const Forms = () => {

    const[switchToForm,setSwitchToForm] = useState('logIn')

    const[isTattooMasters, setTattooMasters] = useState(false)

    const handleForms = (val) => {
       setSwitchToForm(val)

    }


    const{formsRef} = useScroll()


    return ( 
        
        <section className="forms" ref={formsRef}>

            <div className="container">

                <h1 className="title forms__title">Форма</h1>

                <div className="forms__tabs">

                    <button onClick={() => handleForms('logIn')} className={`forms__tab ${switchToForm === "logIn" ? 'active' : ''}`}>Войти</button>
                    <button  onClick={() =>  handleForms('signIn')} className={`forms__tab ${switchToForm === "signIn" ? 'active' : ''}`}>Регистрация</button>

                </div>

                <div className="forms__inner">

                        {switchToForm === 'logIn' ? (

                            <>

                             <h1 className="title forms__title-form">Войти</h1>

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
                            
                            </>

                        ) : (
                            <>

                      <h1 className="title forms__title-form">Регистрация</h1>
                    
                                <form className="forms__sign">
                                    <div className="forms__content forms__content-signIn">
                                        
                                        <div className="forms__field">
                                            <label className='label' htmlFor="name">Имя: </label>
                                            <input 
                                                className='input' 
                                                type="text" 
                                                id="name"
                                                placeholder="value"
                                            />
                                        </div>
                    
                                        <div className="forms__field">
                                            <label className='label' htmlFor="email">Email: </label>
                                            <input 
                                                className='input' 
                                                type="email" 
                                                id="emailSignIn"
                                                placeholder="email"
                                            />
                                        </div>
                    
                                        <div className="forms__field">
                                            <label className='label' htmlFor="password">Пароль: </label>
                                            <input 
                                                className='input' 
                                                type="password" 
                                                id="passwordSignIn"
                                                placeholder="password"
                                            />
                                        </div>
                    
                                        <div className="forms__field">
                                            <label className='label' htmlFor="phone">Телефон: </label>
                                            <input 
                                                className='input' 
                                                type="tel" 
                                                id="phoneSignIn"
                                                placeholder="phone"
                                            />
                                        </div>
                    
                                        <div className="forms__field">
                                            <label className='label' htmlFor="switch"> Тату мастер? </label>
                                            <input 
                                                onChange={() => setTattooMasters(!isTattooMasters)}
                                                className='input-checkbox' 
                                                type="checkbox" 
                                                id="switchToType"
                                                checked={isTattooMasters}
                                            />
                                        </div>
                    
                                        {/* Дополнительные поля для тату-мастеров */}
                                        {isTattooMasters && (
                                            <>
                                                <div className="forms__field">
                                                    <label className='label' htmlFor="experience">Опыт: </label>
                                                    <input 
                                                        className='input' 
                                                        type="text" 
                                                        id="experience"
                                                        placeholder="Опыт работы"
                                                    />
                                                </div>
                    
                                                <div className="forms__field">
                                                    <label className='label' htmlFor="tattoo-salon">Тату салон: </label>
                                                    <input 
                                                        className='input' 
                                                        type="text" 
                                                        id="tattooSalon"
                                                        placeholder="Название салона"
                                                    />
                                                </div>
                    
                                                <div className="forms__field">
                                                    <label className='label' htmlFor="color of tattoo">Цвет татуировки: </label>
                                                    <select className="select" name="choise">
                                                        <option value="black">Черный</option>
                                                        <option value="colorful">Разноцветный</option>
                                                    </select>
                                                </div>
                    
                                                <div className="forms__field">
                                                    <label className='label' htmlFor="styles of tattoo">Стили: </label>
                                                    <div className="form__checkbox">
                                                        <input className='input-checkbox' type="checkbox" id='checkbox1' />
                                                        <label className='label-checkbox' htmlFor="checkbox1">Олд-скул</label>
                    
                                                        <input className='input-checkbox' type="checkbox" id='checkbox2' />
                                                        <label className='label-checkbox' htmlFor="checkbox2">Традиционный</label>
                    
                                                        <input className='input-checkbox' type="checkbox" id='checkbox3' />
                                                        <label className='label-checkbox' htmlFor="checkbox3">Реализм</label>
                                                    </div>
                                                </div>
                    
                                                <div className="forms__portfolio">
                                                    <h1 className="title forms__portfolio--title">Портфолио</h1>
                                                    <div className="forms__portfolio-buttons">
                                                        {[...Array(6)].map((_, index) => (
                                                            <button key={index} className="portfolio-upload-btn">
                                                                <img src={addButton} alt="Upload photo" />
                                                                <input type="file" className="portfolio-input" />
                                                            </button>
                                                        ))}
                                                    </div>
                                                </div>
                                            </>
                                        )}
                                    </div>
                    
                                    <div className="forms__buttons">
                                        <ButtonForm name='Зарегистрироваться'/>
                                    
                                    </div>
                                </form>
                    
                    </>
        
                        )}
                    
                </div>

            </div>

        </section>
     );
}
 
export default Forms;