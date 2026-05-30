import { Container, Row, Col } from "react-bootstrap";

function Footer() {
  return (

    <div className="bg-dark text-white mt-5 p-5">

      <Container>

        <Row>

          <Col md={6}>

            <h2>Ecommerce</h2>

            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Eligendi nulla quas asperiores ad iusto magnam aliquid.
              doloremque placeat cum, ipsa expedita eum error labore
              eveniet perspiciatis animi earum pariatur neque!
            </p>

          </Col>

          <Col md={6} className="text-center">

            <h5>Links</h5>

            <div className="d-flex justify-content-center gap-4 mt-3">

              <a href="#" className="text-white text-decoration-none">
                Home
              </a>

              <a href="#" className="text-white text-decoration-none">
                Login
              </a>

              <a href="#" className="text-white text-decoration-none">
                Register
              </a>

            </div>

          </Col>

        </Row>

        <hr />

        <p className="text-center">
          © 2026 Ecommerce | All Rights Reserved
        </p>

      </Container>

    </div>

  )
}

export default Footer