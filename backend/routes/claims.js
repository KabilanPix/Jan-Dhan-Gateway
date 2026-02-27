import express from 'express';
import Transaction from '../models/Transaction.js';
import SystemState from '../models/SystemState.js';
import Citizen from '../models/Citizen.js';
import crypto from 'crypto';

// Compute block hash mimicking frontend logic
function computeHash(timestamp, citizenHash, scheme, amount, previousHash) {
    const dataString = `${timestamp}|${citizenHash}|${scheme}|${amount}|${previousHash}`;
    return crypto.createHash('sha256').update(dataString).digest('hex');
}

const router = express.Router();

// Get all transactions
router.get('/', async (req, res) => {
    try {
        const transactions = await Transaction.find({}).sort({ timestamp: -1 });
        res.json(transactions);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Submit a new claim
router.post('/', async (req, res) => {
    try {
        // Here we would ideally run the validation engine logic
        // For now, we accept the payload from the frontend (which ran its own validation)
        // to maintain exactly the same behavior while swapping storage.
        const newTransaction = new Transaction(req.body);
        const savedTransaction = await newTransaction.save();

        // If approved, deductive budget
        if (savedTransaction.status === 'APPROVED') {
            const state = await SystemState.findOne({ id: 'singleton' });
            if (state) {
                state.totalAmountDisbursed += savedTransaction.amount;
                await state.save();
            }
        }

        res.status(201).json(savedTransaction);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Approve a pending claim
router.put('/:id/approve', async (req, res) => {
    try {
        // Find the transaction to approve
        const transactionToApprove = await Transaction.findOne({ transactionId: req.params.id });
        if (!transactionToApprove) return res.status(404).json({ error: 'Transaction not found' });

        // Find the latest approved transaction for chain linking
        const latestApproved = await Transaction.findOne({ status: 'APPROVED' }).sort({ index: -1 });

        // If no prior approved blocks, treat Genesis hash as root.
        const prevHash = latestApproved
            ? latestApproved.currentHash
            : crypto.createHash('sha256').update('GENESIS_BLOCK_JAN_DHAN_GATEWAY').digest('hex');

        const nextIndex = latestApproved ? latestApproved.index + 1 : 1;

        // Use client's exact timestamp to guarantee hash match. Fallback to server time.
        const approvalTimestamp = req.body.approvalTimestamp || new Date().toISOString();

        // Compute the new SHA-256 hash
        const newHash = computeHash(
            approvalTimestamp,
            transactionToApprove.citizenHash,
            transactionToApprove.scheme,
            transactionToApprove.amount,
            prevHash
        );

        const transaction = await Transaction.findOneAndUpdate(
            { transactionId: req.params.id },
            {
                index: nextIndex,
                status: 'APPROVED',
                approvedAt: new Date(approvalTimestamp),
                previousHash: prevHash,
                currentHash: newHash
            },
            { new: true }
        );

        // Deduct budget
        const state = await SystemState.findOne({ id: 'singleton' });
        if (state) {
            state.totalAmountDisbursed += transaction.amount;
            await state.save();
        }

        res.json(transaction);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Reject a pending claim
router.put('/:id/reject', async (req, res) => {
    try {
        const transaction = await Transaction.findOneAndUpdate(
            { transactionId: req.params.id },
            {
                status: 'REJECTED',
                rejectedAt: new Date(),
                rejectionReason: req.body.reason || 'ADMIN_REJECTED'
            },
            { new: true }
        );
        if (!transaction) return res.status(404).json({ error: 'Transaction not found' });
        res.json(transaction);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


export default router;
