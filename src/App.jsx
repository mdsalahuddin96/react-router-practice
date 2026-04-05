
import { Outlet } from 'react-router'
import './App.css'
import Footer from './component/footer/Footer'
import Nabvar from './component/navbar/Navbar'

function App() {
  return(
    <>
      <header>
        <Nabvar></Nabvar>
      </header>
      <main>
        <Outlet></Outlet>
      </main>
      <footer>
        <Footer></Footer>
      </footer>
    </>
  )  
}

export default App
