import React from "react";
import { Container, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

function Pagenotfound() {
    return (
        <Container className="text-center mt-5">

            <h1 style={{ fontSize: "80px" }}>
                404
            </h1>

            <h2>
                Page Not Found
            </h2>

            <p>
                The page you are looking for does not exist.
            </p>

            <Link to="/">
                <Button variant="dark">
                    Go Back Home
                </Button>
            </Link>

        </Container>
    );
}

export default Pagenotfound;
