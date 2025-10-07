import addButton from './../../assets/icon/Header/add button.svg'

const FormForTattooMasters = () => {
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
 
export default FormForTattooMasters;