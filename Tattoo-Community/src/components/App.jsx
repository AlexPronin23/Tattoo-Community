import Footer from "./Footer/Footer"
import Header from "./Header/Header"
import Main from "./Main/Main"
import { ScrollProvider } from './Context/Scroll'// ваш контекст

function App() {
  return (
    <ScrollProvider>
      <Header/>
      <Main/>   {/* Здесь находится Forms */}
      <Footer/>
    </ScrollProvider>
  )
}

export default App