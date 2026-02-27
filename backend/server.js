import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

import claimsRoutes from './routes/claims.js';
import citizenRoutes from './routes/citizens.js';
import ledgerRoutes from './routes/ledger.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/jandhan-gateway';

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(MONGO_URI)
    .then(() => console.log('MongoDB connected successfully'))
    .catch(err => console.error('MongoDB connection error:', err));

// Routes
app.use('/api/claims', claimsRoutes);
app.use('/api/citizens', citizenRoutes);
app.use('/api/ledger', ledgerRoutes);

// Database Seeding Logic (To be implemented later if needed)
import Citizen from './models/Citizen.js';
import SystemState from './models/SystemState.js';
import Transaction from './models/Transaction.js';
import registryData from '../src/data/registryData.json' with { type: 'json' };

const seedDatabase = async () => {
    try {
        const count = await Citizen.countDocuments();
        if (count === 0) {
            console.log('Seeding initial registry data...');
            // Transform data types to match schema
            const mappedData = registryData.map(c => ({
                ...c,
                Aadhaar_Linked: c.Aadhaar_Linked === 'TRUE' || c.Aadhaar_Linked === true,
                Last_Claim_Date: c.Last_Claim_Date ? new Date(c.Last_Claim_Date.split('-').reverse().join('-')) : null,
                Account_Status: c.Account_Status ? c.Account_Status.toUpperCase() : 'ACTIVE'
            }));
            await Citizen.insertMany(mappedData);
        }

        const stateCount = await SystemState.countDocuments();
        if (stateCount === 0) {
            console.log('Initializing System State...');
            await SystemState.create({ id: 'singleton' });
        }
        console.log('Database initialization complete.');
    } catch (err) {
        console.error('Error seeding data:', err);
    }
}
// wait for connection before seeding
mongoose.connection.once('open', () => {
    seedDatabase();
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
