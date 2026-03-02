import 'bootstrap/dist/css/bootstrap.min.css'; // CSS de Bootstrap

import { Navbar, Container, Nav, Card, Button,Col,Row } from 'react-bootstrap'; // Importe les composants utilisés
import NavDropdown from 'react-bootstrap/NavDropdown';
export default function App() {
    return (

        <>
        <div className="app">
         {/* Barre de navigation */}
            <Navbar expand="lg" className="bg-primary">
      <Container>
        <Navbar.Brand href="#home"  className="text-white">DieynabaTraore</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link active href="#home" className="text-white" >Accueil</Nav.Link>
            
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>

        {/* En-tête */}

        <Container className="my-5 text-center">
          <h1>Bienvenue dans mon application React</h1>
          <p>C'est ma page récaptulatif en React.</p>
        </Container>
        
        {/* Cartes */}
        <Container>
          <Row>
            <Col md={4}>
              <Card style={{ width: '18rem', margin: 'auto' }}>
                <Card.Img variant="top" src="react3.png" />
                <Card.Body>
                  <Card.Title>Carte 1</Card.Title>
                  <Card.Text>Une vision sur l'insertion du HTML .</Card.Text>
                  <Button variant="primary">Voir plus</Button>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4}>
              <Card style={{ width: '18rem', margin: 'auto' }}>
                <Card.Img variant="top" src="react2.png" />
                <Card.Body>
                  <Card.Title>Carte 2</Card.Title>
                  <Card.Text>Une vision sur les props.</Card.Text>
                  <Button variant="primary">Voir plus</Button>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4}>
              <Card style={{ width: '18rem', margin: 'auto' }}>
                <Card.Img variant="top" src="react3.png" />
                <Card.Body>
                  <Card.Title>Carte 3</Card.Title>
                  <Card.Text>Vision sur l'insertion d'image.</Card.Text>
                  <Button variant="primary">Voir plus</Button>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>

        </div>
        </>
    )
}
