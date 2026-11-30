import { BrowserRouter, NavLink, Route, Routes } from "react-router-dom";
import "./App.css";
import UseMemoExample from "./components/UseMemoExample";

function Home() {
    return <main>HOME</main>;
}

function App() {
    return (
        <BrowserRouter>
            <header>
                <NavLink to="/">Home</NavLink>
                <NavLink to="/useMemo">UseMemo</NavLink>
            </header>

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/useMemo" element={<UseMemoExample />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
