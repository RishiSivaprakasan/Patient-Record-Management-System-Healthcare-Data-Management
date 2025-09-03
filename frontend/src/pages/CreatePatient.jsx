import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const CreatePatient = () => {
    const [formData, setFormData] = useState({
        name: "",
        age: "",
        gender: "",
        diagnosis: "",
        disease: "",
        admissionDate: "",
        dischargeDate: "",
    });
    const navigate = useNavigate();

    const handleChange = (e) =>
        setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post("http://localhost:5555/patients", formData);
            alert("✅ Patient added successfully!");
            navigate("/");
        } catch (error) {
            console.error("❌ Error saving patient:", error);
            alert("Failed to save patient");
        }
    };

    return (
        <div className="max-w-lg mx-auto mt-8 p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md text-gray-900 dark:text-gray-100 transition-colors">
            <h2 className="text-2xl font-bold mb-6 text-center">➕ Add New Patient</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                {["name", "age", "gender", "diagnosis", "disease"].map((field) => (
                    <input
                        key={field}
                        type={field === "age" ? "number" : "text"}
                        name={field}
                        placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                        value={formData[field]}
                        onChange={handleChange}
                        required
                        className="w-full border border-gray-300 dark:border-gray-600 rounded-lg p-3 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-green-400 dark:focus:ring-green-500 transition"
                    />
                ))}

                <input
                    type="date"
                    name="admissionDate"
                    value={formData.admissionDate}
                    onChange={handleChange}
                    className="w-full border border-gray-300 dark:border-gray-600 rounded-lg p-3 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-green-400 dark:focus:ring-green-500 transition"
                />
                <input
                    type="date"
                    name="dischargeDate"
                    value={formData.dischargeDate}
                    onChange={handleChange}
                    className="w-full border border-gray-300 dark:border-gray-600 rounded-lg p-3 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-green-400 dark:focus:ring-green-500 transition"
                />

                <button
                    type="submit"
                    className="w-full bg-green-600 dark:bg-green-500 hover:bg-green-700 dark:hover:bg-green-600 text-white font-semibold py-3 rounded-lg transition"
                >
                    Save Patient
                </button>
            </form>
        </div>
    );
};

export default CreatePatient;
