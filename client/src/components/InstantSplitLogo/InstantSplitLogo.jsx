import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import NAV_LINKS from "../../constants/clientRouteLinks.js";
import styles from "./InstantSplitLogo.module.css";

const { INSTANT_SPLIT } = NAV_LINKS.STATIC;
const LOGO_PATH = "/logo_coloured.svg";

const InstantSplitLogo = ({ isLink = true }) => {
  const logoImage = (
    <img
      src={LOGO_PATH}
      alt='Instant Split Logo'
      className={styles.logoImage}
    />
  );

  return (
    <>
      <Helmet>
        <link rel='preload' href={LOGO_PATH} as='image' />
      </Helmet>

      {isLink ? (
        <Link to={INSTANT_SPLIT} className={styles.logoLink}>
          {logoImage}
        </Link>
      ) : (
        logoImage
      )}
    </>
  );
};

export default InstantSplitLogo;
