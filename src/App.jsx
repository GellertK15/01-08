import { BrowserRouter } from 'react-router-dom'
import Header from './layout/Header'
import Footer from './layout/Footer'
import Main from './layout/Navbar'
import './App.css'

function App() {
  

  return (
    <BrowserRouter>
      <Header />
      <Navbar />
      <Main />
      <Footer />
    </BrowserRouter>
  )
}

export default App
