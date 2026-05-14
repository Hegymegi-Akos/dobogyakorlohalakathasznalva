import { BrowserRouter as Router, NavLink, Routes, Route } from "react-router-dom";
import { Drums } from "./Drums";
import { Drum } from "./Drum";
import { NewDrum } from "./NewDrum";
import { Fooldal } from "./Fooldal";
import "./index.css";

export const App=()=> {
  return (
    <Router>
      <nav className="navbar navbar-expand-sm navbar-dark bg-dark">
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav">
            <li className="nav-item">
              <NavLink to={'/drums'} className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>
                <span className="nav-link">Drums</span>
              </NavLink>
              </li>
              <li className="nav-item">
              <NavLink to={'/newdrum'} className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>
                <span className="nav-link">New Drum</span>
              </NavLink>
              </li>
          </ul>
        </div>
      </nav>
      <Routes>
        <Route path="/" exact element={<Fooldal />} />
        <Route path="/drums" exact element={<Drums />} />
        <Route path="/drum/:Id" exact element={<Drum />} />
        <Route path="/newdrum" exact element={<NewDrum />} />
      </Routes>
    </Router>
  );
}