import { AviationstackFlightData } from '@/types/aviationstack';

interface FlightResultsProps {
    flights: AviationstackFlightData[];
    hasSearched: boolean;
}

function createGoogleCalendarUrl(flight: AviationstackFlightData): string {
    const formatDateTime = (dateString: string) => {
        const date = new Date(dateString);
        return date.toISOString().replace(/-|:|\.\d\d\d/g, '');
    };

    const start = formatDateTime(flight.departure.scheduled);
    const end = formatDateTime(flight.arrival.scheduled);
    const title = `Flight ${flight.flight.iata} (${flight.departure.iata} to ${flight.arrival.iata})`;
    const details = `
Airline: ${flight.airline.name}
Flight Number: ${flight.flight.iata}
Status: ${flight.flight_status}
Departure: ${flight.departure.iata} (${flight.departure.airport})
Arrival: ${flight.arrival.iata} (${flight.arrival.airport})
    `.trim();
    const location = flight.departure.airport;

    const params = new URLSearchParams({
        action: 'TEMPLATE',
        text: title,
        dates: `${start}/${end}`,
        details: details,
        location: location,
    });

    return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export default function FlightResults({ flights, hasSearched }: FlightResultsProps) {
    if (hasSearched && flights.length === 0) {
        return (
            <div className="mt-8 text-center text-zinc-400 animate-pulse">
                <p className="text-lg">No flights found matching your query.</p>
                <p className="text-sm mt-1 text-electric-400">Try searching for AA123, BA456, or DL789.</p>
            </div>
        );
    }

    if (flights.length === 0) return null;

    return (
        <div className="mt-8 grid gap-6 w-full max-w-2xl">
            {flights.map((flight) => {
                const uniqueKey = `${flight.flight.iata}-${flight.departure.scheduled}`;
                const status = flight.flight_status || 'unknown';
                const statusColor =
                    status === 'active' || status === 'scheduled' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                        status === 'landed' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' :
                            status === 'delayed' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                                status === 'cancelled' || status === 'incident' || status === 'diverted' ? 'bg-red-500/10 text-red-400 border-red-500/20' :
                                    'bg-zinc-500/10 text-zinc-400 border-zinc-500/20';

                const googleCalendarUrl = createGoogleCalendarUrl(flight);

                return (
                    <a
                        key={uniqueKey}
                        href={googleCalendarUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block relative overflow-hidden rounded-2xl bg-zinc-900/80 backdrop-blur-md border border-electric-500/10 shadow-[0_0_20px_rgba(14,165,233,0.05)] transition-all hover:scale-[1.02] hover:border-electric-500/30 hover:shadow-[0_0_30px_rgba(14,165,233,0.15)] group"
                    >
                        {/* Glow Effect */}
                        <div className="absolute -top-24 -right-24 w-48 h-48 bg-electric-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-electric-500/20 transition-all duration-500"></div>

                        {/* Status Indicator */}
                        <div className={`absolute top-0 right-0 px-4 py-1.5 rounded-bl-xl text-xs font-bold uppercase tracking-wider border-b border-l ${statusColor}`}>
                            {status}
                        </div>

                        <div className="p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative z-10">
                            <div>
                                <h3 className="text-3xl font-black text-white tracking-tight">
                                    {flight.flight.iata || flight.flight.number}
                                </h3>
                                <p className="text-electric-300 font-medium">{flight.airline.name}</p>
                            </div>

                            <div className="flex-1 w-full md:w-auto flex items-center justify-between md:justify-center gap-4 md:gap-12">
                                <div className="text-center">
                                    <div className="text-2xl font-bold font-mono text-zinc-200 tracking-tight">
                                        {new Date(flight.departure.scheduled).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </div>
                                    <div className="text-4xl font-black text-electric-400 mt-1">{flight.departure.iata}</div>
                                    <div className="text-[10px] uppercase tracking-wider text-zinc-500 mt-1 font-bold bg-zinc-950 px-2 py-0.5 rounded-full inline-block">
                                        {flight.departure.airport || flight.departure.timezone || 'UTC'}
                                    </div>
                                </div>

                                <div className="flex flex-col items-center gap-1 opacity-60">
                                    <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-electric-500 to-transparent"></div>
                                    <span className="text-xs text-electric-400">✈</span>
                                </div>

                                <div className="text-center">
                                    <div className="text-2xl font-bold font-mono text-zinc-200 tracking-tight">
                                        {new Date(flight.arrival.scheduled).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </div>
                                    <div className="text-4xl font-black text-electric-400 mt-1">{flight.arrival.iata}</div>
                                    <div className="text-[10px] uppercase tracking-wider text-zinc-500 mt-1 font-bold bg-zinc-950 px-2 py-0.5 rounded-full inline-block">
                                        {flight.arrival.airport || flight.arrival.timezone || 'UTC'}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="px-6 py-3 bg-zinc-950/30 border-t border-white/5 flex justify-between text-xs text-zinc-500 font-mono">
                            <span>Date: {new Date(flight.departure.scheduled).toLocaleDateString()}</span>
                            <span className="text-electric-400 flex items-center gap-1 group-hover:text-electric-300 transition-colors">
                                Add to Calendar
                                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                </svg>
                            </span>
                        </div>
                    </a>
                );
            })}
        </div>
    );
}
