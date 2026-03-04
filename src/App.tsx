import { BrowserRouter, Route, Routes } from 'react-router-dom';
import HomePage from './components/HomePage';
import Write from './components/Write';

function App() {

  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/write' element={<Write />} />
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
