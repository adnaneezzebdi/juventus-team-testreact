import PlayerCarousel from "./PlayerCarousel";
import data from "../data/players.json";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

function Formazione() {
    const players = data.players;

    const portieri = players.filter((player) => player.role === "GK");

    const terziniSinistri = players.filter((player) => player.role === "LB");
    const centraliSinistri = players.filter((player) => player.role === "CB_L");
    const centraliDestri = players.filter((player) => player.role === "CB_R");
    const terziniDestri = players.filter((player) => player.role === "RB");

    const mediani = players.filter((player) => player.role === "CDM");
    const centrocampisti = players.filter((player) => player.role === "CM");
    const trequartisti = players.filter((player) => player.role === "CAM");

    const aliSinistre = players.filter((player) => player.role === "LW");
    const punte = players.filter((player) => player.role === "ST");
    const aliDestre = players.filter((player) => player.role === "RW");

    return (
        <>
            <Container>
                <h1 className="my-5">Formazione Juventus</h1>

                <h3 className="my-4">Portieri</h3>
                <Row className="justify-content-center">
                    <Col md={4}>
                        <PlayerCarousel players={portieri} />
                    </Col>
                </Row>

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
            </Container>
        </>
    );
}

export default Formazione;