import { BrowserRouter, NavLink, Route, Routes, useParams } from "react-router-dom";
import "./App.css";
import UseMemoExample from "./components/UseMemoExample";

function Home() {
    return <main>HOME</main>;
}

function Customer() {
    const { name } = useParams();
    return <h1>Hello, {name}!</h1>;
}

function App() {
    return (
        <BrowserRouter>
            <header>
                <NavLink to="/">Home</NavLink>
                <NavLink to="/useMemo">UseMemo</NavLink>
                <NavLink to="/customer/John">useParams</NavLink>
            </header>

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/useMemo" element={<UseMemoExample />} />
                <Route path="/customer/:name" element={<Customer />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
