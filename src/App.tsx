import { AudioProvider } from './context/AudioContext'
import { TurntablePlayer } from './components/TurntablePlayer/TurntablePlayer'
import { ErrorNotification } from './components/TurntablePlayer/ErrorNotification'
import { LoadingIndicator } from './components/TurntablePlayer/LoadingIndicator'
import './App.scss'

function App() {
  return (
    <AudioProvider>
      <div className="app">
        <header className="app-header">
          <h1>Vinyl Turntable Player</h1>
        </header>
        <main className="app-main">
          <TurntablePlayer />
        </main>
        <ErrorNotification />
        <LoadingIndicator />
      </div>
    </AudioProvider>
  )
}

export default App
