import { Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import Home from "./pages/Home";
import Journal from "./pages/Journal";
import Todo from "./pages/Todo";
import Calm from "./pages/Calm";
import Letters from "./pages/Letters";
import Garden from "./pages/Garden";
import Mood from "./pages/Mood";
import { LevelProvider } from "./LevelContext";

function App() {
  return (
    <LevelProvider>
      <div className="app-root">
        <NavBar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/journal" element={<Journal />} />
            <Route path="/todo" element={<Todo />} />
            <Route path="/calm" element={<Calm />} />
            <Route path="/letters" element={<Letters />} />
            <Route path="/garden" element={<Garden />} />
            <Route path="/mood" element={<Mood />} />
          </Routes>
        </main>
      </div>
    </LevelProvider>
  );
}

export default App;
