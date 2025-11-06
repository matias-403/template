import Image from "next/image";
import Listproducts from "@/components/ListProducts";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      {/* Banner */}
      <div className={styles.bannerContainer}>
        <Image
          src="/QUERUBIN.jpg" // 👈 coloca aquí el nombre exacto del archivo en /public
          alt="Banner principal"
          width={400}
          height={300}
          className={styles.banner}
          priority
        />
      </div>

      {/* Lista de productos */}
      <Listproducts />
    </div>
  );
}