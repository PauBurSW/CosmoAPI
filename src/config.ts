import * as dotenv from 'dotenv';

dotenv.config();

export const NASA_API_KEY: string = process.env.API_KEY ?? '';

if (!NASA_API_KEY) {
    throw new Error('Missing API_KEY in environment variables');
}