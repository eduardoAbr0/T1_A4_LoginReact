// Login.js:
import React, { useState } from "react";
import { Form, Button, Container, Alert } from 'react-bootstrap';
import "./Login.css";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState('');

    const handleSubmit = (event) => {
        event.preventDefault();
        setError('');
        if(!email || !password){
            setError('Ingresa correo y contraseña.');
            return;
        }
        console.log("Login attempted with:", { email, password });
        // Here you would typically send a request to your server
    };

    return (
        <Container>
            <div className="login-wrapper">
                <div className="login-form-container">
                    <h2 className="login-title">Login</h2>
                    {error && <Alert variant="danger">{error}</Alert>}
                    <Form onSubmit={handleSubmit} className="login-form">
                        <Form.Group className="mb-3" controlId="formBasicEmail">
                            <Form.Label>Correo electronico</Form.Label>
                            <Form.Control
                                type="email"
                                placeholder="Ingresa email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </Form.Group>

                        <Form.Group className="mb-3" controlId="formBasicPassword">
                            <Form.Label>Contraseña</Form.Label>
                            <Form.Control
                                type="password"
                                placeholder="Contraseña"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </Form.Group>

                        <Button variant="primary" type="submit" className="login-button">
                            Login
                        </Button>
                    </Form>
                </div>
            </div>
        </Container>
    );
}

export default Login;
