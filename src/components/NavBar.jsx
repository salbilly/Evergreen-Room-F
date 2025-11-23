import { NavLink } from "react-router-dom";
import { useLevel } from "../LevelContext";

function NavBar() {
  const { xp, currentLevel, xpToNext } = useLevel();

  return (
    <header className="navbar">
      <div className="navbar-left">
        <div className="navbar-title">Evergreen Room 🌲</div>
        <div className="navbar-level">
          <span className="level-name">{currentLevel.name}</span>
          <span className="level-xp">
            XP: {xp}
            {xpToNext !== null && ` · +${xpToNext} to next`}
          </span>
        </div>
      </div>
      <nav className="navbar-links">
        <NavLink to="/" className="nav-link">
          Home
        </NavLink>
        <NavLink to="/journal" className="nav-link">
          Journal
        </NavLink>
        <NavLink to="/todo" className="nav-link">
          Tiny Wins
        </NavLink>
        <NavLink to="/garden" className="nav-link">
          Memory Garden
        </NavLink>
        <NavLink to="/mood" className="nav-link">
          Mood
        </NavLink>
        <NavLink to="/calm" className="nav-link">
          Calm
        </NavLink>
        <NavLink to="/letters" className="nav-link">
          From Sal
        </NavLink>
      </nav>
    </header>
  );
}

export default NavBar;
