import './App.css'
import { Outlet } from 'react-router-dom'
import Title from './components/Title'
import Footer from './components/Footer'

function App() {
  return (
    <>      
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

export default App