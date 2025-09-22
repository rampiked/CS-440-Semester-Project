// Demo data for Divvy Bike Route Optimizer
// Realistic Chicago Divvy station data for demonstration

const DEMO_STATIONS = [
    {
        id: 'station_001',
        name: 'Millennium Park',
        address: '201 E Randolph St, Chicago, IL 60602',
        lat: 41.8826,
        lng: -87.6226,
        bikesAvailable: 12,
        needsService: false,
        isReserved: false,
        reservedBy: null,
        capacity: 20,
        type: 'classic'
    },
    {
        id: 'station_002',
        name: 'Navy Pier',
        address: '600 E Grand Ave, Chicago, IL 60611',
        lat: 41.8919,
        lng: -87.6086,
        bikesAvailable: 8,
        needsService: true,
        isReserved: false,
        reservedBy: null,
        capacity: 15,
        type: 'electric'
    },
    {
        id: 'station_003',
        name: 'Lincoln Park Zoo',
        address: '2001 N Clark St, Chicago, IL 60614',
        lat: 41.9217,
        lng: -87.6339,
        bikesAvailable: 15,
        needsService: false,
        isReserved: false,
        reservedBy: null,
        capacity: 25,
        type: 'classic'
    },
    {
        id: 'station_004',
        name: 'Wrigley Field',
        address: '1060 W Addison St, Chicago, IL 60613',
        lat: 41.9484,
        lng: -87.6553,
        bikesAvailable: 6,
        needsService: true,
        isReserved: false,
        reservedBy: null,
        capacity: 18,
        type: 'electric'
    },
    {
        id: 'station_005',
        name: 'Grant Park',
        address: '337 E Randolph St, Chicago, IL 60601',
        lat: 41.8756,
        lng: -87.6204,
        bikesAvailable: 20,
        needsService: false,
        isReserved: false,
        reservedBy: null,
        capacity: 30,
        type: 'classic'
    },
    {
        id: 'station_006',
        name: 'Museum Campus',
        address: '1300 S Lake Shore Dr, Chicago, IL 60605',
        lat: 41.8661,
        lng: -87.6167,
        bikesAvailable: 4,
        needsService: true,
        isReserved: false,
        reservedBy: null,
        capacity: 12,
        type: 'electric'
    },
    {
        id: 'station_007',
        name: 'Bucktown',
        address: '1800 N Damen Ave, Chicago, IL 60647',
        lat: 41.9108,
        lng: -87.6781,
        bikesAvailable: 10,
        needsService: false,
        isReserved: false,
        reservedBy: null,
        capacity: 16,
        type: 'classic'
    },
    {
        id: 'station_008',
        name: 'Wicker Park',
        address: '1500 N Milwaukee Ave, Chicago, IL 60622',
        lat: 41.9077,
        lng: -87.6728,
        bikesAvailable: 7,
        needsService: true,
        isReserved: false,
        reservedBy: null,
        capacity: 14,
        type: 'electric'
    },
    {
        id: 'station_009',
        name: 'River North',
        address: '400 N State St, Chicago, IL 60654',
        lat: 41.8885,
        lng: -87.6278,
        bikesAvailable: 18,
        needsService: false,
        isReserved: false,
        reservedBy: null,
        capacity: 24,
        type: 'classic'
    },
    {
        id: 'station_010',
        name: 'Gold Coast',
        address: '1200 N State Pkwy, Chicago, IL 60610',
        lat: 41.9028,
        lng: -87.6261,
        bikesAvailable: 5,
        needsService: true,
        isReserved: false,
        reservedBy: null,
        capacity: 12,
        type: 'electric'
    },
    {
        id: 'station_011',
        name: 'Old Town',
        address: '1520 N Wells St, Chicago, IL 60610',
        lat: 41.9114,
        lng: -87.6342,
        bikesAvailable: 13,
        needsService: false,
        isReserved: false,
        reservedBy: null,
        capacity: 20,
        type: 'classic'
    },
    {
        id: 'station_012',
        name: 'Lakeview',
        address: '3200 N Broadway, Chicago, IL 60657',
        lat: 41.9400,
        lng: -87.6442,
        bikesAvailable: 9,
        needsService: true,
        isReserved: false,
        reservedBy: null,
        capacity: 16,
        type: 'electric'
    },
    {
        id: 'station_013',
        name: 'West Loop',
        address: '1000 W Madison St, Chicago, IL 60607',
        lat: 41.8819,
        lng: -87.6500,
        bikesAvailable: 16,
        needsService: false,
        isReserved: false,
        reservedBy: null,
        capacity: 22,
        type: 'classic'
    },
    {
        id: 'station_014',
        name: 'South Loop',
        address: '1200 S Michigan Ave, Chicago, IL 60605',
        lat: 41.8661,
        lng: -87.6244,
        bikesAvailable: 3,
        needsService: true,
        isReserved: false,
        reservedBy: null,
        capacity: 10,
        type: 'electric'
    },
    {
        id: 'station_015',
        name: 'Pilsen',
        address: '1800 S Blue Island Ave, Chicago, IL 60608',
        lat: 41.8561,
        lng: -87.6614,
        bikesAvailable: 11,
        needsService: false,
        isReserved: false,
        reservedBy: null,
        capacity: 18,
        type: 'classic'
    },
    {
        id: 'station_016',
        name: 'Hyde Park',
        address: '5300 S Hyde Park Blvd, Chicago, IL 60615',
        lat: 41.7944,
        lng: -87.5908,
        bikesAvailable: 14,
        needsService: false,
        isReserved: false,
        reservedBy: null,
        capacity: 20,
        type: 'electric'
    }
];

const DEMO_DRIVERS = [
    {
        id: 'EMP001',
        name: 'John Doe',
        color: '#00a651',
        vehicle: 'Van-001',
        experience: 'Senior Driver'
    },
    {
        id: 'EMP002',
        name: 'Jane Smith',
        color: '#ff6b6b',
        vehicle: 'Van-002',
        experience: 'Driver'
    },
    {
        id: 'EMP003',
        name: 'Mike Johnson',
        color: '#4ecdc4',
        vehicle: 'Van-003',
        experience: 'Senior Driver'
    },
    {
        id: 'EMP004',
        name: 'Sarah Wilson',
        color: '#45b7d1',
        vehicle: 'Van-004',
        experience: 'Driver'
    }
];

// Function to get realistic station data
function getRealisticStations() {
    return DEMO_STATIONS.map(station => ({
        ...station,
        // Add some randomization for demo purposes
        bikesAvailable: Math.max(0, station.bikesAvailable + Math.floor(Math.random() * 6) - 3),
        needsService: Math.random() < 0.25 // 25% chance of needing service
    }));
}

// Function to get driver information
function getDriverInfo(employeeId) {
    return DEMO_DRIVERS.find(driver => driver.id === employeeId) || {
        id: employeeId,
        name: 'Driver ' + employeeId,
        color: '#00a651',
        vehicle: 'Van-Unknown',
        experience: 'Driver'
    };
}

// Export for use in main application
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        DEMO_STATIONS,
        DEMO_DRIVERS,
        getRealisticStations,
        getDriverInfo
    };
}
