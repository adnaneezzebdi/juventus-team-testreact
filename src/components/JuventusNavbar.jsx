import { Navbar, NavDropdown, Nav, Container } from 'react-bootstrap'


function JuventusNavbar() {
    return (
        <Navbar expand="lg" className="juventus-nav" variant="dark">
            <Container fluid>
                <Navbar.Brand href="#home">Juventus</Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto">
                        <Nav.Link href="#home">Formazione</Nav.Link>
                        <Nav.Link href="#link">Titoli</Nav.Link>
                        <NavDropdown title="Giocatori" id="basic-nav-dropdown">
                            <NavDropdown.Item href="#action/3.1">Portieri</NavDropdown.Item>
                            <NavDropdown.Item href="#action/3.2">
                                Difensori
                            </NavDropdown.Item>
                            <NavDropdown.Item href="#action/3.3">Attaccanti</NavDropdown.Item>
                            <NavDropdown.Divider />
                            <NavDropdown.Item href="#action/3.4">
                                Leggende
                            </NavDropdown.Item>
                        </NavDropdown>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}

export default JuventusNavbar;
