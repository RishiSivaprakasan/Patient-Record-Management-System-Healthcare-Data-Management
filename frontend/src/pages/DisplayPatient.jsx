import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const DisplayPatient = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [patient, setPatient] = useState(null);

    useEffect(() => {
        axios.get(`http://localhost:5555/patients/${id}`)
            .then(res => setPatient(res.data))
            .catch(err => console.error(err));
    }, [id]);

    if (!patient)
        return <p className="text-center mt-6 text-gray-600 dark:text-gray-400">Loading...</p>;

    const formatDate = (dateStr) =>
        dateStr ? new Date(dateStr).toLocaleDateString() : "N/A";

    return (
        <div className="max-w-lg mx-auto mt-8 p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md text-gray-900 dark:text-gray-100 transition-colors">
            <h2 className="text-2xl font-bold mb-6 text-center">👤 Patient Details</h2>

            <div className="space-y-3">
                <p><strong>Name:</strong> {patient.name}</p>
                <p><strong>Age:</strong> {patient.age}</p>
                <p><strong>Gender:</strong> {patient.gender}</p>
                <p><strong>Diagnosis:</strong> {patient.diagnosis}</p>
                <p><strong>Disease:</strong> {patient.disease}</p>
                <p><strong>Admission Date:</strong> {formatDate(patient.admissionDate)}</p>
                <p><strong>Discharge Date:</strong> {formatDate(patient.dischargeDate)}</p>
            </div>

            <button
                onClick={() => navigate("/")}
                className="mt-6 w-full bg-gray-600 dark:bg-gray-700 hover:bg-gray-700 dark:hover:bg-gray-600 text-white font-semibold py-3 rounded-lg transition-colors"
            >
                Back to Home
            </button>
        </div>
    );
};

export default DisplayPatient;
