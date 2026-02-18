import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import PlayerCard from './components/player.jsx'
import Players from './players.js'
import PlayerList from './components/playerlist.jsx'
import './index.css'
function App() {
  return (
    <div className='page-container' style={{ display: 'flex', flexWrap: 'wrap', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
      <div className='page-title'>
      <h1 style={{ textAlign: 'center', margin: '20px' }}>Cartes Joueurs FIFA</h1>
      </div>
      <div>
        <PlayerList />      
      </div>
    </div>
    );
}

export default App;
