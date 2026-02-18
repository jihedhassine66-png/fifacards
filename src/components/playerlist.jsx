import React from 'react';
import players from '../players.js';
import PlayerCard from './player.jsx';
const PlayerList = () => {
    return (
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
            {players.map((player, index) => (
                    <PlayerCard key={index} {...player} name={player.name} imageurl={player.imageurl}>
                        <p><span className="stat-label">Âge:</span>  {player.age}</p>        
                        <p><span className="stat-label">nationalite:</span>  {player.nationality}</p>
                        <p><span className="stat-label">Numero de maillot:</span>  {player.jerseynumber}</p>
                        <p><span className="stat-label">Club:</span>  {player.club}</p>
                    </PlayerCard>
            ))}
        </div>
    );
}
export default PlayerList;