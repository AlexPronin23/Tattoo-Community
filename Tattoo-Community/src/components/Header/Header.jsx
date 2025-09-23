import './style.scss'
import avatar from '../../assets/icon/Header/Avatar.svg'
import Nav from '../Nav/Nav';
const Header = () => {
    return ( 

        <header className="header">

            <div className="container">

                <div className="header__inner">

                    <nav className="header__nav">

                    <Nav/>

                    </nav>

                <div className="header__avatar">
                    <button>
                        <img src={avatar} alt="" />
                    </button>
                </div>

                </div>

            </div>

        </header>
     );
}
 
export default Header;