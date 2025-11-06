"use client";
import Link from "next/link";
import styles from "./NavBar.module.css";

export default function Navbar() {
    return (
        <nav className={styles.navbar}>
            <div className={styles.logo}>
                <img src="brocante_log.png" alt="" />
            </div>
            <ul className={styles.navLinks}>
                <li><Link href="/">Inicio</Link></li>
                <li><Link href="/products">Productos</Link></li>
                <li><Link href="/about">Nosotros</Link></li>
                <li><Link href="/contact">Contacto</Link></li>
            </ul>
        </nav>
    );
}