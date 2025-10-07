const FormForUsers = () => {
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
 
export default FormForUsers;