import styles from "./Header.module.css";

function Header() {
  return (
    <div className={styles["page-header"]}>
      <div className={styles["logo"]}>
        <a href="#">Lineas</a>
      </div>
      <div className={styles["nav-bar"]}>
        <a href="#">Accueil</a>
        <a href="#">Projets</a>
        <a href="#">A Propos</a>
        <a href="#">Contact</a>
        <div className={styles["hamburger-menu"]}></div>
      </div>
    </div>
  );
}

export default Header;
