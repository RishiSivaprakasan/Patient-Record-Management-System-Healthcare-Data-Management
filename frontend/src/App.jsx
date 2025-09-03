import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import CreatePatient from "./pages/CreatePatient";
import EditPatient from "./pages/EditPatient";
import DeletePatient from "./pages/DeletePatient";
import DisplayPatient from "./pages/DisplayPatient";
import DarkModeToggle from "./components/DarkModeToggle";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors duration-300">
      <header className="p-4 flex justify-end">
        <DarkModeToggle />
      </header>
      <main className="p-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/patients/create" element={<CreatePatient />} />
          <Route path="/patients/edit/:id" element={<EditPatient />} />
          <Route path="/patients/delete/:id" element={<DeletePatient />} />
          <Route path="/patients/:id" element={<DisplayPatient />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
