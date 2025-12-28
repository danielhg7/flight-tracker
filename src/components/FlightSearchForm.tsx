

import { useState } from 'react';

interface FlightSearchFormProps {
    onSearch: (query: string) => void;
    isLoading: boolean;
}

export default function FlightSearchForm({ onSearch, isLoading }: FlightSearchFormProps) {
    const [query, setQuery] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (query.trim()) {
            onSearch(query.trim());
        }
    };

    return (
        <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-electric-500 to-electric-300 rounded-xl blur opacity-30 group-hover:opacity-60 transition duration-500"></div>
            <div className="relative flex items-center bg-zinc-900 rounded-xl p-2 shadow-2xl border border-electric-500/20">
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Enter Flight Number (e.g., AA123)"
                    className="flex-1 bg-transparent text-white px-4 py-3 outline-none placeholder-zinc-500 font-medium"
                />
                <button
                    type="submit"
                    disabled={isLoading}
                    className="bg-electric-500 hover:bg-electric-400 text-white px-6 py-2.5 rounded-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_15px_rgba(14,165,233,0.3)]"
                >
                    {isLoading ? 'Searching...' : 'Search'}
                </button>
            </div>
        </form>
    );
}
