import { Route, Routes } from 'react-router-dom'

import AuthControls from './components/AuthControls.jsx'
import SearchPage from '/src/pages/SearchPage.jsx'
import FavoritesPage from './pages/FavoritesPage.jsx'
import Navigation from './components/Navigation.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'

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
        <Navigation />
      </header>

      <Routes>
        <Route path='/' element={<SearchPage />} />
        <Route 
          path='/favorites' 
          element={
            <ProtectedRoute>
              <FavoritesPage />
            </ProtectedRoute>
          } 
        />
      </Routes>
      
    </main>
  )
}

export default App