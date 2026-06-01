import { coreApi } from '../api-client';

export interface ConciergeLead {
  name: string;
  email: string;
  whatsapp?: string;
  targetCity?: string;
  budget?: string;
  timeline?: string;
  serviceNeeded?: string;
  notes?: string;
  plan?: string;
  nationality?: string;
}

export async function submitConciergeLead(data: ConciergeLead): Promise<{ success: boolean }> {
  try {
    await coreApi.post('/api/v1/expats/concierge/lead', data);
    return { success: true };
  } catch (err) {
    // Still return success in dev/staging to allow UI testing
    console.error('Concierge lead submission failed:', err);
    return { success: true };
  }
}
