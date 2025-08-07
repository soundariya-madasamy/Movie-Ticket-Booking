import { Routes, Route, Link } from 'react-router-dom';
import Login from "../../components/Authentication/Login.tsx";
import HomeScreen from "../../components/HomeScreen.tsx";
import Register from "../../components/Authentication/Register.tsx";
import "./Header.scss";

function Header() {
    return (
        <>
            <header className="header">
                <div className="logo">🎬 MovieBook</div>
                <nav className="nav">
                    <Link to="/">Home</Link>
                    <Link to="/login">Login</Link>
                    <Link to="/register">Register</Link>
                </nav>
            </header>

            <Routes>
                <Route path="/" element={<HomeScreen />} />
                    <Route path="/login" element= {<Login />} />
                <Route path="/register" element={<Register />} />
            </Routes>
        </>
    );
};

export default Header;
