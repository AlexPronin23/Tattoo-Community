import '../Modal/style.scss';
import close from '../../assets/icon/Header/close.svg'
import addButton from './../../assets/icon/Header/add button.svg'
import { useState } from 'react';
import { ButtonForm } from '../Buttons/Buttons';


export const FormLogIn = ({switchToSignIn ,closeModal}) => {
    return ( 
        
      <div className="modal__content">

         <h1 className="title form__title-logIn">Войти</h1>


                <form className='form__logIn'>

                        <div className="form__content">

                            <div className="form__field">
                                 <label className='label' htmlFor="email">Email: </label>
                         <input 
                        className='input' 
                         type="email" 
                         id="emailLogIn"
                          placeholder="email"
                            />

                            </div>

                            <div className="form__field">
                                
                        <label className='label' htmlFor="password">Пароль: </label>
                    <input 
                        className='input' 
                         type="passwordLogIn" 
                            id="password"
                        placeholder="password"
          />
                            </div>

                        </div>

                          <div className="form__buttons">

                            <ButtonForm name = 'Войти'/>

                        {/* <button className='button form__button'>Войти</button> */}

                        <button onClick={ switchToSignIn} className='form__redirect'>Еще нет аккаунта?</button>

                    
                            </div>

                        <button type='button' onClick={closeModal} className='form__close'>
                            <img src={close} alt="Close" />
                        </button>

                        </form>

      </div>

        
        
        

                

     );
}

export const FormSignIn = ({ switchToLogIn, closeModal }) => {
    const [isTattooMasters, setTattooMasters] = useState(false);

    return (
        <div className="modal__content__large">
            <h1 className="title form--title-signIn">Регистрация</h1>

            <form className="form__sign">
                <div className="form__content form__content-signIn">
                    
                    <div className="form__field">
                        <label className='label' htmlFor="name">Имя: </label>
                        <input 
                            className='input' 
                            type="text" 
                            id="name"
                            placeholder="value"
                        />
                    </div>

                    <div className="form__field">
                        <label className='label' htmlFor="email">Email: </label>
                        <input 
                            className='input' 
                            type="email" 
                            id="emailSignIn"
                            placeholder="email"
                        />
                    </div>

                    <div className="form__field">
                        <label className='label' htmlFor="password">Пароль: </label>
                        <input 
                            className='input' 
                            type="password" 
                            id="passwordSignIn"
                            placeholder="password"
                        />
                    </div>

                    <div className="form__field">
                        <label className='label' htmlFor="phone">Телефон: </label>
                        <input 
                            className='input' 
                            type="tel" 
                            id="phoneSignIn"
                            placeholder="phone"
                        />
                    </div>

                    <div className="form__field">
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
                            <div className="form__field">
                                <label className='label' htmlFor="experience">Опыт: </label>
                                <input 
                                    className='input' 
                                    type="text" 
                                    id="experience"
                                    placeholder="Опыт работы"
                                />
                            </div>

                            <div className="form__field">
                                <label className='label' htmlFor="tattoo-salon">Тату салон: </label>
                                <input 
                                    className='input' 
                                    type="text" 
                                    id="tattooSalon"
                                    placeholder="Название салона"
                                />
                            </div>

                            <div className="form__field">
                                <label className='label' htmlFor="color of tattoo">Цвет татуировки: </label>
                                <select className="select" name="choise">
                                    <option value="black">Черный</option>
                                    <option value="colorful">Разноцветный</option>
                                </select>
                            </div>

                            <div className="form__field">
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

                            <div className="form__portfolio">
                                <h1 className="title form__portfolio--title">Портфолио</h1>
                                <div className="form__portfolio-buttons">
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

                <div className="form__buttons">
                    <ButtonForm name='Зарегистрироваться'/>
                    <button 
                        onClick={switchToLogIn} 
                        className='form__redirect'
                    >
                        Уже есть аккаунт?
                    </button>
                </div>
            </form>

            <button 
                type='button' 
                onClick={closeModal} 
                className='form__close'
            >
                <img src={close} alt="Close" />
            </button>
        </div>
    );
};




export const FormForTattooMasters = () => {
    return ( 

         <form  className="form__signIn">
        
                        <div className="form__content form__content-signIn">
        
                               <div className="form__field">
                                         <label className='label' htmlFor="name">Имя: </label>
                                 <input 
                                className='input' 
                                 type="text" 
                                 id="name"
                                  placeholder="value"
                                    />
        
                                    </div>
        
                                    <div className="form__field">
                                        
                                <label className='label' htmlFor="password">Пароль: </label>
                            <input 
                                className='input' 
                                 type="password" 
                                    id="passwordSignIn"
                                placeholder="password"
                  />
                                    </div>
        
                                        <div className="form__field">
                                        
                                <label className='label' htmlFor="email">Email: </label>
                            <input 
                                className='input' 
                                 type="email" 
                                    id="emailSignIn"
                                placeholder="email"
                  />
                                    </div>


                            <div className="form__field">
                                        
                                <label className='label' htmlFor="experience">Опыт: </label>
                            <input 
                                className='input' 
                                 type="text" 
                                    id="experience"
                                placeholder="value"
                  />
                                    </div>
        
                                        <div className="form__field">
                                        
                                <label className='label' htmlFor="tattoo-salon">Тату салон: </label>
                            <input 
                                className='input' 
                                 type="text" 
                                    id="tattooSalon"
                                placeholder="value"
                  />
                                    </div>
        
                                       <div className="form__field">
                                        
                                <label className='label' htmlFor="color of tattoo">Цвет татуировки: </label>
                                
                              <select className="select" name="choise">
        
                                    {/* <option value="" disabled selected>-- Not selected --</option> */}
                                    <option value="black">Черный</option>
                                    <option value="colorful">Разноцветный</option>
        
                                </select>
        
        
                                    </div>
        
                                     <div className="form__field">
                                        
                                <label className='label' htmlFor="styles of tattoo">Стили: </label>
        
                                <div className="form__checkbox">
        
                                    <input className='input-checkbox' type="checkbox" id='checbox1' />
                                    <label className='label-checkbox' htmlFor="checkbox">Олд-скул</label>
        
                                     <input className='input-checkbox' type="checkbox" id='checbox2' />
                                    <label className='label-checkbox' htmlFor="checkbox1">Олд-скул</label>
        
                                     <input className='input-checkbox' type="checkbox" id='checbox3' />
                                    <label className='label-checkbox' htmlFor="checkbox1">Олд-скул</label>
        
                                </div>
                                    </div>
        
                               <div className="form__portfolio">
        
                                <h1 className="title form__portfolio--title">
                                    Портфолио
                                </h1>
        
                            <div className="form__portfolio-buttons">
        
                                <button className="portfolio-upload-btn">
                                    <img src={addButton} alt="Upload photo" />
                                    <input type="file" className="portfolio-input" />
                                </button>
                           
                                <button className="portfolio-upload-btn">
                                    <img src={addButton} alt="Upload photo" />
                                    <input type="file" className="portfolio-input" />
                                </button>
                           
                                <button className="portfolio-upload-btn">
                                    <img src={addButton} alt="Upload photo" />
                                    <input type="file" className="portfolio-input" />
                                </button>
                           
                                <button className="portfolio-upload-btn">
                                    <img src={addButton} alt="Upload photo" />
                                    <input type="file" className="portfolio-input" />
                                </button>
                           
                                <button className="portfolio-upload-btn">
                                    <img src={addButton} alt="Upload photo" />
                                    <input type="file" className="portfolio-input" />
                                </button>
                           
                                <button className="portfolio-upload-btn">
                                    <img src={addButton} alt="Upload photo" />
                                    <input type="file" className="portfolio-input" />
                                </button>
                            </div>
                           
                           </div>
        
        
                        </div>
        
        
                    </form>
        
    );
}
 

export const FormForUsers = () => {
    return ( 
        <form  className="form__sign">

              <div className="form__content form__content-signIn">
        
                               <div className="form__field">
                                         <label className='label' htmlFor="name">Имя: </label>
                                 <input 
                                className='input' 
                                 type="text" 
                                 id="name"
                                  placeholder="value"
                                    />
        
                                    </div>
        
                                    <div className="form__field">
                                        
                                <label className='label' htmlFor="password">Пароль: </label>
                            <input 
                                className='input' 
                                 type="password" 
                                    id="passwordSignIn"
                                placeholder="password"
                  />
                                    </div>
        
                                        <div className="form__field">
                                        
                                <label className='label' htmlFor="email">Email: </label>
                            <input 
                                className='input' 
                                 type="email" 
                                    id="emailSignIn"
                                placeholder="email"
                  />
                                    </div>

        </div>

        </form>
     );
}
 

 
