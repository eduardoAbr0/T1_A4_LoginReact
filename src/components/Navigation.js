import React from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navigation() {
    const { user, logout } = useAuth();

    return (
        <Navbar bg="light">
            <Container>
                <Navbar.Brand as={Link} to="/">
                    React Login
                </Navbar.Brand>

                <Nav className="ms-auto">

                    <Nav.Link as={Link} to="/">
                        Home
                    </Nav.Link>

                    {user ? (
                        <>
                            <Nav.Link as={Link} to="/profile">
                                Perfil
                            </Nav.Link>

                            <Nav.Link onClick={logout}>
                                Salir
                            </Nav.Link>
                        </>
                    ) : (
                        <Nav.Link as={Link} to="/login">
                            Login
                        </Nav.Link>
                    )}

                </Nav>
            </Container>
        </Navbar>
    );
}

export default Navigation;