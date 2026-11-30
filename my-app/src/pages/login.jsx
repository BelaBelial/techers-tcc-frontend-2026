import "./styles/login.css";
import { Link } from "react-router-dom";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export function Login(){

    const [username, setUsername] = useState('');
    const [senha, setsenha] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            // Ajuste a porta e rota conforme seu backend
            const response = await fetch('https://techers-tcc-2026-bbelial-1.onrender.com/users/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ username, senha }),
            });

            const data = await response.json();

            if (response.ok && data.success) {
                localStorage.setItem('usuarioLogado', JSON.stringify(data.user));
                alert(data.message);
                navigate('/'); //redirect pra home
            }
            else {
                alert(data.message || 'Invalid credentials.');
            }
        }
        catch (error) {
            console.error('Erro no login:', error);
            alert('Could not connect to the server.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="login-page">
            <div className="form-container">
                <h1>Log In To Your Account ༝༚༝༚</h1>
                <form action="" className="form" onSubmit={handleLogin}>
                    <div className="data-container">
                        <label htmlFor="username">Username</label>
                        <input 
                            type="text"
                            id="username"
                            value={username}
                            className="fillin"
                            name="username" 
                            placeholder="Type in your Username"
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />
                    </div>
                    <div className="data-container">
                        <label htmlFor="senha">Password</label>
                        <input 
                            type="password" 
                            className="fillin" 
                            name="senha"
                            id="passoword"
                            value={senha}
                            placeholder="Enter your password"
                            onChange={(e) => setsenha(e.target.value)}
                            required
                        />
                    </div>
                    <div className="adendos">
                        <span>Don't have an account?</span>
                        <Link to="/register">Sign Up</Link>
                    </div>
                    <button type="submit" className="sub-but" value="Log In" disabled={isLoading}>
                        ⁺‧₊˚ ཐི⋆ {isLoading ? 'Logging in...' : 'Log In'} ⋆ཋྀ ˚₊‧⁺
                    </button>
                </form>
            </div>
        </div>
    );
}