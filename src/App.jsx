import { Route, Routes } from 'react-router-dom'

import AuthControls from './components/AuthControls.jsx'
import SearchPage from '/src/pages/SearchPage.jsx'

import './App.css'

function App() {
  return (
    <main className="app">
      <header className="app-header">
        <h1>Sports, Scores, Galore!</h1>
        <p>
          Search futbol fixtures and scores by competition and date.
        </p>

        <AuthControls />
      </header>

      <Routes>
        <Route path='/' element={<SearchPage />} />
      </Routes>
      
    </main>
  )
}

export default App