import styles from "./Services.module.css";

function Services() {
  return (
    <div className={styles["servicesseclayout"]}>
      <div className={styles["servicessecly"]}>
        <div className={styles["servicessectop"]}>
          <h1>Services</h1>
          <div className={styles["separator"]}></div>
        </div>

        <div className={styles["servicesseccards"]}>
          <div className={styles["servicesseccard"]}>
            <h2>Développement Web</h2>
            <p>
              Je crée des interfaces modernes et responsives avec HTML, CSS,
              JavaScript et React. Code propre, fluide et performant.
            </p>
          </div>
          <div className={styles["servicesseccard"]}>
            <h2>Intégration de Références</h2>
            <p>
              Fournissez vos exemples ou inspirations, je réalise un site fidèle
              et soigné. Pas besoin de maquette complète.
            </p>
          </div>
          <div className={styles["servicesseccard"]}>
            <h2>Maintenance & Mises à Jour</h2>
            <p>
              Je corrige, améliore ou mets à jour votre site pour le garder
              moderne et fonctionnel.
              <div className={styles["warningstar"]}>
                * Selon le type de prestation.
              </div>
            </p>
          </div>
          <div className={styles["servicesseccard"]}>
            <h2>Prestation Rapide</h2>
            <p>
              Besoin d’un site vitrine ou d’une landing page rapidement ? Je
              livre vite, sans sacrifier la qualité.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Services;
