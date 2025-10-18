import {DesktopNav} from '../Nav/Nav';
import './style.scss'
const Footer = () => {
    return ( 

        <footer className="footer">

            <div className="container">


                <div className="footer__content">

                   <nav className="footer__nav">

                    <DesktopNav/>

                   </nav>

                   <a href="#" className="footer__phone">+ 7 952 111 00 55</a>


                </div>

            </div>

        </footer>
     );
}
 
export default Footer;