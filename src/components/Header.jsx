import { Container, Nav, Navbar } from "react-bootstrap"
import { Link } from "react-router-dom"

function Header(){


    return(

        <Navbar bg='dark' variant='dark' expand='lg' className='py-3'> 

            <Container>

                <Navbar.Brand>
                    Ecommerce
                </Navbar.Brand>

                <Navbar.Toggle aria-controls="basic-navbar"/>
                <Navbar.Collapse id="basic-navbar">
                    <Nav>
                        <Nav.Link as={Link} to='/'>Home</Nav.Link>
                        <Nav.Link as={Link} to='/about'>About</Nav.Link>
                        <Nav.Link as={Link} to='/contact'>Contact</Nav.Link>
                        <Nav.Link as={Link} to='/login'>Login</Nav.Link>
                        <Nav.Link as={Link} to='/register'>Register</Nav.Link>
                        <Nav.Link as={Link} to='/product'>Products</Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    )

}

export default Header