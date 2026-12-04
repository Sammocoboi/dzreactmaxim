import { Route, Routes } from 'react-router'
import './App.css'
import { Header } from './ui/blocks/Header'
import { MainPage } from './ui/pages/MainPage'
import { AboutPage } from './ui/pages/AboutPage'





function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/about" element={<AboutPage />} />
      </Routes>

      <footer>
        
      </footer>
    </>
  )
}

export default App