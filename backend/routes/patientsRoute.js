import express from "express";
import { Patient } from "../models/patientModel.js";

const router = express.Router();

// Create patient
router.post("/", async (req, res) => {
    try {
        const { name, age, gender, diagnosis, disease, admissionDate, dischargeDate } = req.body;

        if (!name || !age || !gender || !diagnosis || !disease) {
            return res.status(400).send({
                message: "Send all required fields: name, age, gender, diagnosis, disease",
            });
        }

        const patient = await Patient.create({
            name,
            age,
            gender,
            diagnosis,
            disease,
            admissionDate,
            dischargeDate,
        });

        return res.status(201).json(patient);
    } catch (error) {
        console.error(error.message);
        res.status(500).send({ message: error.message });
    }
});

// Get all patients
router.get("/", async (req, res) => {
    try {
        const patients = await Patient.find({});
        res.status(200).json({ count: patients.length, data: patients });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get by ID
router.get("/:id", async (req, res) => {
    try {
        const patient = await Patient.findById(req.params.id);
        if (!patient) return res.status(404).json({ message: "Patient not found" });
        res.status(200).json(patient);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Update
router.put("/:id", async (req, res) => {
    try {
        const { name, age, gender, diagnosis, disease } = req.body;

        if (!name || !age || !gender || !diagnosis || !disease) {
            return res.status(400).send({
                message: "Send all required fields: name, age, gender, diagnosis, disease",
            });
        }

        const updatedPatient = await Patient.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
        });

        if (!updatedPatient) return res.status(404).json({ message: "Patient not found" });

        res.status(200).json(updatedPatient);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Delete
router.delete("/:id", async (req, res) => {
    try {
        const deletedPatient = await Patient.findByIdAndDelete(req.params.id);
        if (!deletedPatient) return res.status(404).json({ message: "Patient not found" });
        res.status(200).json({ message: "Patient deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;
