// Login.js:
import React, { useState } from "react";
import { Form, Button, Container, Alert } from "react-bootstrap";
import {login} from '../services/api/login'
import "./Login.css";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errors, setErrors] = useState("");

    const validateForm = () => {
        const newErrors = {};
        if (!email) newErrors.email = "Correo obligatorio.";
        else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = "Correo invalido.";
        if (!password) newErrors.password = "Contraseña obligatoria";
        else if (password.length < 6)
            newErrors.password = "La contraseña deb contener por lo menos 6 caracteres.";
        return newErrors;
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        const formErrors = validateForm();
        if (Object.keys(formErrors).length > 0) {
            setErrors(formErrors);
        } else {
            setErrors({});
            console.log('Login attempted with:', { email, password });
            try {
                const userData = await login(email, password);
                console.log('Login successful:', userData);
                // Here you would typically store the user data and redirect
            } catch (error) {
                setErrors({ form: 'Login failed. Please try again.' });
            }
        }
    };

    return (
        <Container>
            <div className="login-wrapper">
                <div className="login-form-container">
                    <h2 className="login-title">Login</h2>
                    <Form onSubmit={handleSubmit} className="login-form">
                        <Form.Group className="mb-3" controlId="formBasicEmail">
                            <Form.Label>Correo electronico</Form.Label>
                            <Form.Control
                                type="email"
                                placeholder="Ingresa email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                isInvalid={!!errors.email}
                            />
                            <Form.Control.Feedback type="invalid">
                                {errors.email}
                            </Form.Control.Feedback>
                        </Form.Group>

                        <Form.Group className="mb-3" controlId="formBasicPassword">
                            <Form.Label>Contraseña</Form.Label>
                            <Form.Control
                                type="password"
                                placeholder="Contraseña"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                isInvalid={!!errors.password}
                            />
                            <Form.Control.Feedback type="invalid">
                                {errors.password}
                            </Form.Control.Feedback>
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
