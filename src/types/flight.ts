export interface Flight {
    id: string;
    flightNumber: string;
    airline: string;
    startLocation: string;
    endLocation: string;
    startTime: string;
    endTime: string;
    startLoop: string;
    endLoop: string;
    status: 'On Time' | 'Delayed' | 'Cancelled' | 'Boarding';
}
