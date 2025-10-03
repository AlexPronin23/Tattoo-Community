import './style.scss'
import close from '../../assets/icon/Header/close.svg'
import { useState } from 'react';
const Modal = ({closeModal}) => {
  
    return (
        
            <div className="modal__content">

                 <h1 className="title form__title">Войти</h1>


                <form className='form__logIn'>

                        <div className="form__content">

                            <div className="form__field">
                                 <label className='label' htmlFor="email">Email: </label>
                         <input 
                        className='input' 
                         type="email" 
                         id="email"
                          placeholder="email"
                            />

                            </div>

                            <div className="form__field">
                                
                        <label className='label' htmlFor="password">Пароль: </label>
                    <input 
                        className='input' 
                         type="password" 
                            id="password"
                        placeholder="password"
          />
                            </div>

                        </div>

                          <div className="form__buttons">

                        <button className='button form__button'>Войти</button>

                        <button className='form__signIn'>Еще нет аккаунта?</button>

                    
                            </div>

                        <button type='button' onClick={closeModal} className='form__close'>
                            <img src={close} alt="Close" />
                        </button>

                        </form>
                    </div>
      );
}
 
export default Modal;