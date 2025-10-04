import close from '../../assets/icon/Header/close.svg'
const FormLogIn = ({switchToSignIn ,closeModal}) => {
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

                        <button className='button form__button'>Войти</button>

                        <button onClick={ switchToSignIn} className='form__redirect'>Еще нет аккаунта?</button>

                    
                            </div>

                        <button type='button' onClick={closeModal} className='form__close'>
                            <img src={close} alt="Close" />
                        </button>

                        </form>

      </div>

        
        
        

                

     );
}
 
export default FormLogIn;