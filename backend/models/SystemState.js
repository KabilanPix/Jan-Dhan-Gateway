import mongoose from 'mongoose';

const systemStateSchema = new mongoose.Schema({
    id: {
        type: String,
        default: 'singleton', // Only one row should exist
        unique: true
    },
    systemStatus: {
        type: String,
        enum: ['ACTIVE', 'PAUSED', 'FROZEN', 'BUDGET_EXHAUSTED'],
        default: 'ACTIVE'
    },
    totalBudgetAllocated: {
        type: Number,
        default: 1000000
    },
    totalAmountDisbursed: {
        type: Number,
        default: 0
    },
    transactionCounter: {
        type: Number,
        default: 0
    }
});

export default mongoose.model('SystemState', systemStateSchema);
