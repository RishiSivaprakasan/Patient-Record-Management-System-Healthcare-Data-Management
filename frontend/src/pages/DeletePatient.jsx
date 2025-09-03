import BackButton from '../components/BackButton';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

const DeletePatient = () => {
    const navigate = useNavigate();
    const { id } = useParams();

    const handleDeletePatient = () => {
        if (window.confirm("⚠️ Are you sure you want to delete this patient record?")) {
            axios.delete(`http://localhost:5555/patients/${id}`)
                .then(() => {
                    alert("✅ Patient deleted successfully!");
                    navigate('/');
                })
                .catch((error) => {
                    console.error(error);
                    alert("❌ An error occurred. Please check console.");
                });
        }
    };

    return (
        <div className="p-6 bg-gray-100 dark:bg-gray-900 min-h-screen text-gray-900 dark:text-gray-100 transition-colors">
            <BackButton />
            <h1 className="text-3xl font-bold my-6 text-center">Delete Patient Record</h1>

            <div className="flex flex-col items-center border-2 border-red-400 dark:border-red-600 rounded-xl w-full max-w-md p-8 mx-auto shadow-md bg-white dark:bg-gray-800 transition-colors">
                <h3 className="text-xl text-center mb-6">
                    Are you sure you want to delete this patient record?
                </h3>

                <button
                    className="w-full bg-red-600 dark:bg-red-500 hover:bg-red-700 dark:hover:bg-red-600 text-white font-semibold py-3 rounded-lg transition"
                    onClick={handleDeletePatient}
                >
                    Delete
                </button>
            </div>
        </div>
    );
};

export default DeletePatient;
