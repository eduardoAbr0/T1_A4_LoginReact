import React, { useState } from "react";
import { Form, Button, Alert } from "react-bootstrap";
import { loginRequest } from "../services/api";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errors, setErrors] = useState({});
    const { login } = useAuth();
    const navigate = useNavigate();

    const validateForm = () => {
        const newErrors = {};

        if (!email) newErrors.email = "Correo obligatorio";
        else if (!/\S+@\S+\.\S+/.test(email))
            newErrors.email = "Correo invalido";

        if (!password) newErrors.password = "Contraseña obligatioria";
        else if (password.length < 6)
            newErrors.password = "Minimo 6 caracteres";

        return newErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formErrors = validateForm();

        if (Object.keys(formErrors).length > 0) {
            setErrors(formErrors);
            return;
        }

        try {
            const userData = await loginRequest(email, password);
            login(userData);

            navigate("/profile");
        } catch {
            setErrors({ form: "Login failed" });
        }
    };

    return (
        <div className="login-wrapper">
            <div className="login-form-container">
                <h2 className="login-title">Login</h2>

                {errors.form && (
                    <Alert variant="danger">{errors.form}</Alert>
                )}

                <Form onSubmit={handleSubmit}>
                    <Form.Group className="login-form">
                        <Form.Label>Email</Form.Label>
                        <Form.Control
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        {errors.email && (
                            <small className="text-danger">
                                {errors.email}
                            </small>
                        )}
                    </Form.Group>

                    <Form.Group className="login-form">
                        <Form.Label>Password</Form.Label>
                        <Form.Control
                            type="password"
                            value={password}
                            onChange={(e) =>
                                setPassword(e.target.value)
                            }
                        />
                        {errors.password && (
                            <small className="text-danger">
                                {errors.password}
                            </small>
                        )}
                    </Form.Group>

                    <Button
                        variant="primary"
                        type="submit"
                        className="login-button"
                    >
                        Login
                    </Button>
                </Form>
            </div>
        </div>
    );
}

export default Login;