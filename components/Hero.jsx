import styles from "./Hero.module.css";

function Hero() {
  return (
    <div className={styles["heroseclayout"]}>
      <div className={styles["herosectext"]}>
        <h1>Studio Lineas</h1>
        <div className={styles["herosectextp"]}>
          <p>
            Conception et réalisation de sites web modernes, performants et
            fiables.
          </p>
        </div>
      </div>
    </div>
  );
}
export default Hero;
