import { AviationstackFlightData } from '@/types/aviationstack';

const API_KEY = process.env.AVIATIONSTACK_API_KEY;
const BASE_URL = 'http://api.aviationstack.com/v1';

export async function fetchFlights(params: Record<string, string> = {}): Promise<AviationstackFlightData[]> {
    console.log("API Key: ", API_KEY);

    if (!API_KEY) {
        throw new Error('AVIATIONSTACK_API_KEY is not defined in environment variables');
    }

    const queryParams = new URLSearchParams({
        access_key: API_KEY,
        ...params,
    });

    const url = `${BASE_URL}/flights?${queryParams.toString()}`;

    console.log("URL: ", url);

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`Failed to fetch flights: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    return data.data
}
