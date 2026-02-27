import mongoose from 'mongoose';

const transactionSchema = new mongoose.Schema({
    index: {
        type: Number,
        required: true,
        unique: true
    },
    transactionId: {
        type: String,
        required: true,
        unique: true
    },
    timestamp: {
        type: Date,
        default: Date.now
    },
    citizenHash: {
        type: String,
        required: true
    },
    scheme: {
        type: String,
        required: true
    },
    amount: {
        type: Number,
        default: 0
    },
    previousHash: {
        type: String,
        required: true
    },
    currentHash: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ['PENDING', 'APPROVED', 'REJECTED'],
        default: 'PENDING'
    },
    rejectionReason: {
        type: String,
        default: null
    },
    gateResults: {
        type: Array,
        default: []
    },
    regionCode: {
        type: String,
        default: null
    },
    manualReview: {
        type: Boolean,
        default: false
    },
    reviewNote: {
        type: String,
        default: null
    },
    submittedAt: {
        type: Date,
        default: null
    },
    approvedAt: {
        type: Date,
        default: null
    },
    rejectedAt: {
        type: Date,
        default: null
    }
});

export default mongoose.model('Transaction', transactionSchema);
