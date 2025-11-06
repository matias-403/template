"use client";
import { products } from "@/data/products";
import Link from "next/link";
import { useParams } from "next/navigation";
import styles from "./ProductDetail.module.css";

export default function ProductDetail() {
    const { id } = useParams();
    const product = products.find((p) => p.id === Number(id));

    if (!product) {
        return <h1 className={styles.notFound}>Producto no encontrado</h1>;
    }

    return (
        <main className={styles.container}>
            <div className={styles.card}>
                <div className={styles.imageContainer}>
                    <img src={product.image} alt={product.name} className={styles.image} />
                </div>

                <div className={styles.info}>
                    <h1 className={styles.name}>{product.name}</h1>
                    <p className={styles.price}>${product.price}</p>
                    <p className={styles.description}>{product.description}</p>

                    <div className={styles.actions}>
                        <Link href="/" className={styles.backBtn}>← Volver a la lista</Link>
                        <button className={styles.buyBtn}>Agregar al carrito 🛒</button>
                    </div>
                </div>
            </div>
        </main>
    );
}