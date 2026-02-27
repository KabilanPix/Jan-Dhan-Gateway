import express from 'express';
import Citizen from '../models/Citizen.js';

const router = express.Router();

// Get all citizens (for admin dashboards, etc)
router.get('/', async (req, res) => {
    try {
        const citizens = await Citizen.find({});
        res.json(citizens);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get a specific citizen by ID
router.get('/:id', async (req, res) => {
    try {
        const citizen = await Citizen.findOne({ Citizen_ID: req.params.id });
        if (!citizen) return res.status(404).json({ error: 'Citizen not found' });
        res.json(citizen);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

export default router;
