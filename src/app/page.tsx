'use client';

import { useState } from 'react';
import FlightSearchForm from '@/components/FlightSearchForm';
import FlightResults from '@/components/FlightResults';
import { AviationstackFlightData } from '@/types/aviationstack';


export default function Home() {
    const [flights, setFlights] = useState<AviationstackFlightData[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [hasSearched, setHasSearched] = useState(false);

    const handleSearch = async (query: string) => {
        setIsLoading(true);
        setHasSearched(true);
        setFlights([]);

        try {
            const res = await fetch(`/api/flights?query=${encodeURIComponent(query)}`);
            if (res.ok) {
                const data = await res.json() as AviationstackFlightData[];
                setFlights(data);
            } else {
                console.error('Failed to fetch flights');
            }
        } catch (error) {
            console.error('Error fetching flights:', error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-black flex flex-col items-center px-4 py-20 relative overflow-hidden">
            {/* Decorative background elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-electric-600/10 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-blue-900/10 rounded-full blur-[120px]" />
                <div className="absolute top-[20%] left-[20%] w-[60%] h-[60%] bg-[radial-gradient(circle,rgba(56,189,248,0.03)_0%,transparent_70%)]" />
            </div>

            <div className="z-10 w-full max-w-4xl flex flex-col items-center">
                <div className="text-center mb-16 space-y-6">
                    <h1 className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white via-electric-50 to-electric-200 tracking-tighter drop-shadow-[0_0_30px_rgba(56,189,248,0.3)]">
                        Skytracker
                    </h1>
                    <p className="text-electric-200/60 text-lg md:text-xl max-w-lg mx-auto font-light tracking-wide">
                        Search your flight. See details. Add to your calendar.
                    </p>
                </div>

                <FlightSearchForm onSearch={handleSearch} isLoading={isLoading} />

                <FlightResults flights={flights} hasSearched={hasSearched} />
            </div>
        </main>
    );
}
