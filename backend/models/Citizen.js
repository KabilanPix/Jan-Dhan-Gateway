import mongoose from 'mongoose';

const citizenSchema = new mongoose.Schema({
    Citizen_ID: {
        type: String,
        required: true,
        unique: true
    },
    Account_Status: {
        type: String,
        enum: ['ACTIVE', 'SUSPENDED', 'UNDER_REVIEW', 'BLACKLISTED'],
        default: 'ACTIVE'
    },
    Aadhaar_Linked: {
        type: Boolean,
        default: true
    },
    Scheme_Eligibility: {
        type: [String],
        default: []
    },
    Scheme_Amount: {
        type: Number,
        required: true
    },
    Claim_Count: {
        type: Number,
        default: 0
    },
    Last_Claim_Date: {
        type: Date,
        default: null
    },
    Region_Code: {
        type: String,
        required: true
    }
});

export default mongoose.model('Citizen', citizenSchema);
