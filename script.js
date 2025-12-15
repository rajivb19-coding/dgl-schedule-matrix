// =================================================================
// 1. Data Structures and Configuration
// =================================================================

// Admin Password for Access Control (Client-Side Only - NOT SECURE)
const ADMIN_PASSWORD = "Ezra";

// *** KEY REMAINS V2 TO ENSURE REGENERATION ***
const STORAGE_KEY = 'schedulingMatrix_v2'; 

// 1.1 Host Group Color Mapping
const HOST_COLORS = {
    "Scottish Constitution (SC) Lodges": "#28a745", // Green
    "English Constitution (EC) Lodges": "#007bff",   // Blue
    "Prince Hall Lodges": "#6f42c1",        // Purple
    "Royal Arch Chapter (RAC)": "#dc3545"           // Red
};

// 1.2 Location List
const LOCATIONS = [
    "Picadilly Street",
    "Herbert Street",
    "Alexandra Street",
    "Ruth Avenue",
    "Hosein Street",
    "Lambeau",
    "Grenada",
    "Pembroke Street"
];

// 1.3 Host Group to Individual Host Mapping
const HOST_GROUP_MAPPING = {
    "Scottish Constitution (SC) Lodges": [
        "The District Grand Lodge of Trinidad and Tobago and Grenada SC",
        "Lodge United Brothers",
        "Lodge Eastern Star",
        "Lodge Rosslyn",
        "Lodge Arima",
        "Lodge Alexandra",
        "Lodge Caribbean Light",
        "Lodge Royalian",
        "Lodge Tobago Kilwinning",
        "Lodge Felicity",
        "Lodge Trinity",
        "Lodge Hesperus",
        "Lodge St Andrew",
        "Lodge Bi-Centennial"
    ],
    "English Constitution (EC) Lodges": [
        "The District Grand Lodge of Trinidad and Tobago EC",
        "Royal Philanthropic Lodge",
        "Royal Prince of Wales Lodge",
        "Royal Connaught Lodge",
        "St Andrew Lodge", 
        "Naparima Lodge",
        "T&T Masters Lodge",
        "Daniel Hart Lodge",
        "Arthur Emlyn Lodge"
    ],
    "Prince Hall Lodges": [
        "Alpha Lodge",
        "Cosmopolitan Lodge",
        "Dan Ruben Lodge"
    ],
    "Royal Arch Chapter (RAC)": [
        "District Grand Royal Arch Chapter of Trinidad and Tobago SC",
        "Trinidad Kilwinning RAC",
        "Harmony RAC",
        "The Kings RAC",
        "Unity RAC",
        "Phoenix RAC",
        "Trinidad Harodim RAC",
        "Mount Sinai RAC"
    ]
};

// 1.4 Public Holiday Data (Trinidad and Tobago 2025-2030)
const PUBLIC_HOLIDAYS_MAP = {
    // 2025
    "2025-12-25": "Christmas Day",
    "2025-12-26": "Boxing Day",
    // 2026
    "2026-01-01": "New Year's Day", 
    "2026-02-16": "Carnival Monday", 
    "2026-02-17": "Carnival Tuesday", 
    "2026-03-20": "Eid-ul-Fitr (Tentative)", 
    "2026-03-30": "Spiritual Baptist Liberation Day", 
    "2026-04-03": "Good Friday", 
    "2026-04-06": "Easter Monday", 
    "2026-05-30": "Indian Arrival Day", 
    "2026-06-04": "Corpus Christi", 
    "2026-06-19": "Labour Day", 
    "2026-08-01": "Emancipation Day", 
    "2026-08-31": "Independence Day", 
    "2026-09-24": "Republic Day", 
    "2026-11-08": "Divali (Tentative)",
    "2026-12-25": "Christmas Day", 
    "2026-12-26": "Boxing Day",
    // 2027
    "2027-01-01": "New Year's Day", 
    "2027-02-08": "Carnival Monday", 
    "2027-02-09": "Carnival Tuesday", 
    "2027-03-10": "Eid-ul-Fitr (Tentative)", 
    "2027-03-30": "Spiritual Baptist Liberation Day", 
    "2027-03-26": "Good Friday",
    "2027-03-29": "Easter Monday",
    "2027-05-30": "Indian Arrival Day", 
    "2027-05-27": "Corpus Christi",
    "2027-06-19": "Labour Day", 
    "2027-08-01": "Emancipation Day", 
    "2027-08-31": "Independence Day", 
    "2027-09-24": "Republic Day", 
    "2027-10-29": "Divali (Tentative)",
    "2027-12-25": "Christmas Day", 
    "2027-12-26": "Boxing Day",
    // 2028
    "2028-01-01": "New Year's Day", 
    "2028-02-28": "Carnival Monday", 
    "2028-02-29": "Carnival Tuesday", 
    "2028-02-15": "Eid-ul-Fitr (Tentative)", 
    "2028-03-30": "Spiritual Baptist Liberation Day", 
    "2028-04-14": "Good Friday", 
    "2028-04-17": "Easter Monday", 
    "2028-05-30": "Indian Arrival Day", 
    "2028-06-15": "Corpus Christi",
    "2028-06-19": "Labour Day", 
    "2028-08-01": "Emancipation Day", 
    "2028-08-31": "Independence Day", 
    "2028-09-24": "Republic Day", 
    "2028-10-17": "Divali (Tentative)",
    "2028-12-25": "Christmas Day", 
    "2028-12-26": "Boxing Day",
    // 2029
    "2029-01-01": "New Year's Day", 
    "2029-02-12": "Carnival Monday", 
    "2029-02-13": "Carnival Tuesday", 
    "2029-02-04": "Eid-ul-Fitr (Tentative)", 
    "2029-03-30": "Spiritual Baptist Liberation Day", 
    "2029-03-30": "Good Friday", 
    "2029-04-02": "Easter Monday", 
    "2029-05-30": "Indian Arrival Day", 
    "2029-05-31": "Corpus Christi",
    "2029-06-19": "Labour Day", 
    "2029-08-01": "Emancipation Day", 
    "2029-08-31": "Independence Day", 
    "2029-09-24": "Republic Day", 
    "2029-11-05": "Divali (Tentative)",
    "2029-12-25": "Christmas Day", 
    "2029-12-26": "Boxing Day",
    // 2030
    "2030-01-01": "New Year's Day", 
    "2030-03-04": "Carnival Monday", 
    "2030-03-05": "Carnival Tuesday", 
    "2030-01-24": "Eid-ul-Fitr (Tentative)", 
    "2030-03-30": "Spiritual Baptist Liberation Day", 
    "2030-04-19": "Good Friday",
    "2030-04-22": "Easter Monday",
    "2030-05-30": "Indian Arrival Day", 
    "2030-06-20": "Corpus Christi",
    "2030-06-19": "Labour Day", 
    "2030-08-01": "Emancipation Day", 
    "2030-08-31": "Independence Day", 
    "2030-09-24": "Republic Day", 
    "2030-10-26": "Divali (Tentative)",
    "2030-12-25": "Christmas Day", 
    "2030-12-26": "Boxing Day",
};


// 1.5 Schedule Rules (Compiled from user input)
const SCHEDULE_RULES = [
    // =================================================================
    // >>> SCOTTISH CONSTITUTION (SC) LODGES RULES <<<
    // =================================================================
    { name: "Quarterly Communications", hostGroup: "Scottish Constitution (SC) Lodges", hostName: "The District Grand Lodge of Trinidad and Tobago and Grenada SC", location: "Herbert Street", time: "06:00 PM", dayOfWeek: 4, weekOfMonth: 2, months: [1, 4, 7, 10] },
    { name: "Festival of St Andrew", hostGroup: "Scottish Constitution (SC) Lodges", hostName: "The District Grand Lodge of Trinidad and Tobago and Grenada SC", location: "Herbert Street", time: "06:00 PM", dayOfWeek: 4, weekOfMonth: 4, months: [11], isInstallation: true }, 
    { name: "Regular Meeting", hostGroup: "Scottish Constitution (SC) Lodges", hostName: "Lodge United Brothers", location: "Picadilly Street", time: "07:00 PM", dayOfWeek: 3, weekOfMonth: 1, months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] },
    // Fixed Date for Installation
    { name: "Installation Meeting", hostGroup: "Scottish Constitution (SC) Lodges", hostName: "Lodge United Brothers", location: "Picadilly Street", time: "06:00 PM", fixedDate: "12-27", isInstallation: true }, 
    { name: "Regular Meeting", hostGroup: "Scottish Constitution (SC) Lodges", hostName: "Lodge Eastern Star", location: "Herbert Street", time: "07:00 PM", dayOfWeek: 5, weekOfMonth: 1, months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] },
    { name: "Installation Meeting", hostGroup: "Scottish Constitution (SC) Lodges", hostName: "Lodge Eastern Star", location: "Herbert Street", time: "06:00 PM", dayOfWeek: 5, weekOfMonth: 3, months: [12], isInstallation: true }, 
    { name: "Regular Meeting", hostGroup: "Scottish Constitution (SC) Lodges", hostName: "Lodge Rosslyn", location: "Alexandra Street", time: "07:00 PM", dayOfWeek: 5, weekOfMonth: 2, months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] },
    { name: "Installation Meeting", hostGroup: "Scottish Constitution (SC) Lodges", hostName: "Lodge Rosslyn", location: "Alexandra Street", time: "06:00 PM", dayOfWeek: 6, weekOfMonth: 4, months: [11], isInstallation: true }, 
    { name: "Regular Meeting", hostGroup: "Scottish Constitution (SC) Lodges", hostName: "Lodge Arima", location: "Hosein Street", time: "07:00 PM", dayOfWeek: 6, weekOfMonth: 1, months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] },
    { name: "Installation Meeting", hostGroup: "Scottish Constitution (SC) Lodges", hostName: "Lodge Arima", location: "Hosein Street", time: "06:00 PM", dayOfWeek: 6, weekOfMonth: 1, months: [12], isInstallation: true }, 
    { name: "Regular Meeting", hostGroup: "Scottish Constitution (SC) Lodges", hostName: "Lodge Alexandra", location: "Ruth Avenue", time: "07:00 PM", dayOfWeek: 4, weekOfMonth: 1, months: [2, 3, 4, 5, 6, 7, 9, 10, 11] },
    { name: "Installation Meeting", hostGroup: "Scottish Constitution (SC) Lodges", hostName: "Lodge Alexandra", location: "Ruth Avenue", time: "06:00 PM", dayOfWeek: 6, weekOfMonth: 2, months: [12], isInstallation: true }, 
    { name: "Regular Meeting", hostGroup: "Scottish Constitution (SC) Lodges", hostName: "Lodge Caribbean Light", location: "Herbert Street", time: "06:30 PM", dayOfWeek: 1, weekOfMonth: 1, months: [2, 4, 6, 12] },
    { name: "Installation Meeting", hostGroup: "Scottish Constitution (SC) Lodges", hostName: "Lodge Caribbean Light", location: "Herbert Street", time: "06:00 PM", dayOfWeek: 1, weekOfMonth: 1, months: [10], isInstallation: true }, 
    { name: "Regular Meeting", hostGroup: "Scottish Constitution (SC) Lodges", hostName: "Lodge Royalian", location: "Herbert Street", time: "07:00 PM", dayOfWeek: 4, weekOfMonth: 3, months: [3] },
    { name: "Regular Meeting", hostGroup: "Scottish Constitution (SC) Lodges", hostName: "Lodge Royalian", location: "Herbert Street", time: "07:00 PM", dayOfWeek: 5, weekOfMonth: 3, months: [1, 4, 5, 6, 7, 9, 11] },
    { name: "Installation Meeting", hostGroup: "Scottish Constitution (SC) Lodges", hostName: "Lodge Royalian", location: "Herbert Street", time: "06:00 PM", dayOfWeek: 4, weekOfMonth: 3, months: [10], isInstallation: true }, 
    { name: "Regular Meeting", hostGroup: "Scottish Constitution (SC) Lodges", hostName: "Lodge Tobago Kilwinning", location: "Lambeau", time: "07:30 PM", dayOfWeek: 6, weekOfMonth: 3, months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12] },
    { name: "Installation Meeting", hostGroup: "Scottish Constitution (SC) Lodges", hostName: "Lodge Tobago Kilwinning", location: "Lambeau", time: "06:00 PM", dayOfWeek: 6, weekOfMonth: 3, months: [11], isInstallation: true }, 
    { name: "Regular Meeting", hostGroup: "Scottish Constitution (SC) Lodges", hostName: "Lodge Felicity", location: "Picadilly Street", time: "07:00 PM", dayOfWeek: 3, weekOfMonth: 4, months: [1, 2, 4, 5, 6, 7, 8, 9, 10] },
    { name: "Installation Meeting", hostGroup: "Scottish Constitution (SC) Lodges", hostName: "Lodge Felicity", location: "Picadilly Street", time: "06:00 PM", dayOfWeek: 3, weekOfMonth: 4, months: [3], isInstallation: true }, 
    { name: "Regular Meeting", hostGroup: "Scottish Constitution (SC) Lodges", hostName: "Lodge Trinity", location: "Alexandra Street", time: "07:00 PM", dayOfWeek: 3, weekOfMonth: 2, months: [1, 3, 4, 5, 7, 9, 10] },
    { name: "Installation Meeting", hostGroup: "Scottish Constitution (SC) Lodges", hostName: "Lodge Trinity", location: "Alexandra Street", time: "06:00 PM", dayOfWeek: 3, weekOfMonth: 2, months: [6], isInstallation: true }, 
    { name: "Regular Meeting", hostGroup: "Scottish Constitution (SC) Lodges", hostName: "Lodge Hesperus", location: "Herbert Street", time: "07:00 PM", dayOfWeek: 6, weekOfMonth: 4, months: [1, 3, 4, 5, 6, 7] },
    { name: "Installation Meeting", hostGroup: "Scottish Constitution (SC) Lodges", hostName: "Lodge Hesperus", location: "Herbert Street", time: "06:00 PM", dayOfWeek: 6, weekOfMonth: 2, months: [9], isInstallation: true }, 
    { name: "Regular Meeting", hostGroup: "Scottish Constitution (SC) Lodges", hostName: "Lodge St Andrew", location: "Grenada", time: "04:00 PM", dayOfWeek: 6, weekOfMonth: 4, months: [1, 7, 9] },
    { name: "Regular Meeting", hostGroup: "Scottish Constitution (SC) Lodges", hostName: "Lodge St Andrew", location: "Grenada", time: "04:00 PM", dayOfWeek: 6, weekOfMonth: 3, months: [11] },
    { name: "Regular Meeting", hostGroup: "Scottish Constitution (SC) Lodges", hostName: "Lodge St Andrew", location: "Grenada", time: "07:00 PM", dayOfWeek: 4, weekOfMonth: 4, months: [3] },
    { name: "Installation Meeting", hostGroup: "Scottish Constitution (SC) Lodges", hostName: "Lodge St Andrew", location: "Grenada", time: "02:00 PM", dayOfWeek: 6, weekOfMonth: 3, months: [5], isInstallation: true }, 
    { name: "Regular Meeting", hostGroup: "Scottish Constitution (SC) Lodges", hostName: "Lodge Bi-Centennial", location: "Picadilly Street", time: "07:00 PM", dayOfWeek: 2, weekOfMonth: 1, months: [1, 3, 4, 9, 10] },
    { name: "Installation Meeting", hostGroup: "Scottish Constitution (SC) Lodges", hostName: "Lodge Bi-Centennial", location: "Picadilly Street", time: "06:00 PM", dayOfWeek: 2, weekOfMonth: 1, months: [7], isInstallation: true }, 

    // =================================================================
    // >>> ENGLISH CONSTITUTION (EC) LODGES RULES <<<
    // =================================================================
    { name: "Annual Meeting", hostGroup: "English Constitution (EC) Lodges", hostName: "The District Grand Lodge of Trinidad and Tobago EC", location: "Alexandra Street", time: "06:00 PM", dayOfWeek: 6, weekOfMonth: 3, months: [3], isInstallation: true }, 
    { name: "Regular Meeting", hostGroup: "English Constitution (EC) Lodges", hostName: "Royal Philanthropic Lodge", location: "Herbert Street", time: "06:30 PM", dayOfWeek: 4, weekOfMonth: 4, months: [2, 3, 4, 5, 6, 7, 8, 9, 10] },
    { name: "Regular Meeting", hostGroup: "English Constitution (EC) Lodges", hostName: "Royal Philanthropic Lodge", location: "Herbert Street", time: "06:30 PM", dayOfWeek: 4, weekOfMonth: 3, months: [11] },
    { name: "Regular Meeting", hostGroup: "English Constitution (EC) Lodges", hostName: "Royal Philanthropic Lodge", location: "Herbert Street", time: "06:30 PM", dayOfWeek: 4, weekOfMonth: 2, months: [12] },
    { name: "Installation Meeting", hostGroup: "English Constitution (EC) Lodges", hostName: "Royal Philanthropic Lodge", location: "Herbert Street", time: "06:00 PM", dayOfWeek: 4, weekOfMonth: 4, months: [1], isInstallation: true }, 
    { name: "Regular Meeting", hostGroup: "English Constitution (EC) Lodges", hostName: "Royal Prince of Wales Lodge", location: "Alexandra Street", time: "07:00 PM", dayOfWeek: 3, weekOfMonth: 3, months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] },
    { name: "Installation Meeting", hostGroup: "English Constitution (EC) Lodges", hostName: "Royal Prince of Wales Lodge", location: "Alexandra Street", time: "06:00 PM", dayOfWeek: 3, weekOfMonth: 3, months: [12], isInstallation: true }, 
    { name: "Regular Meeting", hostGroup: "English Constitution (EC) Lodges", hostName: "Royal Connaught Lodge", location: "Alexandra Street", time: "07:00 PM", dayOfWeek: 3, weekOfMonth: 1, months: [2, 4, 5, 6, 7, 9, 10, 11, 12] },
    { name: "Installation Meeting", hostGroup: "English Constitution (EC) Lodges", hostName: "Royal Connaught Lodge", location: "Alexandra Street", time: "07:00 PM", dayOfWeek: 3, weekOfMonth: 1, months: [3], isInstallation: true }, 
    { name: "Regular Meeting", hostGroup: "English Constitution (EC) Lodges", hostName: "St Andrew Lodge", location: "Ruth Avenue", time: "07:00 PM", dayOfWeek: 1, weekOfMonth: 2, months: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] },
    { name: "Installation Meeting", hostGroup: "English Constitution (EC) Lodges", hostName: "St Andrew Lodge", location: "Ruth Avenue", time: "06:00 PM", dayOfWeek: 1, weekOfMonth: 2, months: [1], isInstallation: true }, 
    { name: "Regular Meeting", hostGroup: "English Constitution (EC) Lodges", hostName: "Naparima Lodge", location: "Ruth Avenue", time: "07:00 PM", dayOfWeek: 4, weekOfMonth: 3, months: [1, 3, 4, 5, 6, 7, 8, 9, 10, 11] },
    { name: "Regular Meeting", hostGroup: "English Constitution (EC) Lodges", hostName: "Naparima Lodge", location: "Ruth Avenue", time: "07:00 PM", dayOfWeek: 4, weekOfMonth: 2, months: [12] },
    { name: "Installation Meeting", hostGroup: "English Constitution (EC) Lodges", hostName: "Naparima Lodge", location: "Ruth Avenue", time: "06:00 PM", dayOfWeek: 4, weekOfMonth: 3, months: [2], isInstallation: true }, 
    { name: "Regular Meeting", hostGroup: "English Constitution (EC) Lodges", hostName: "T&T Masters Lodge", location: "Alexandra Street", time: "07:00 PM", dayOfWeek: 4, weekOfMonth: 2, months: [5] },
    { name: "Regular Meeting", hostGroup: "English Constitution (EC) Lodges", hostName: "T&T Masters Lodge", location: "Alexandra Street", time: "12:00 PM", dayOfWeek: 4, weekOfMonth: 2, months: [8, 11] },
    { name: "Installation Meeting", hostGroup: "English Constitution (EC) Lodges", hostName: "T&T Masters Lodge", location: "Alexandra Street", time: "06:00 PM", dayOfWeek: 4, weekOfMonth: 2, months: [2], isInstallation: true }, 
    { name: "Regular Meeting", hostGroup: "English Constitution (EC) Lodges", hostName: "Daniel Hart Lodge", location: "Alexandra Street", time: "07:00 PM", dayOfWeek: 3, weekOfMonth: 4, months: [1, 2, 3, 5, 6, 7, 9, 10, 11] },
    { name: "Installation Meeting", hostGroup: "English Constitution (EC) Lodges", hostName: "Daniel Hart Lodge", location: "Alexandra Street", time: "06:00 PM", dayOfWeek: 3, weekOfMonth: 4, months: [4], isInstallation: true }, 
    { name: "Regular Meeting", hostGroup: "English Constitution (EC) Lodges", hostName: "Arthur Emlyn Lodge", location: "Alexandra Street", time: "07:00 PM", dayOfWeek: 4, weekOfMonth: 1, months: [2, 5, 6, 7, 11] },
    { name: "Regular Meeting", hostGroup: "English Constitution (EC) Lodges", hostName: "Arthur Emlyn Lodge", location: "Alexandra Street", time: "07:00 PM", dayOfWeek: 2, weekOfMonth: 1, months: [3, 9, 10] },
    { name: "Installation Meeting", hostGroup: "English Constitution (EC) Lodges", hostName: "Arthur Emlyn Lodge", location: "Alexandra Street", time: "06:00 PM", dayOfWeek: 2, weekOfMonth: 1, months: [4], isInstallation: true }, 
    
    // =================================================================
    // >>> PRINCE HALL LODGES RULES <<<
    // =================================================================
    { name: "Regular Meeting", hostGroup: "Prince Hall Lodges", hostName: "Alpha Lodge", location: "Pembroke Street", time: "07:30 PM", dayOfWeek: 3, weekOfMonth: 2, months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12] },
    { name: "Regular Meeting", hostGroup: "Prince Hall Lodges", hostName: "Alpha Lodge", location: "Pembroke Street", time: "07:30 PM", dayOfWeek: 3, weekOfMonth: 4, months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] },
    { name: "Installation Meeting", hostGroup: "Prince Hall Lodges", hostName: "Alpha Lodge", location: "Pembroke Street", time: "06:30 PM", dayOfWeek: 3, weekOfMonth: 2, months: [10], isInstallation: true }, 
    { name: "Regular Meeting", hostGroup: "Prince Hall Lodges", hostName: "Cosmopolitan Lodge", location: "Ruth Avenue", time: "07:30 PM", dayOfWeek: 4, weekOfMonth: 2, months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12] },
    { name: "Installation Meeting", hostGroup: "Prince Hall Lodges", hostName: "Cosmopolitan Lodge", location: "Ruth Avenue", time: "06:30 PM", dayOfWeek: 4, weekOfMonth: 2, months: [10], isInstallation: true }, 
    { name: "Regular Meeting", hostGroup: "Prince Hall Lodges", hostName: "Dan Ruben Lodge", location: "Alexandra Street", time: "07:30 PM", dayOfWeek: 3, weekOfMonth: 1, months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] },
    { name: "Regular Meeting", hostGroup: "Prince Hall Lodges", hostName: "Dan Ruben Lodge", location: "Alexandra Street", time: "07:30 PM", dayOfWeek: 3, weekOfMonth: 3, months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 11] },
    { name: "Installation Meeting", hostGroup: "Prince Hall Lodges", hostName: "Dan Ruben Lodge", location: "Alexandra Street", time: "06:30 PM", dayOfWeek: 3, weekOfMonth: 3, months: [10], isInstallation: true }, 
    
    // =================================================================
    // >>> ROYAL ARCH CHAPTER (RAC) RULES <<<
    // =================================================================
    { name: "Quarterly Convocations", hostGroup: "Royal Arch Chapter (RAC)", hostName: "District Grand Royal Arch Chapter of Trinidad and Tobago SC", location: "Herbert Street", time: "07:00 PM", dayOfWeek: 5, weekOfMonth: 1, months: [2, 5, 11] }, 
    { name: "Quarterly Convocations", hostGroup: "Royal Arch Chapter (RAC)", hostName: "District Grand Royal Arch Chapter of Trinidad and Tobago SC", location: "Herbert Street", time: "06:00 PM", dayOfWeek: 5, weekOfMonth: 1, months: [8] }, 
];

// =================================================================
// 2. Global State and Utility Functions
// =================================================================

let currentDate = new Date();
const matrixBody = document.getElementById('scheduling-matrix');
const monthYearDisplay = document.getElementById('month-year');
const legendContainer = document.getElementById('legend-container');
const messageArea = document.getElementById('message-area');
const form = document.getElementById('add-event-form');
const locationSelect = document.getElementById('eventLocation');
const hostSelect = document.getElementById('eventHostGroup');
const individualHostSelect = document.getElementById('individualHost');
const accessGate = document.getElementById('access-gate');
const accessForm = document.getElementById('access-form');
const eventFormWrapper = document.getElementById('event-form-wrapper');
const accessMessage = document.getElementById('access-message');
const locationFilter = document.getElementById('locationFilter');
const hostGroupFilter = document.getElementById('hostGroupFilter');

/**
 * Saves the current state of eventData to the browser's Local Storage.
 */
function saveEventsToLocalStorage() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(eventData));
    } catch (e) {
        console.error("Error saving to Local Storage:", e);
    }
}

/**
 * Loads event data from Local Storage, if it exists.
 */
function loadEventsFromLocalStorage() {
    try {
        const storedData = localStorage.getItem(STORAGE_KEY);
        if (storedData) {
            return JSON.parse(storedData);
        }
    } catch (e) {
        console.error("Error loading from Local Storage:", e);
    }
    return [];
}

/**
 * Checks if a given date (YYYY-MM-DD string) is a public holiday.
 */
function getHolidayName(dateString) {
    return PUBLIC_HOLIDAYS_MAP[dateString] || null;
}

/**
 * Generates the legend showing host groups and their assigned colors.
 */
function renderLegend() {
    legendContainer.innerHTML = ''; 
    for (const hostGroup in HOST_COLORS) {
        const color = HOST_COLORS[hostGroup];
        const item = document.createElement('div');
        item.classList.add('legend-item');
        item.innerHTML = `
            <div class="legend-color-box" style="background-color: ${color};"></div>
            ${hostGroup}
        `;
        legendContainer.appendChild(item);
    }
    
    // Add Holiday Legend
    const holidayItem = document.createElement('div');
    holidayItem.classList.add('legend-item');
    holidayItem.innerHTML = `
        <div class="legend-color-box" style="background-color: #495057; border: 1px solid #fff;"></div>
        Public Holiday
    `;
    legendContainer.appendChild(holidayItem);
}

/**
 * Formats a Date object into YYYY-MM-DD string.
 */
function formatDate(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
}

/**
 * Creates an event HTML element with color coding and a delete button.
 */
function createEventElement(event) {
    const isHoliday = event.hostName === "Public Holiday";
    const color = isHoliday ? '#343a40' : (HOST_COLORS[event.hostGroup] || '#6c757d');
    
    const titleText = isHoliday 
        ? event.name 
        : `${event.name}\nHost: ${event.hostName}\nTime: ${event.time}\nLocation: ${event.location}`;
    
    const isInstallation = event.isInstallation || false;
    const eventClasses = isInstallation ? 'event-item installation-event' : 'event-item';
    
    const deleteBtn = !eventFormWrapper.classList.contains('hidden') && !isHoliday ? 
        `<span class="delete-event-btn" data-event-id="${event.id}" onclick="deleteEvent(${event.id})">❌</span>` : '';
    
    return `<div class="${eventClasses}" 
                 style="background-color: ${color};" 
                 title="${titleText}">
                ${event.time !== "All Day" ? event.time + " - " : ''}${event.name} 
                ${deleteBtn}
            </div>`;
}

function deleteEvent(eventId) {
    if (!confirm("Are you sure you want to delete this event? This action cannot be undone.")) {
        return; 
    }
    const eventIndex = eventData.findIndex(e => e.id === eventId);
    if (eventIndex !== -1) {
        eventData.splice(eventIndex, 1);
        saveEventsToLocalStorage(); 
        displayMessage(`Event deleted successfully!`, 'success');
        renderMatrix();
    } else {
        displayMessage("Error: Could not find event to delete.", 'error');
    }
}

// =================================================================
// 3. Main Logic: Event Generation and Matrix Rendering
// =================================================================

/**
 * Generates all events from 2025 to 2030 based on the SCHEDULE_RULES and PUBLIC_HOLIDAYS_MAP.
 */
function generateScheduledEvents() {
    const generatedEvents = [];
    let currentId = 1;

    // Start from 2025 to include the current month
    for (let year = 2025; year <= 2030; year++) {
        
        // 1. Generate Public Holiday Events
        for (const dateString in PUBLIC_HOLIDAYS_MAP) {
            if (dateString.startsWith(String(year))) {
                generatedEvents.push({
                    id: Date.now() + currentId++,
                    name: PUBLIC_HOLIDAYS_MAP[dateString],
                    date: dateString,
                    time: "All Day",
                    location: "N/A", 
                    hostGroup: "Public Holiday", 
                    hostName: "Public Holiday",
                    isInstallation: false
                });
            }
        }
        
        // 2. Generate Scheduled Host Events
        try {
            SCHEDULE_RULES.forEach(rule => {
                // Logic for Fixed Date Rules
                if (rule.fixedDate) {
                    const [monthStr, dayStr] = rule.fixedDate.split('-');
                    const monthIndex = parseInt(monthStr) - 1; 
                    const day = parseInt(dayStr);
                    const finalDate = new Date(year, monthIndex, day);
                    
                    if (finalDate.getFullYear() === year && finalDate.getMonth() === monthIndex) {
                         generatedEvents.push({
                            id: Date.now() + currentId++,
                            name: rule.name,
                            date: formatDate(finalDate),
                            time: rule.time,
                            location: rule.location,
                            hostGroup: rule.hostGroup,
                            hostName: rule.hostName,
                            isInstallation: rule.isInstallation || false
                        });
                    }
                    return; 
                }
                
                // Regular Nth Day of Month logic
                if (rule.dayOfWeek !== undefined) {
                    rule.months.forEach(month => {
                        const monthIndex = month - 1; 
                        const firstOfMonth = new Date(year, monthIndex, 1);
                        const dayOfWeekToFind = rule.dayOfWeek; 
                        let targetDate = new Date(firstOfMonth);
                        
                        // Find the first occurrence of the dayOfWeek in the month
                        while (targetDate.getDay() !== dayOfWeekToFind) {
                            targetDate.setDate(targetDate.getDate() + 1);
                        }

                        // Calculate the date for the Nth week
                        let dayOfMonth = targetDate.getDate() + (rule.weekOfMonth - 1) * 7;
                        let finalDate = new Date(year, monthIndex, dayOfMonth);

                        // Check if the calculated date rolled over into the next month
                        if (finalDate.getMonth() === monthIndex) {
                            generatedEvents.push({
                                id: Date.now() + currentId++,
                                name: rule.name,
                                date: formatDate(finalDate),
                                time: rule.time,
                                location: rule.location,
                                hostGroup: rule.hostGroup,
                                hostName: rule.hostName,
                                isInstallation: rule.isInstallation || false 
                            });
                        }
                    });
                }
            });
        } catch (e) {
            console.error("A critical error occurred during rule-based event generation:", e);
            // Non-critical events are still returned, but the user must be notified.
        }
    }
    return generatedEvents;
}

/**
 * Renders the scheduling matrix for the current month.
 */
function renderMatrix() {
    matrixBody.innerHTML = '';
    const month = currentDate.getMonth();
    const year = currentDate.getFullYear();
    monthYearDisplay.textContent = new Date(year, month).toLocaleString('en-us', { month: 'long', year: 'numeric' });

    const currentLocFilter = locationFilter.value;
    const currentGroupFilter = hostGroupFilter.value;
    
    // Filter events based on the current matrix month and user filter selections
    const filteredEvents = eventData.filter(event => {
        const eventDate = new Date(event.date);
        const isCurrentMonth = eventDate.getFullYear() === year && eventDate.getMonth() === month;

        if (!isCurrentMonth) return false;

        if (event.hostName === "Public Holiday") return true; 
        
        const matchesLocation = currentLocFilter === 'all' || event.location === currentLocFilter;
        const matchesGroup = currentGroupFilter === 'all' || event.hostGroup === currentGroupFilter;
        return matchesLocation && matchesGroup;
    });

    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    let headerHtml = '<thead><tr><th class="date-header">Date</th>';
    LOCATIONS.forEach(location => {
        headerHtml += `<th>${location}</th>`;
    });
    headerHtml += '</tr></thead>';
    
    const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    let bodyHtml = '<tbody>';

    for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(year, month, day);
        const formattedDate = formatDate(date);
        const dayOfWeekIndex = date.getDay();
        const dayLabel = daysOfWeek[dayOfWeekIndex];
        const holidayName = getHolidayName(formattedDate);
        
        let rowClass = '';
        if (holidayName) {
            rowClass = 'public-holiday-row';
        } else if (dayOfWeekIndex === 0) {
            rowClass = 'sunday-row';
        }

        bodyHtml += `<tr class="${rowClass}">`;
        
        const dateCellContent = `${dayLabel} ${day}` + (holidayName ? `<br>(${holidayName})` : '');
        bodyHtml += `<td>${dateCellContent}</td>`;

        LOCATIONS.forEach(location => {
            const events = filteredEvents.filter(e => 
                e.date === formattedDate && 
                e.location === location && 
                e.hostName !== "Public Holiday"
            );

            let cellContent = '';
            
            if (events.length > 0) {
                // Sort installations first
                events.sort((a, b) => (b.isInstallation ? 1 : 0) - (a.isInstallation ? 1 : 0)); 
                events.forEach(event => {
                    cellContent += createEventElement(event);
                });

                if (events.length > 1) {
                    const uniqueHosts = new Set(events.map(e => e.hostGroup)).size;
                    if (uniqueHosts > 1) {
                        cellContent += '<div class="conflict">🚨 Conflict! (Multiple Hosts)</div>';
                    } else {
                        cellContent += '<div class="conflict" style="background-color: #ffe0f2; color: #a94442;">⚠️ Internal Conflict!</div>';
                    }
                }
            } else if (holidayName) {
                cellContent = `<div style="font-size: 0.8em; font-weight: bold; color: #fff;">NO MEETING (PH)</div>`;
            }

            bodyHtml += `<td>${cellContent}</td>`;
        });
        bodyHtml += '</tr>';
    }
    bodyHtml += '</tbody>';
    matrixBody.innerHTML = headerHtml + bodyHtml;
}

function filterMatrix() {
    renderMatrix();
}

// =================================================================
// 4. Admin & Form Handling
// =================================================================

function handleFormSubmit(e) {
    e.preventDefault();
    
    const newEvent = {
        id: Date.now(),
        name: document.getElementById('eventName').value,
        date: document.getElementById('eventDate').value, 
        time: document.getElementById('eventTime').value,
        location: locationSelect.value,
        hostGroup: hostSelect.value,
        hostName: individualHostSelect.value,
        isInstallation: false // Manual events are typically not installations unless specified
    };
    
    // Simple validation
    if (!newEvent.name || !newEvent.date || !newEvent.time || !newEvent.location || !newEvent.hostName) {
        displayMessage('Please fill in all event fields.', 'error');
        return;
    }

    eventData.push(newEvent);
    saveEventsToLocalStorage();
    displayMessage('Event added successfully! Reloading matrix...', 'success');
    form.reset();
    populateIndividualHosts(); // Reset dropdown
    renderMatrix(); 
}

// =================================================================
// 5. Navigation & Initialization
// =================================================================

function prevMonth() {
    currentDate.setMonth(currentDate.getMonth() - 1);
    renderMatrix();
}

function nextMonth() {
    currentDate.setMonth(currentDate.getMonth() + 1);
    renderMatrix();
}

function populateFormOptions() {
    locationSelect.innerHTML = '<option value="" disabled selected>-- Select Location --</option>';
    locationFilter.innerHTML = '<option value="all">-- Show All Locations --</option>'; 
    LOCATIONS.forEach(location => {
        const formOption = document.createElement('option');
        formOption.value = location;
        formOption.textContent = location;
        locationSelect.appendChild(formOption);
        const filterOption = formOption.cloneNode(true);
        locationFilter.appendChild(filterOption);
    });

    hostSelect.innerHTML = '<option value="" disabled selected>-- Select Host Group --</option>';
    hostGroupFilter.innerHTML = '<option value="all">-- Show All Host Groups --</option>'; 
    for (const hostGroup in HOST_COLORS) {
        const formOption = document.createElement('option');
        formOption.value = hostGroup;
        formOption.textContent = hostGroup;
        hostSelect.appendChild(formOption);
        const filterOption = formOption.cloneNode(true);
        hostGroupFilter.appendChild(filterOption);
    }
}

function populateIndividualHosts() {
    const selectedGroup = hostSelect.value;
    individualHostSelect.innerHTML = ''; 
    if (selectedGroup) {
        individualHostSelect.disabled = false;
        const placeholder = document.createElement('option');
        placeholder.value = "";
        placeholder.textContent = "-- Select Specific Host --";
        placeholder.disabled = true;
        placeholder.selected = true;
        individualHostSelect.appendChild(placeholder);
        const hosts = HOST_GROUP_MAPPING[selectedGroup] || [];
        hosts.forEach(host => {
            const option = document.createElement('option');
            option.value = host;
            option.textContent = host;
            individualHostSelect.appendChild(option);
        });
    } else {
        individualHostSelect.disabled = true;
        individualHostSelect.innerHTML = '<option value="">-- Select Host Group First --</option>';
    }
}

function displayMessage(message, type, element = messageArea) {
    element.textContent = message;
    element.className = `message-area ${type}`;
    setTimeout(() => {
        element.textContent = '';
        element.className = 'message-area';
    }, 4000);
}

function handleAccessSubmit(e) {
    e.preventDefault();
    const inputPassword = document.getElementById('admin-password').value;
    if (inputPassword === ADMIN_PASSWORD) {
        accessGate.classList.add('hidden');
        eventFormWrapper.classList.remove('hidden');
        displayMessage("Access granted! You can now add and delete events.", 'success', accessMessage);
        renderMatrix(); 
    } else {
        document.getElementById('admin-password').value = '';
        displayMessage("Incorrect password. Access denied.", 'error', accessMessage);
    }
}

let eventData = loadEventsFromLocalStorage();
if (eventData.length === 0) {
    eventData = generateScheduledEvents();
    saveEventsToLocalStorage();
}

function initialize() {
    document.getElementById('prev-btn').addEventListener('click', prevMonth);
    document.getElementById('next-btn').addEventListener('click', nextMonth);
    form.addEventListener('submit', handleFormSubmit);
    accessForm.addEventListener('submit', handleAccessSubmit); 
    hostSelect.addEventListener('change', populateIndividualHosts);
    locationFilter.addEventListener('change', filterMatrix);
    hostGroupFilter.addEventListener('change', filterMatrix);
    populateFormOptions();
    renderLegend();
    renderMatrix();
}

initialize();