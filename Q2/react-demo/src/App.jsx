import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import FuncDemo from "./components/FuncDemo";
import ConditionalList from "./components/ConditionalList";
import FormState from "./components/FormState";
import FormRef from "./components/FormRef";
import Clock from "./components/Clock";
import Validation from "./components/Validation";
import Filter from "./components/Filter";
import Crud from "./components/Crud";

export default function App() {
  return (
    <div className="container mt-3">
      <nav className="mb-3">
        <Link to="/" className="btn btn-light me-2">Home</Link>
        <Link to="/func" className="btn btn-light me-2">Function</Link>
        <Link to="/cond" className="btn btn-light me-2">Condition/List</Link>
        <Link to="/formstate" className="btn btn-light me-2">Form useState</Link>
        <Link to="/formref" className="btn btn-light me-2">Form useRef</Link>
        <Link to="/clock" className="btn btn-light me-2">Clock</Link>
        <Link to="/validation" className="btn btn-light me-2">Validation</Link>
        <Link to="/filter" className="btn btn-light me-2">Filter</Link>
        <Link to="/crud" className="btn btn-light">CRUD</Link>
      </nav>

      <Routes>
        <Route path="/" element={<h4>React + Bootstrap + Router Demo</h4>} />
        <Route path="/func" element={<FuncDemo />} />
        <Route path="/cond" element={<ConditionalList />} />
        <Route path="/formstate" element={<FormState />} />
        <Route path="/formref" element={<FormRef />} />
        <Route path="/clock" element={<Clock />} />
        <Route path="/validation" element={<Validation />} />
        <Route path="/filter" element={<Filter />} />
        <Route path="/crud" element={<Crud />} />
      </Routes>
    </div>
  );
}
