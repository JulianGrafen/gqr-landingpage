import { z } from 'zod';

export const leadEmailSchema = z.string().trim().toLowerCase().email().max(254);
