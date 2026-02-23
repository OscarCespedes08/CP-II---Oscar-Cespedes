import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Navbar({ brand }) {

    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 768);
            if (window.innerWidth >= 768) {
                setMenuOpen(false);
            }
        };

        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (
        <nav style={styles.nav}>
            <h2>{brand}</h2>

            {isMobile && (
                <div 
                    style={styles.hamburger}
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    ☰
                </div>
            )}

            {(!isMobile || menuOpen) && (
                <ul style={styles.ul}>
                    <li><Link style={styles.link} to="/">Inicio</Link></li>
                    <li><Link style={styles.link} to="/products">Productos</Link></li>
                    <li><Link style={styles.link} to="/contact">Contacto</Link></li>
                </ul>
            )}
        </nav>
    );
}

const styles = {
    nav: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "1rem 2rem",
        backgroundColor: "#111",
        color: "#fff",
        position: "relative",
    },
    ul: {
        display: "flex",
        gap: "1.5rem",
        listStyle: "none",
        margin: 0,
        padding: 0,
    },
    link: {
        textDecoration: "none",
        color: "#fff",
        fontWeight: "500",
    },
    hamburger: {
        fontSize: "2rem",
        cursor: "pointer",
    }
};