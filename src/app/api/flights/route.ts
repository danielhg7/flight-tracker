import { fetchFlights } from '@/utils/aviationstack';
import { NextResponse } from 'next/server';


export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('query');

  if (!query) {
    return NextResponse.json([]);
  }

  console.log("Query: ", query);

  const flights = await fetchFlights({
    limit: '3',
    flight_iata: query,
  });

  console.log("Flights: ", flights);

  return NextResponse.json(flights);
}
