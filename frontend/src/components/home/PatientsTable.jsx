import { Link } from "react-router-dom";

const PatientsTable = ({ patients }) => {
    return (
        <div className="overflow-x-auto">
            <table className="table-auto border-collapse border border-gray-400 dark:border-gray-600 w-full transition-colors duration-300">
                <thead>
                    <tr className="bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-gray-100">
                        <th className="border border-gray-400 dark:border-gray-600 px-4 py-2">Name</th>
                        <th className="border border-gray-400 dark:border-gray-600 px-4 py-2">Age</th>
                        <th className="border border-gray-400 dark:border-gray-600 px-4 py-2">Gender</th>
                        <th className="border border-gray-400 dark:border-gray-600 px-4 py-2">Diagnosis</th>
                        <th className="border border-gray-400 dark:border-gray-600 px-4 py-2">Disease</th>
                        <th className="border border-gray-400 dark:border-gray-600 px-4 py-2">Admission</th>
                        <th className="border border-gray-400 dark:border-gray-600 px-4 py-2">Discharge</th>
                        <th className="border border-gray-400 dark:border-gray-600 px-4 py-2">Actions</th>
                    </tr>
                </thead>
                <tbody className="text-center text-gray-900 dark:text-gray-100">
                    {patients.map((patient) => (
                        <tr key={patient._id}>
                            <td className="border border-gray-400 dark:border-gray-600 px-4 py-2">{patient.name}</td>
                            <td className="border border-gray-400 dark:border-gray-600 px-4 py-2">{patient.age}</td>
                            <td className="border border-gray-400 dark:border-gray-600 px-4 py-2">{patient.gender}</td>
                            <td className="border border-gray-400 dark:border-gray-600 px-4 py-2">{patient.diagnosis}</td>
                            <td className="border border-gray-400 dark:border-gray-600 px-4 py-2">{patient.disease}</td>
                            <td className="border border-gray-400 dark:border-gray-600 px-4 py-2">
                                {patient.admissionDate ? new Date(patient.admissionDate).toLocaleDateString() : "N/A"}
                            </td>
                            <td className="border border-gray-400 dark:border-gray-600 px-4 py-2">
                                {patient.dischargeDate ? new Date(patient.dischargeDate).toLocaleDateString() : "N/A"}
                            </td>
                            <td className="border border-gray-400 dark:border-gray-600 px-4 py-2">
                                <Link
                                    to={`/patients/${patient._id}`}
                                    className="text-blue-600 dark:text-blue-400 hover:underline transition-colors duration-300"
                                >
                                    View
                                </Link>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default PatientsTable;
