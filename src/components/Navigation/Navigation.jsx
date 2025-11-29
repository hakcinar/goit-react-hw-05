import React from 'react';
import { NavLink } from 'react-router';
import styles from './Navigation.module.css';
const Navigation = () => {
  return (
    <div className={styles.navContainer}>
      <nav className={styles.nav}>
        <NavLink
          to="/"
          className={({ isActive }) => (isActive ? styles.active : undefined)}
        >
          Home
        </NavLink>
        <NavLink
          to="/movies"
          className={({ isActive }) => (isActive ? styles.active : undefined)}
        >
          Movies
        </NavLink>
      </nav>
    </div>
  );
};

export default Navigation;
