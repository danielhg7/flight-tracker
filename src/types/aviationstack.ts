export interface AviationstackPagination {
    limit: number;
    offset: number;
    count: number;
    total: number;
}

export interface AviationstackAirportInfo {
    airport: string;
    timezone: string;
    iata: string;
    icao: string;
    terminal: string | null;
    gate: string | null;
    baggage?: string | null;
    delay: number | null;
    scheduled: string;
    estimated: string;
    actual: string | null;
    estimated_runway: string | null;
    actual_runway: string | null;
}

export interface AviationstackAirline {
    name: string;
    iata: string;
    icao: string;
}

export interface AviationstackFlightCodeshare {
    airline_name: string;
    airline_iata: string;
    airline_icao: string;
    flight_number: string;
    flight_iata: string;
    flight_icao: string;
}

export interface AviationstackFlightInfo {
    number: string;
    iata: string;
    icao: string;
    codeshared?: AviationstackFlightCodeshare;
}

export interface AviationstackFlightData {
    flight_date: string;
    flight_status: string; // e.g., 'scheduled', 'active', 'landed', 'cancelled', 'incident', 'diverted'
    departure: AviationstackAirportInfo;
    arrival: AviationstackAirportInfo;
    airline: AviationstackAirline;
    flight: AviationstackFlightInfo;
    aircraft: any | null; // Often null in basic tiers, or contains registration/iata/icao/icao24
    live: any | null; // Contains live tracking data if available/supported
}

export interface AviationstackResponse {
    pagination: AviationstackPagination;
    data: AviationstackFlightData[];
}
