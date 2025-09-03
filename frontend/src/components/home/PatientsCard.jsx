import { Link } from "react-router-dom";

const PatientsCard = ({ patients }) => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-4">
            {patients.map((patient) => (
                <div
                    key={patient._id}
                    className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-4 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100 transition-colors duration-300"
                >
                    <h2 className="text-xl font-bold">{patient.name}</h2>
                    <p><strong>Age:</strong> {patient.age}</p>
                    <p><strong>Gender:</strong> {patient.gender}</p>
                    <p><strong>Diagnosis:</strong> {patient.diagnosis}</p>
                    <p><strong>Disease:</strong> {patient.disease}</p>
                    <p>
                        <strong>Admission:</strong>{" "}
                        {patient.admissionDate
                            ? new Date(patient.admissionDate).toLocaleDateString()
                            : "N/A"}
                    </p>
                    <p>
                        <strong>Discharge:</strong>{" "}
                        {patient.dischargeDate
                            ? new Date(patient.dischargeDate).toLocaleDateString()
                            : "N/A"}
                    </p>

                    <Link
                        to={`/patients/${patient._id}`}
                        className="block mt-3 text-center bg-blue-500 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-800 text-white py-1 px-3 rounded transition-colors duration-300"
                    >
                        View
                    </Link>
                </div>
            ))}
        </div>
    );
};

export default PatientsCard;
