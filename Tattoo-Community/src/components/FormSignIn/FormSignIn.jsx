import '../Modal/style.scss';
import close from '../../assets/icon/Header/close.svg';
import { useState } from 'react';
import FormForTattooMasters from '../FormForTattooMasters/FormForTattooMasters';
import FormForUsers from '../FormForUsers/FormForUsers';

const FormSignIn = ({ switchToLogIn, closeModal }) => {

    const[activeTab,setActiveTab] = useState('tattooMasters')

    const handleTab = (tab) => {

        setActiveTab(tab)

    } 
    

    return (
        <div className="modal__content__large">
            <h1 className="title form--title-signIn">Регистрация</h1>

            <div className="form__content">
                <div className="form__tabs">
                    <button
                         onClick={() => handleTab('tattooMasters')}
                        className= {`form__tab ${activeTab == 'tattooMasters' ? 'active' : ''}`}
                    >
                        Тату мастер
                    </button>

                    <button
                   
                      onClick={() => handleTab('users')}
                        className= {`form__tab ${activeTab == 'users' ? 'active' : ''}`}
                    >
                        Пользователь
                    </button>
                </div>


                <div className="forms">
                    {
                        activeTab === 'tattooMasters' ? (
                            <FormForTattooMasters/>
                        ) :
                            (
                                <FormForUsers/>
                            )
                    }
                </div>

                <div className="form__buttons">
                    <button className='button form__button'>
                        Зарегистрироваться
                    </button>
                    <button 
                        onClick={switchToLogIn} 
                        className='form__redirect'
                    >
                        Уже есть аккаунт?
                    </button>
                </div>
            </div>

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

export default FormSignIn;