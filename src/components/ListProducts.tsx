import { products } from "@/data/products"
import Link from "next/link"
import styles from "./Listproducts.module.css"

export default function Listproducts() {
    return (
        <main className={styles.container}>
            <h1 className={styles.title}>Lista de Productos</h1>
            <div className={styles.grid}>
                {products.map((p) => (
                    <Link href={`/${p.id}`} key={p.id} className={styles.card}>
                        <img src={p.image} alt={p.name} className={styles.image} />
                        <h2 className={styles.name}>{p.name}</h2>
                        <p className={styles.price}>${p.price}</p>
                        <p className={styles.description}>{p.description}</p>
                    </Link>
                ))}
            </div>
        </main>
    )
}