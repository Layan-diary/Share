import './App.css'
import './assets/bootstrap/css/bootstrap.min.css'
import './assets/fonts/fontawesome-all.min.css'
import './assets/fonts/font-awesome.min.css'
import './assets/fonts/ionicons.min.css'
import './assets/fonts/fontawesome5-overrides.min.css'

import HomePage from './components/HomePage'
import MusicPage from './components/MusicPage'
import TaskPage from './components/TaskPage';
import FichierPage from './components/FichierPage'
import HistoriquePage from './components/HistoriquePage'
import NotFoundPage from './components/NotFound';
import VideoPage from './components/VideoPage';
import PhotoPage from './components/PhotoPage'

import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';

function App() {

  return (
    <>
        <Router>
            <Routes>
                <Route path ="/" element={< HomePage />} />
                <Route path ="/music" element={< MusicPage />} />
                <Route path ="/videos" element={< VideoPage />} />
                <Route path ="/photos" element={< PhotoPage />} />
                <Route path ="/task" element={< TaskPage />} />
                <Route path="/files" element={< FichierPage />} />
                <Route path="/history" element={< HistoriquePage />} />
                <Route path ="*" element={< NotFoundPage />} />
            </Routes>
        </Router>
    </>
  )
}

export default App