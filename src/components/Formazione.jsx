import PlayerCarousel from "./PlayerCarousel";
import data from "../data/players.json";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";


function Formazione({ search, nationality }) {
    const players = data.players;
    const normalizedSearch = search.trim().toLowerCase();
    const filteredPlayers = players.filter((player) => {
        const matchesSearch = player.name.toLowerCase().includes(normalizedSearch);
        const matchesNationality =
            nationality === "Tutte" || player.nationality === nationality;

        return matchesSearch && matchesNationality;
    });
    const hasResults = filteredPlayers.length > 0;

    const portieri = filteredPlayers.filter((player) => player.role === "GK");

    const terziniSinistri = filteredPlayers.filter((player) => player.role === "LB");
    const centraliSinistri = filteredPlayers.filter((player) => player.role === "CB_L");
    const centraliDestri = filteredPlayers.filter((player) => player.role === "CB_R");
    const terziniDestri = filteredPlayers.filter((player) => player.role === "RB");

    const mediani = filteredPlayers.filter((player) => player.role === "CDM");
    const centrocampisti = filteredPlayers.filter((player) => player.role === "CM");
    const trequartisti = filteredPlayers.filter((player) => player.role === "CAM");

    const aliSinistre = filteredPlayers.filter((player) => player.role === "LW");
    const punte = filteredPlayers.filter((player) => player.role === "ST");
    const aliDestre = filteredPlayers.filter((player) => player.role === "RW");

    const hasPlayers = (list) => list.length > 0;
    const hasAnyPlayers = (...lists) => lists.some((list) => list.length > 0);

    return (
        <>
            <Container>
                <h1 className="my-5">Formazione Juventus</h1>
                {!hasResults && (
                    <p className="my-4">Nessun giocatore trovato.</p>
                )}

                {hasPlayers(portieri) && (
                    <>
                        <h3 className="my-4">Portieri</h3>
                        <Row className="justify-content-center">
                            <Col md={4}>
                                <PlayerCarousel players={portieri} />
                            </Col>
                        </Row>
                    </>
                )}

                {hasAnyPlayers(terziniSinistri, centraliSinistri, centraliDestri, terziniDestri) && (
                    <>
                        <h3 className="my-4">Difensori</h3>
                        <Row>
                            <Col md={3}>
                                <PlayerCarousel players={terziniSinistri} />
                            </Col>
                            <Col md={3}>
                                <PlayerCarousel players={centraliSinistri} />
                            </Col>
                            <Col md={3}>
                                <PlayerCarousel players={centraliDestri} />
                            </Col>
                            <Col md={3}>
                                <PlayerCarousel players={terziniDestri} />
                            </Col>
                        </Row>
                    </>
                )}

                {hasAnyPlayers(mediani, centrocampisti, trequartisti) && (
                    <>
                        <h3 className="my-4">Centrocampisti</h3>
                        <Row>
                            <Col md={4}>
                                <PlayerCarousel players={mediani} />
                            </Col>
                            <Col md={4}>
                                <PlayerCarousel players={centrocampisti} />
                            </Col>
                            <Col md={4}>
                                <PlayerCarousel players={trequartisti} />
                            </Col>
                        </Row>
                    </>
                )}

                {hasAnyPlayers(aliSinistre, punte, aliDestre) && (
                    <>
                        <h3 className="my-4">Attaccanti</h3>
                        <Row>
                            <Col md={4}>
                                <PlayerCarousel players={aliSinistre} />
                            </Col>
                            <Col md={4}>
                                <PlayerCarousel players={punte} />
                            </Col>
                            <Col md={4}>
                                <PlayerCarousel players={aliDestre} />
                            </Col>
                        </Row>
                    </>
                )}
            </Container>
        </>
    );
}

export default Formazione;
