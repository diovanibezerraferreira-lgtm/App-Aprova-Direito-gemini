import { initializeApp, cert, getApps } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import fs from 'fs';

if (getApps().length === 0) {
  const serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT_KEY
    ? JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY)
    : JSON.parse(fs.readFileSync('./firebase-key.json', 'utf8'));

  initializeApp({
    credential: cert(serviceAccount),
  });
}

export const adminDb = getFirestore();
