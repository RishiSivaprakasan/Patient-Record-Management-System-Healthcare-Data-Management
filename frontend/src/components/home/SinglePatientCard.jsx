import { useState } from "react";
import { Link } from "react-router-dom";
import { BiUserCircle, BiShow } from "react-icons/bi";
import { AiOutlineEdit } from "react-icons/ai";
import { BsInfoCircle } from "react-icons/bs";
import { MdOutlineDelete } from "react-icons/md";
import PatientModel from "./PatientModel";

const SinglePatientCard = ({ patient }) => {
    const [showModel, setShowModel] = useState(false);

    return (
        <div className="relative border-2 border-gray-300 dark:border-gray-600 rounded-lg p-4 m-4 shadow-sm hover:shadow-lg transition-all duration-200 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100">

            {/* Age Badge */}
            <div className="absolute top-2 right-2 px-3 py-1 bg-blue-200 dark:bg-blue-700 text-blue-800 dark:text-blue-200 rounded-lg font-semibold">
                Age: {patient.age}
            </div>

            {/* Patient ID */}
            <h4 className="text-gray-500 dark:text-gray-400 mb-2">{patient._id}</h4>

            {/* Name */}
            <div className="flex items-center gap-2 mb-2">
                <BiUserCircle className="text-2xl text-blue-400 dark:text-blue-300" />
                <h2 className="text-lg font-medium">{patient.name}</h2>
            </div>

            {/* Diagnosis */}
            <div className="flex items-center gap-2 mb-4">
                <span className="text-gray-600 dark:text-gray-300 font-medium">Diagnosis:</span>
                <h2 className="text-gray-800 dark:text-gray-100">{patient.diagnosis}</h2>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-between items-center mt-2">
                <BiShow
                    className="text-3xl text-blue-700 dark:text-blue-400 hover:text-blue-900 dark:hover:text-blue-200 cursor-pointer transition"
                    onClick={() => setShowModel(true)}
                />
                <Link to={`/patients/details/${patient._id}`}>
                    <BsInfoCircle className="text-2xl text-green-700 dark:text-green-400 hover:text-green-900 dark:hover:text-green-200 transition" />
                </Link>
                <Link to={`/patients/edit/${patient._id}`}>
                    <AiOutlineEdit className="text-2xl text-yellow-600 dark:text-yellow-400 hover:text-yellow-800 dark:hover:text-yellow-200 transition" />
                </Link>
                <Link to={`/patients/delete/${patient._id}`}>
                    <MdOutlineDelete className="text-2xl text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-200 transition" />
                </Link>
            </div>

            {/* Patient Modal */}
            {showModel && (
                <PatientModel patient={patient} onClose={() => setShowModel(false)} />
            )}
        </div>
    );
};

export default SinglePatientCard;
