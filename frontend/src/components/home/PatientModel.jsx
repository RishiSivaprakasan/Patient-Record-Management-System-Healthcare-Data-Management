import { BiUserCircle } from 'react-icons/bi';
import { AiOutlineClose } from 'react-icons/ai';
import { MdOutlineLocalHospital } from 'react-icons/md';

const PatientModal = ({ patient, onClose }) => {
    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60"
            onClick={onClose}
        >
            <div
                onClick={(e) => e.stopPropagation()}
                className="relative w-3/4 max-w-2xl bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg flex flex-col text-gray-900 dark:text-gray-100"
            >
                {/* Close Button */}
                <AiOutlineClose
                    className="absolute top-5 right-5 text-3xl text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-500 cursor-pointer transition"
                    onClick={onClose}
                />

                {/* Patient ID */}
                <h4 className="text-gray-500 dark:text-gray-400 mb-3">ID: {patient._id}</h4>

                {/* Patient Name */}
                <div className="flex items-center gap-2 mb-3">
                    <BiUserCircle className="text-2xl text-blue-500 dark:text-blue-400" />
                    <h2 className="text-lg font-semibold">{patient.name}</h2>
                </div>

                {/* Patient Age */}
                <div className="flex items-center gap-2 mb-3">
                    <MdOutlineLocalHospital className="text-2xl text-green-500 dark:text-green-400" />
                    <h2>Age: {patient.age}</h2>
                </div>

                {/* Patient Disease */}
                <div className="flex items-center gap-2 mb-4">
                    <MdOutlineLocalHospital className="text-2xl text-red-400 dark:text-red-300" />
                    <h2>Disease: {patient.disease}</h2>
                </div>

                {/* Notes / Extra Info */}
                <div>
                    <p className="font-semibold mb-1">Notes</p>
                    <p className="text-gray-600 dark:text-gray-300">
                        {patient.notes || 'No additional information available for this patient.'}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default PatientModal;
