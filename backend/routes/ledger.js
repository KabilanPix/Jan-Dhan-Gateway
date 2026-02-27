import express from 'express';
import Transaction from '../models/Transaction.js';

const router = express.Router();

// Get the full ledger (approved transactions only, sorted by index)
router.get('/', async (req, res) => {
    try {
        const ledger = await Transaction.find({ status: 'APPROVED' }).sort({ index: 1 });
        res.json(ledger);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

export default router;
