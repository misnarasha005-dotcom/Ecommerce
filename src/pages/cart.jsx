import React from "react";
import { Button, Card, Col, Container, Row } from "react-bootstrap";

function Cart({ cart,setCart }) {
    const increaseQuantity = (id) => {
        const updateCart = cart.map((item) => (
            item.id === id
                ? {
                    ...item,
                    quantity: item.quantity + 1
                }
                : item
        )
        )
        setCart(updateCart)

    }
    const decreaseQuantity = (id) => {
        const updateCart = cart.map((item) =>
            item.id === id
                ? {
                    ...item,
                    quantity:
                        item.quantity > 1
                            ? item.quantity - 1
                            : 1
                }
                : item


        )

        setCart(updateCart)
    }

    const removeItem = (id) => {
        const updateCart = cart.filter(
            (item) => item.id !== id
        )
        setCart(updateCart)
    }
    const totalAmount = cart.reduce(
        (total, item) => total + item.price * item.quantity,0
        
    );


    return (
        <>
            <Container className="mt-5">
                <h1 className="text-center mb-5">Cart</h1>

                {cart.map((item) => (
                    <Card
                        key={item.id}
                        className="mb-4 p-3 shadow border-0"
                    >
                        <Row className="align-items-center">

                            <Col md={3}>
                                <Card.Img
                                    src={item.image}
                                    style={{
                                        height: "150px",
                                        objectFit: "cover",
                                    }}
                                />
                            </Col>

                            <Col md={4}>
                                <h4>{item.name}</h4>
                                <h5>₹{item.price}</h5>
                            </Col>

                            <Col md={3}>
                                <Button variant="dark"
                                    onClick={() => {
                                        decreaseQuantity(item.id)
                                    }}
                                >
                                    -
                                </Button>

                                <span className="mx-3">
                                    {item.quantity}
                                </span>

                                <Button variant="dark"
                                    onClick={() => {
                                        increaseQuantity(item.id)
                                    }}
                                >
                                    +
                                </Button>
                            </Col>

                            <Col md={2}>
                                <h5>
                                    ₹{item.price * item.quantity}
                                </h5>

                                <Button variant="danger"
                                    onClick={() => {
                                        removeItem(item.id)
                                    }}
                                >
                                    Remove
                                </Button>
                            </Col>

                        </Row>
                    </Card>
                ))}
                <Card className="p-4 shadow border-0">
                    <h3>Total Amount :₹{totalAmount} </h3>
                </Card>
            </Container>
        </>

    );
}

export default Cart;