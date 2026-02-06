import axios from 'axios';
import { v4 as uuidv4 } from 'uuid';

export const initiateMomoPayment = async (amount: number, phoneNumber: string) => {
    // Sandbox credentials (should be env vars)
    const baseUrl = process.env.MOMO_API_URL || 'https://sandbox.momodeveloper.mtn.com';
    const collectionUserId = process.env.MOMO_USER_ID;
    const collectionApiSecret = process.env.MOMO_API_SECRET;
    const primaryKey = process.env.MOMO_PRIMARY_KEY;

    if (!collectionUserId || !collectionApiSecret || !primaryKey) {
        console.warn('MTN MoMo credentials missing');
        // Mock response for POC if credentials missing
        return {
            transactionId: uuidv4(),
            status: 'PENDING',
            message: 'Mock payment initiated'
        };
    }

    // 1. Get Token
    const auth = Buffer.from(`${collectionUserId}:${collectionApiSecret}`).toString('base64');
    const tokenResponse = await axios.post(`${baseUrl}/collection/token/`, {}, {
        headers: {
            Authorization: `Basic ${auth}`,
            'Ocp-Apim-Subscription-Key': primaryKey,
        }
    });
    const accessToken = tokenResponse.data.access_token;

    // 2. Request to Pay
    const referenceId = uuidv4();
    await axios.post(`${baseUrl}/collection/v1_0/requesttopay`, {
        amount: amount.toString(),
        currency: 'XOF',
        externalId: referenceId,
        payer: {
            partyIdType: 'MSISDN',
            partyId: phoneNumber
        },
        payerMessage: 'Payment for Afristream',
        payeeNote: 'Subscription'
    }, {
        headers: {
            Authorization: `Bearer ${accessToken}`,
            'X-Reference-Id': referenceId,
            'X-Target-Environment': 'sandbox',
            'Ocp-Apim-Subscription-Key': primaryKey,
        }
    });

    return {
        transactionId: referenceId,
        status: 'PENDING'
    };
};
