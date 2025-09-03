import mongoose from "mongoose";

const patientSchema = mongoose.Schema(
    {
        name: { type: String, required: true },
        age: { type: Number, required: true },
        gender: { type: String, required: true },
        diagnosis: { type: String, required: true },
        disease: { type: String, required: true }, // ⚠️ REQUIRED
        admissionDate: { type: Date },
        dischargeDate: { type: Date },
    },
    { timestamps: true }
);

export const Patient = mongoose.model("Patient", patientSchema);
