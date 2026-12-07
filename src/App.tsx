import './App.css'
import Display from './components/Display/Display'
import Footer from './components/Footer/Footer'
import Form from './components/Form/Form'
import GradeDados from './components/GradeDados/GradeDados'
import Header from './components/Header/Header'

function App() {
  

  return (
    <>
      <Header />

      <main className='wrap'>
        <Display />
        <Form />
        <GradeDados />
      </main>

      <Footer />
    </>
  )
}

export default App
