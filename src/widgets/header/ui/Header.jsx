import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { FiArrowRight, FiChevronDown, FiMail, FiMenu, FiPhone, FiX } from 'react-icons/fi';
import { tabs, destinations } from '../../../entities/destination/index.js';
import { navLinks } from '../../../shared/config/index.js';
import logo from "/public/logo.png";

import styles from './Header.module.scss';

function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const hoverTimerRef = useRef(null);
  const location = useLocation();

  const closeDropdown = () => setIsDropdownOpen(false);
  const closeMobileMenu = () => setIsOpen(false);

  const handleMouseEnter = () => {
    if (hoverTimerRef.current) window.clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = window.setTimeout(() => {
      setIsDropdownOpen(true);
    }, 180);
  };

  const handleMouseLeave = () => {
    if (hoverTimerRef.current) window.clearTimeout(hoverTimerRef.current);
    setIsDropdownOpen(false);
  };

  useEffect(() => {
    setIsOpen(false);
    setIsDropdownOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setIsDropdownOpen(false);
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
      if (hoverTimerRef.current) window.clearTimeout(hoverTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.classList.add('no-scroll');
    } else {
      document.body.classList.remove('no-scroll');
    }
    return () => {
      document.body.classList.remove('no-scroll');
    };
  }, [isOpen]);

  const linkClassName = ({ isActive }) =>
    isActive ? `${styles.navLink} ${styles.navLinkActive}` : styles.navLink;

  return (
    <header className={styles.header}>
      <div className={styles.bar}>
        <div className={styles.inner}>
          <Link to="/" className={styles.logo} aria-label="VisaTime — на главную">
              <img className={styles.logoIcon} src={logo} alt="logo" />
          </Link>

          <nav className={styles.nav} aria-label="Основная навигация">
            <div
              className={styles.dropdownWrap}
              ref={dropdownRef}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <button
                type="button"
                className={styles.dropdownTrigger}
                aria-haspopup="true"
                aria-expanded={isDropdownOpen}
                onClick={() => setIsDropdownOpen((prev) => !prev)}
              >
                Виза в Европу
                <FiChevronDown
                  className={isDropdownOpen ? styles.chevronOpen : styles.chevron}
                  aria-hidden="true"
                />
              </button>

              {isDropdownOpen && (
                <div className={styles.dropdown} role="menu" aria-label="Направления виз">
                  <div className={styles.dropdownGrid}>
                    {tabs.map((tab) => (
                      <div className={styles.dropdownGroup} key={tab.key}>
                        <h3 className={styles.dropdownTitle}>{tab.label}</h3>
                        <ul className={styles.dropdownList}>
                          {destinations[tab.key].map((item) => (
                            <li key={item.slug}>
                              <Link
                                to={`/directions/${item.slug}`}
                                className={styles.dropdownItem}
                                onClick={closeDropdown}
                              >
                                <span>{item.country}</span>
                                <span className={styles.dropdownPrice}>{item.price}</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  <Link
                    to="/directions"
                    className={styles.dropdownAll}
                    onClick={closeDropdown}
                  >
                    Все направления
                    <FiArrowRight aria-hidden="true" />
                  </Link>
                </div>
              )}
            </div>

            {navLinks.map((link) => (
              <NavLink key={link.path} to={link.path} className={linkClassName}>
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className={styles.actions}>
            <a className={styles.phone} href="tel:+375291234567">
              <FiPhone aria-hidden="true" />
              +375 (29) 123-45-67
            </a>
            <Link to="/contact" className={styles.cta}>
              Оставить заявку
            </Link>
            <button
              type="button"
              className={styles.burger}
              aria-label={isOpen ? 'Закрыть меню' : 'Открыть меню'}
              aria-expanded={isOpen}
              onClick={() => setIsOpen((prev) => !prev)}
            >
              {isOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className={styles.mobileMenu} aria-label="Мобильное меню">
          <nav className={styles.mobileNav} aria-label="Мобильная навигация">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={linkClassName}
                onClick={closeMobileMenu}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <p className={styles.mobileGroupTitle}>Виза в Европу</p>
          <div className={styles.mobileGroups}>
            {tabs.map((tab) => (
              <div key={tab.key}>
                <h3>{tab.label}</h3>
                <ul>
                  {destinations[tab.key].map((item) => (
                    <li key={item.slug}>
                      <Link to={`/directions/${item.slug}`} onClick={closeMobileMenu}>
                        <span>{item.country}</span>
                        <span>{item.price}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <Link to="/directions" className={styles.mobileAll} onClick={closeMobileMenu}>
            Все направления
            <FiArrowRight aria-hidden="true" />
          </Link>
          <Link to="/contact" className={styles.mobileCta} onClick={closeMobileMenu}>
            Оставить заявку
          </Link>
          <div className={styles.mobileContacts}>
            <a href="tel:+375291234567">
              <FiPhone aria-hidden="true" /> +375 (29) 123-45-67
            </a>
            <a href="mailto:hello@visatime.by">
              <FiMail aria-hidden="true" /> hello@visatime.by
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;
