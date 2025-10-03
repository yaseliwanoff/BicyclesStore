import Link from 'next/link';

import styles from "./header.module.css";

const Header = () => {
  return (
    <header className={styles.header}>
      <div className="container">
        <div className={styles.header__wrapper}>
          <Link href={"/"} className={styles.header__logo}>
            CruiseCycle
          </Link>
          <nav>
            <ul className={styles["header__menu-ul"]}>
              <li>
                <Link href={"#"}>Home</Link>
              </li>
              <li>
                <Link href={"#"}>About Us</Link>
              </li>
              <li>
                <Link href={"#"}>Bicycles</Link>
              </li>
              <li>
                <Link href={"#"}>Delivery</Link>
              </li>
              <li>
                <Link href={"#"}>Contacts</Link>
              </li>
              <li>
                <Link href={"#"}>FAQ</Link>
              </li>
            </ul>
          </nav>
          <div>
            <button></button>
            <input type="text" placeholder={"Enter the title"}/>
          </div>
          <div></div>
        </div>
      </div>
    </header>
  )
}

export default Header;
