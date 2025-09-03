import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { MdOutlineAddBox } from "react-icons/md";
import PatientsTable from "../components/home/PatientsTable";
import PatientsCard from "../components/home/PatientsCard";

const Home = () => {
    const [patients, setPatients] = useState([]);
    const [viewType, setViewType] = useState("table");

    useEffect(() => {
        axios.get("http://localhost:5555/patients")
            .then(res => setPatients(res.data.data))
            .catch(err => console.error("Error fetching patients:", err));
    }, []);

    return (
        <div>
            <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                    🏥 Hospital Patient Records
                </h1>
                <div className="flex gap-4">
                    <Link to="/patients/create">
                        <button className="flex items-center gap-2 px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition">
                            <MdOutlineAddBox size={22} /> Add Patient
                        </button>
                    </Link>
                </div>
            </div>

            <div className="flex gap-3 mb-6">
                <button
                    className={`px-4 py-2 rounded-lg font-medium transition ${viewType === "table"
                        ? "bg-blue-500 text-white"
                        : "bg-gray-200 dark:bg-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600"
                        }`}
                    onClick={() => setViewType("table")}
                >
                    Table View
                </button>
                <button
                    className={`px-4 py-2 rounded-lg font-medium transition ${viewType === "card"
                        ? "bg-blue-500 text-white"
                        : "bg-gray-200 dark:bg-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600"
                        }`}
                    onClick={() => setViewType("card")}
                >
                    Card View
                </button>
            </div>

            {patients.length === 0 ? (
                <p className="text-center text-gray-600 dark:text-gray-300 mt-10">No patients found.</p>
            ) : viewType === "table" ? (
                <PatientsTable patients={patients} />
            ) : (
                <PatientsCard patients={patients} />
            )}
        </div>
    );
};

export default Home;
