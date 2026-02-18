import React from 'react';
import Card from 'react-bootstrap/Card';
import '../index.css'

const PlayerCard = ({ name, imageurl, children }) => {
  return (
    <Card className="player-card" style={{ width: '200px', gap: '10px', margin: '10px', boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)' ,borderRadius: '10px' }}>

        <div>
            <Card.Img variant="top" src={imageurl} style={{height:'248px',objectFit:'cover'}}  />        
        </div>
        <Card.Body>
            <Card.Title className="player-name">{name}</Card.Title>
            <Card.Text className="player-stats">
                {children}
            </Card.Text>
        </Card.Body>
        </Card>
    );
}
PlayerCard.defaultProps = {
  name: 'Unknown Player',
  imageurl: 'https://via.placeholder.com/150'
};

export default PlayerCard;