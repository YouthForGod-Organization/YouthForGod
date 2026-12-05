// Renders the primary site navigation and a collapsible mobile menu.
import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import logo from "../../assets/updatedLogo2.png";
import "./NavBar.scss";

const navLinks = [
  { label: "Home", to: "/", end: true },
  { label: "Schedule", to: "/schedule" },
  { label: "Media", to: "/media" },
  { label: "FAQ", to: "/faq" },
];

function NavigationLinks({ closeMenu }: { closeMenu: () => void }) {
  return (
    <>
      {navLinks.map((link) => (
        <NavLink
          key={link.label}
          to={link.to}
          className={({ isActive }) => isActive ? "nav__menu-link nav__menu-link--active" : "nav__menu-link"}
          onClick={closeMenu}
          end={link.end}
        >
          {link.label}
        </NavLink>
      ))}
      <Link className="nav__cta" to="/register" onClick={closeMenu}>
        Register
        <svg className="nav__cta-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" focusable="false">
          <path d="M5 19 19 5M5 5h14v14" />
        </svg>
      </Link>
    </>
  );
}

export function NavBar() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isKeyboardNavigation, setIsKeyboardNavigation] = useState(true);
  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    const useKeyboard = () => setIsKeyboardNavigation(true);
    const usePointer = () => setIsKeyboardNavigation(false);
    document.addEventListener("keydown", useKeyboard, true);
    document.addEventListener("pointerdown", usePointer, true);
    return () => {
      document.removeEventListener("keydown", useKeyboard, true);
      document.removeEventListener("pointerdown", usePointer, true);
    };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!isOpen || !dialog) return;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
      if (dialog.open) dialog.close();
    };
  }, [isOpen]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    function updateLayout() {
      if (desktop.matches) setIsOpen(false);
    }
    desktop.addEventListener("change", updateLayout);
    return () => desktop.removeEventListener("change", updateLayout);
  }, []);

  return (
    <header className="nav" data-keyboard-navigation={isKeyboardNavigation}>
      <div className="nav__inner">
        <div className="nav__brand">
          <Link to="/" className="nav__logo" onClick={closeMenu}>
            <img src={logo} alt="Youth for God" />
          </Link>
          <button
            ref={toggleRef}
            type="button"
            className="nav__toggle"
            aria-label="Toggle menu"
            aria-controls="primary-navigation"
            aria-expanded={isOpen}
            onClick={(event) => {
              setIsKeyboardNavigation(event.detail === 0);
              event.currentTarget.focus();
              setIsOpen(true);
            }}
          >
            <span className="nav__toggle-icon" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
        <nav className="nav__menu" aria-label="Primary navigation">
          <NavigationLinks closeMenu={closeMenu} />
        </nav>
      </div>
      <dialog
        ref={dialogRef}
        className="nav__mobile-panel"
        aria-label="Site navigation"
        onKeyDownCapture={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            closeMenu();
          }
        }}
        onClose={() => {
          closeMenu();
          toggleRef.current?.focus();
        }}
      >
        <div className="nav__mobile-content">
          <div className="nav__mobile-top">
            <button type="button" className="nav__close" aria-label="Close menu" onClick={closeMenu}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="m5 5 14 14M19 5 5 19" />
              </svg>
            </button>
          </div>
          <nav id="primary-navigation" className="nav__mobile-links" aria-label="Primary navigation">
            <NavigationLinks closeMenu={closeMenu} />
          </nav>
        </div>
      </dialog>
    </header>
  );
}
