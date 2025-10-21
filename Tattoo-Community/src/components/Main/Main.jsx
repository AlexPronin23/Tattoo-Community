import Community from "../Community/Community";
import Forms from "../Forms/Forms";
import Services from "../Services/Services";
import TattooMasters from "../TattooMasters/TattooMasters";

const Main = () => {
    return ( 

        <main className="main">

            <Community/>
            <Services/>
            <TattooMasters/>
            <Forms/>

        </main>
     );
}
 
export default Main;