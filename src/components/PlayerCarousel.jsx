import { useState } from 'react';
import Carousel from 'react-bootstrap/Carousel';

function PlayerCarousel({ players }) {
    const [index, setIndex] = useState(0);

    if (!players || players.length === 0) {
        return <p>Nessun giocatore disponibile</p>;
    }

    const handleSelect = (selectedIndex) => {
        setIndex(selectedIndex);
    };

    return (
        <Carousel
            className="player-carousel"
            activeIndex={index}
            onSelect={handleSelect}
            interval={null}
        >
            {players.map((player) => (
                <Carousel.Item key={player.id}>
                    <img
                        src={player.photo}
                        alt={player.name}
                        className="d-block mx-auto player-image"
                    />

                    <Carousel.Caption className="player-caption">
                        <h3>{player.name}</h3>
                        <p>
                            {player.roleLabel} - #{player.number}
                        </p>
                    </Carousel.Caption>
                </Carousel.Item>
            ))}
        </Carousel>
    );
}

export default PlayerCarousel;
