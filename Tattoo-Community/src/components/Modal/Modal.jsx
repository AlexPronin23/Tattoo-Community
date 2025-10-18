import './style.scss'
import { useState } from 'react';
import { FormLogIn,FormSignIn } from '../Form/Form';

const Modal = ({closeModal}) => {
    const [currentForm, setCurrentForm] = useState('login'); 
  
    return (
        <>
            {currentForm === 'login' ? (
                <FormLogIn 
                    closeModal={closeModal}
                    switchToSignIn={() => setCurrentForm('signin')}
                />
            ) : (
                <FormSignIn 
                    closeModal={closeModal}
                    switchToLogIn={() => setCurrentForm('login')}
                />
            )}
        </>
    );
}
export default Modal
  
