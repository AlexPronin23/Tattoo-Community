
import './style.scss'

import addButton from './../../assets/icon/Header/add button.svg'


import { useState } from 'react';
import { ButtonForm } from '../Buttons/Buttons';
import { useScroll } from '../Context/Scroll';
import { use } from 'react';


const Forms = () => {

    const[switchToForm,setSwitchToForm] = useState('logIn')

    const[status, setStatus] = useState(false)

    const [user,setUser] = useState({
       first_name: '', 
       last_name: '',
      email: "",
      password: "",
      phone: ""
    })

    const [master,setMaster] = useState({
        salon: '',
        experience: '',
        isColored: false
    })


    
    // Обновление полей
    const updateField = (setter, field, value) => {
        setter(prev => ({ ...prev, [field]: value }));
    };


    // Работа с формой 
    const [styles, setStyles] = useState([]);
    const [newStyle, setNewStyle] = useState('')

    const handleAddNewStyle = () => {
        if(newStyle.trim() && !styles.includes(newStyle.trim())){
            setStyles([...styles , newStyle.trim()])
            setNewStyle('');
        }
    }

     const handleRemoveStyle = (styleToRemove) => {
        setStyles(styles.filter(style => style !== styleToRemove));
    };

    const handleForms = (val) => {
       setSwitchToForm(val)

    }


    const{formsRef} = useScroll()

    // Функция регистрации

    const handleRegister = async (e) => {
        e.preventDefault()

        try {

            // Создаем пользователя

            const userRes = await fetch('http://localhost:3000/users', {
                method:'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body:JSON.stringify({
                    ...user,
                    status:status ? "true" : "false"
                })
            })

            const newUser = userRes.json()

            if(status) {
                const masterRes = await fetch('http://localhost:3000/masters', {
                    method:'POST',
                    headers: {'Content-type': 'application/json'},
                    body:JSON.stringify({
                        user_id: newUser.user_id,
                        ...master,
                        isColored: master.isColored ? "true" : "false",
                        image:'/images/pic1.png'
                    })
                })

                  const newMaster = await masterRes.json()
            

          

            for(let style of styles) {
                await fetch('http://localhost:3000/styles', {
                    method: 'POST',
                    headers: {'Content-Type': 'application/json'},
                    body:JSON.stringify({
                        user_id: newMaster.user_id,
                        name:style
                    })
                })
            }

        }

            alert('Регистрация успешна')

            setUser({ first_name: '', last_name: '', email: '', password: '', phone: '' });
            setMaster({ salon: '', experience: '', isColored: false });


             setStyles([]);
            setStatus(false);


            
        } catch (error) {

            alert('Ошибка регистрации')
            
        }
    }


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
                         type="password" 
                            id="passwordlogIn"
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
                            // Регистрация
                            <>

                      <h1 className="title forms__title-form">Регистрация</h1>
                    
                                <form className="forms__sign" onSubmit={handleRegister}>
                                    <div className="forms__content forms__content-signIn">

                                         
                                          <div className="forms__field">
                                            <label className='label' htmlFor="name">Имя: </label>
                                            <input 
                                                className='input' 
                                                type="text" 
                                                id="name"
                                                placeholder="Введите имя"
                                                value={user.first_name}
                                                onChange={(e) => updateField(setUser, 'first_name', e.target.value)}
                                            />
                                        </div>

                                            {!status ? '' :   <div className="forms__field">
                                            <label className='label' htmlFor="name">Фамилия: </label>
                                            <input 
                                                className='input' 
                                                type="text" 
                                                id="last_name"
                                                placeholder="Введите фамилию"
                                                value={user.last_name}
                                                onChange={(e) => updateField(setUser, 'last_name', e.target.value)}
                                            />
                                        </div>}
                                          
                                        
                                      
                    
                                        <div className="forms__field">
                                            <label className='label' htmlFor="email">Email: </label>
                                            <input 
                                                className='input' 
                                                type="email" 
                                                id="emailSignIn"
                                                placeholder="email"
                                                value={user.email}
                                                onChange={(e) => updateField(setUser, 'email', e.target.value)}
                                            />
                                        </div>
                    
                                        <div className="forms__field">
                                            <label className='label' >Пароль: </label>
                                            <input 
                                                className='input' 
                                                type="password" 
                                                id="passwordSignIn"
                                                placeholder="password"
                                                value={user.password}
                                                onChange={(e) => updateField(setUser,'password', e.target.value)}
                                            />
                                        </div>
                    
                                        <div className="forms__field">
                                            <label className='label' htmlFor="phone">Телефон: </label>
                                            <input 
                                                className='input' 
                                                type="tel" 
                                                id="phoneSignIn"
                                                placeholder="phone"
                                                value={user.phone}
                                                onChange={(e) => updateField(setUser,'phone', e.target.value)}
                                            />
                                        </div>
                    
                                        <div className="forms__field">
                                            <label className='label' htmlFor="switch"> Тату мастер? </label>
                                            <input 
                                                onChange={() => setStatus(!status)}
                                                className='input-checkbox' 
                                                type="checkbox" 
                                                id="switchToType"
                                                checked={status}
                                            />
                                        </div>
                    
                                        {/* Дополнительные поля для тату-мастеров */}
                                        {status && (
                                            <>

                                                
                                                <div className="forms__field">
                                                    <label className='label' htmlFor="experience">Опыт: </label>
                                                    <input 
                                                        className='input' 
                                                        type="text" 
                                                        id="experience"
                                                        placeholder="Опыт работы"
                                                        value={master.experience}
                                                         onChange={(e) => updateField(setMaster, 'experience', e.target.value)}
                                                    />
                                                </div>
                    
                                                <div className="forms__field">
                                                    <label className='label' htmlFor="tattoo-salon">Тату салон: </label>
                                                    <input 
                                                        className='input' 
                                                        type="text" 
                                                        id="tattooSalon"
                                                        placeholder="Название салона"
                                                        value={master.salon}
                                                         onChange={(e) => updateField(setMaster, 'salon', e.target.value)}
                                                    />
                                                </div>
                    
                                                <div className="forms__field">
                                                    <label className='label' htmlFor="color of tattoo">Цветные татуировки: </label>
                                                     <input 
                                                     className='input-checkbox'
                                                      type="checkbox" 
                                                      id='checkbox1'
                                                      checked = {master.isColored}
                                                       onChange={(e) => updateField(setMaster, 'isColored', e.target.checked)}
                                                      />
                                                </div>

                                            <div className="forms__field">
                                                 <div className="forms__styles-container">
                                                     <div className="forms__styles-input-row">
                                                         <label className='label' htmlFor="styles of tattoo">Стили: </label>
                                                         <input 

                                                             className='input forms__styles-input' 
                                                             type="text" 
                                                             placeholder="Введите название стиля"
                                                            value={newStyle}
                                                            onChange={(e) => setNewStyle(e.target.value)}
                                                         />
                                                         <button 

                                                         type="button" 
                                                         className="button forms__add-button " 
                                                         onClick={ handleAddNewStyle}
                                                         disabled={!newStyle.trim()}>
                                                            
                                                            Добавить

                                                         </button>
                                                     </div>
                                                     
                                                     <div className="forms__styles-list">

                                                        {styles.map((style,index) => 

                                                        <div key={index} className="forms__styles-item">

                                                        <span className="forms__styles-item-text">
                                                            {style}
                                                        </span>

                                                         <button 
                                                         type="button" 
                                                         className="forms__styles-remove-btn"
                                                         onClick={() => handleRemoveStyle(style)}
                                                         >
                                                            ×
                                                            
                                                    </button>

                                                        </div>
                                                        
                                                        )}

                                                         {styles.length === 0 && (
                                           <div className="forms__styles-empty">Стили не добавлены</div>
                    )}
                                                
                                                         
                                                     </div>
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
                                        <ButtonForm type='submit' name='Зарегистрироваться'/>
                                    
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