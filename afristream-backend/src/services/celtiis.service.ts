import axios from 'axios';
import { v4 as uuidv4 } from 'uuid';

export const initiateCeltiisPayment = async (amount: number, phoneNumber: string) => {
    // Mock implementation for POC as Celtiis public sandbox API might not be directly available
    console.log(`Initiating Celtiis payment for ${phoneNumber} amount ${amount}`);

    return {
        transactionId: uuidv4(),
        status: 'PENDING',
        message: 'Mock Celtiis payment initiated'
    };
};
