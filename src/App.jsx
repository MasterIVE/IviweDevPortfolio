import Home from "./pages/home"
import  Navbar from "./components/header"
import Footer from "./components/footer" 
import '@mantine/core/styles.css'
import './App.css'

import { MantineProvider } from '@mantine/core'

function App() {


  return (
    <MantineProvider>
      <Navbar />
        <Home />
      <Footer />
    </MantineProvider>
  )
}

export default App
