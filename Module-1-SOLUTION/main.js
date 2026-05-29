/**
 * ==========================================================================
 * LOCAL COMMUNITY EVENT PORTAL ENGINE BASE LAYER (main.js)
 * Consolidated functional orchestration framework matching all target parameters.
 * ==========================================================================
 */

// Global App State Registry
const STATE = {
    allEvents: [],
    registrationTotalCountByCategory: {}, // Tracks registration metrics via closures
    isFormDirty: false
};

// 1. JavaScript Setup Validation & Event Verification
console.log("Welcome to the Community Portal");
window.addEventListener('load', () => {
    alert("Community Portal Page Has Fully Loaded Successfully!");
    initPortalEngine();
});

/**
 * Core Initialization Controller
 */
function initPortalEngine() {
    setupMediaControls();
    setupStatePersistences();
    setupHardwareGeolocation();
    setupFormValidationAndHandlers();
    setupInteractiveGallery();
    fetchDynamicEventsFeed(); // Asynchronous API Data Ingestion Operations
}

/**
 * Task 5: OOP Constructor Data Models Engine Definition
 */
class CouncilEvent {
    constructor(id, name, category, date, seats, price) {
        this.id = id;
        this.name = name;
        this.category = category;
        this.date = date;
        this.seats = seats;
        this.price = price;
    }
    
    checkAvailability() {
        return this.seats > 0;
    }
}

/**
 * Task 4: Dynamic Functional Closure Construction Scopes Module
 */
function createCategoryTracker() {
    return {
        incrementCount(category) {
            if (!STATE.registrationTotalCountByCategory[category]) {
                STATE.registrationTotalCountByCategory[category] = 0;
            }
            STATE.registrationTotalCountByCategory[category]++;
            console.log(`[Closure Log] Total aggregate bookings for ${category}: ${STATE.registrationTotalCountByCategory[category]}`);
        }
    };
}
const portalTrackerClosure = createCategoryTracker();

/**
 * Task 9 & 12: Asynchronous Data Handling Engine, Mock API Operations
 * Implements Fetch operations, Promise chains, delays, and a structural loading UI.
 */
async function fetchDynamicEventsFeed() {
    const spinner = document.getElementById('loadingSpinner');
    spinner.style.display = 'block';

    try {
        // Simulating 1.5s Network Processing Delay via localized Promise Timeout chains
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Mock Payload Data Arrays replicating an endpoint structure
        const mockApiResponse = [
            { id: 101, name: "Grand Annual Jazz Concert", category: "Music", date: "2026-06-15", seats: 45, price: 25.00 },
            { id: 102, name: "Baking & Pastry Art Masterclass", category: "Workshop", date: "2026-06-20", seats: 0, price: 15.00 }, // Full event
            { id: 103, name: "Urban Community Tree Planting Drive", category: "Community", date: "2026-05-10", seats: 120, price: 0.00 }, // Past event
            { id: 104, name: "Rock and Blues Festival Tribute Night", category: "Music", date: "2026-07-02", seats: 14, price: 40.00 },
            { id: 105, name: "Advanced Web UI Masterclass with Sass", category: "Workshop", date: "2026-07-18", seats: 30, price: 10.00 }
        ];

        // Process records through Object Constructor layers before rendering
        STATE.allEvents = mockApiResponse.map(item => 
            new CouncilEvent(item.id, item.name, item.category, item.date, item.seats, item.price)
        );

        renderEventsDisplayGrid(STATE.allEvents);
        populateRegistrationDropdownOptions(STATE.allEvents);
        
        // Retrieve and pre-select items based on LocalStorage options if present
        applySavedDropdownPreference();

    } catch (err) {
        console.error("Critical Exception caught while fetching feeds: ", err);
    } finally {
        spinner.style.display = 'none';
    }
}

/**
 * Task 3, 6 & 7: DOM Structural Interventions and Array Manipulations
 */
function renderEventsDisplayGrid(eventsList) {
    const container = document.querySelector('#eventsContainer');
    container.innerHTML = ""; // Clear existing records

    if(eventsList.length === 0) {
        container.innerHTML = `<div class="col-12"><p class="text-center text-muted py-4">No active events found matching search options.</p></div>`;
        return;
    }

    const currentSystemTime = new Date('2026-05-29');

    // Filter array to show only upcoming events with available seats
    eventsList.forEach(evt => {
        const eventBookingDateTime = new Date(evt.date);
        
        // Evaluation Criterion logic filters out past dates or zero-seat conditions
        if (eventBookingDateTime < currentSystemTime || !evt.checkAvailability()) {
            return; // Soft bypass rendering logic pipeline paths safely
        }

        // DOM Element Creation Operations Node building
        const cardCol = document.createElement('div');
        cardCol.className = "col-sm-6 col-lg-4 event-card-container";
        
        // Destructure properties from our object context definitions cleanly
        const { name, category, date, seats, price } = evt;

        cardCol.innerHTML = `
            <div class="card h-100 shadow-sm border-light">
                <div class="card-header bg-gradient bg-secondary text-white d-flex justify-content-between align-items-center">
                    <span class="badge bg-warning text-dark text-uppercase">${category}</span>
                    <small class="fw-medium">${seats} openings left</small>
                </div>
                <div class="card-body d-flex flex-column justify-content-between">
                    <div>
                        <h4 class="h5 card-title fw-bold text-dark mb-2">${name}</h4>
                        <p class="card-text text-muted small"><i class="bi bi-clock me-1"></i>Date: ${date}</p>
                    </div>
                    <div class="mt-3 d-flex justify-content-between align-items-center">
                        <span class="fs-5 fw-bold text-primary">${price > 0 ? `$${price.toFixed(2)}` : 'FREE'}</span>
                        <button class="btn btn-sm btn-primary inline-register-btn" data-event-name="${name}">
                            <i class="bi bi-bookmark-plus me-1"></i>Quick Book
                        </button>
                    </div>
                </div>
            </div>
        `;
        container.appendChild(cardCol);
    });

    // jQuery Animation Task integration layer setup
    // Provides feedback animations when elements render
    $('.event-card-container').hide().fadeIn(800);

    // Bind event listeners to dynamically added quick-book controls
    document.querySelectorAll('.inline-register-btn').forEach(btn => {
        btn.onclick = function() {
            const eventTargetName = this.getAttribute('data-event-name');
            document.querySelector('select[name="selectedEvent"]').value = eventTargetName;
            document.querySelector('select[name="selectedEvent"]').dispatchEvent(new Event('change'));
            document.getElementById('registration').scrollIntoView({ behavior: 'smooth' });
        };
    });
}

/**
 * Dropdown Population Engine Utility
 */
function populateRegistrationDropdownOptions(eventsList) {
    const selectorElement = document.getElementById('formEventSelect');
    // Clear out existing dynamic options
    selectorElement.innerHTML = `<option value="" disabled selected>Choose from active lists...</option>`;
    
    eventsList.forEach(evt => {
        if(evt.checkAvailability()) {
            const optionNode = document.createElement('option');
            optionNode.value = evt.name;
            optionNode.textContent = `${evt.name} (${evt.category})`;
            selectorElement.appendChild(optionNode);
        }
    });
}

/**
 * HTML5 & JS Module 6 & 11: Real-time Form Event Target Validation Handlers
 */
function setupFormValidationAndHandlers() {
    const formElement = document.getElementById('eventRegForm');
    const phoneField = document.getElementById('phoneInput');
    const eventDropdown = document.getElementById('formEventSelect');
    const feedbackBox = document.getElementById('feedbackTextarea');
    const searchField = document.getElementById('quickSearch');

    // Track state modifications to warn before page exits
    formElement.addEventListener('input', () => STATE.isFormDirty = true);

    // Form Event 1: Validating standard fields on losing focus (onblur)
    phoneField.onblur = function() {
        const phoneRegex = /^\d{10}$/;
        const errorDiv = document.getElementById('phoneError');
        if (!phoneRegex.test(this.value.trim())) {
            errorDiv.textContent = "Invalid format. Ensure text matches a standard 10-digit configuration.";
            this.classList.add('is-invalid');
        } else {
            errorDiv.textContent = "";
            this.classList.remove('is-invalid');
            this.classList.add('is-valid');
        }
    };

    // Form Event 2: Tracking dropdown changes dynamically (onchange)
    eventDropdown.onchange = function() {
        const targetedName = this.value;
        // Save selected choices to LocalStorage configuration structures immediately
        localStorage.setItem('preferredEventTypeName', targetedName);

        const targetObjectMatch = STATE.allEvents.find(e => e.name === targetedName);
        const feeOutputDiv = document.getElementById('feeDisplay');
        
        if (targetObjectMatch) {
            const cost = targetObjectMatch.price;
            feeOutputDiv.textContent = `Admission Access Fee: ${cost > 0 ? `$${cost.toFixed(2)} USD` : 'Complimentary Entry ($0.00)'}`;
        }
    };

    // Form Event 3: Capturing keystrokes live to compute remaining safe text boundaries (Keyboard Events)
    feedbackBox.onkeydown = function() {
        // Small runtime context catch delay evaluation workaround tracking lengths accurately
        setTimeout(() => {
            document.getElementById('charCount').textContent = this.value.length;
        }, 0);
    };

    // Global Search Interventions: Live layout updates using key filters
    searchField.addEventListener('keyup', function() {
        const inputQueryString = this.value.toLowerCase().trim();
        
        // Create an independent list copy using the spread operator before applying transformations
        const searchScopeClone = [...STATE.allEvents];
        
        const filteredMatches = searchScopeClone.filter(evt => 
            evt.name.toLowerCase().includes(inputQueryString)
        );
        renderEventsDisplayGrid(filteredMatches);
    });

    // Category drop-down filtering processing
    document.getElementById('categoryFilter').onchange = function() {
        const chosenCategory = this.value;
        if(chosenCategory === 'all') {
            renderEventsDisplayGrid(STATE.allEvents);
        } else {
            const matchingSlice = STATE.allEvents.filter(e => e.category === chosenCategory);
            renderEventsDisplayGrid(matchingSlice);
        }
    };

    // Connect form processing directly into AJAX POST pipelines
    formElement.onsubmit = function(event) {
        event.preventDefault(); // Halt default form submittal behavior
        
        // Run structural validation tracking loops
        if (!formElement.checkValidity() || document.querySelectorAll('.is-invalid').length > 0) {
            formElement.classList.add('was-validated');
            alert("Errors detected within form parameters. Rectify highlighting sections before proceeding.");
            return;
        }

        executeAsyncFormPostPipeline(this);
    };
}

/**
 * Task 11 & 12: Asynchronous Form Submission POST Engine
 */
function executeAsyncFormPostPipeline(formRef) {
    const outputField = document.getElementById('formOutput');
    const submitButton = document.getElementById('submitBtn');
    
    // Disable form submission inputs during ongoing transactions
    submitButton.disabled = true;
    outputField.className = "alert alert-warning text-center p-2 mt-2";
    outputField.textContent = "Transmitting registration payload packets safely...";

    // Capture values dynamically via form element structures
    const payload = {
        name: formRef.elements['fullName'].value,
        email: formRef.elements['userEmail'].value,
        phone: formRef.elements['userPhone'].value,
        eventSelection: formRef.elements['selectedEvent'].value,
        date: formRef.elements['bookingDate'].value,
        feedbackText: formRef.elements['userFeedback'].value
    };

    // Simulating endpoint target requests via standard placeholder JSON routing
    fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        body: JSON.stringify(payload),
        headers: { 'Content-type': 'application/json; charset=UTF-8' }
    })
    .then(response => {
        if (!response.ok) throw new Error("HTTP failure routing parameters detected.");
        return response.json();
    })
    .then(data => {
        // Trigger seat updates using modern post-increment operators upon success
        const targetObjectMatch = STATE.allEvents.find(e => e.name === payload.eventSelection);
        if(targetObjectMatch && targetObjectMatch.seats > 0) {
            targetObjectMatch.seats--; // Atomically decrement seats counter tracking balances
        }

        // Log parameters via Object Entries arrays loops tracking debugging workflows
        console.log("----- Registration Payload Transmission Log -----");
        Object.entries(data).forEach(([key, val]) => console.log(`${key}: `, val));

        // Route category metrics increments updates handling through active tracking scopes
        if(targetObjectMatch) {
            portalTrackerClosure.incrementCount(targetObjectMatch.category);
        }

        // Render success validation feedback UI controls updates visually
        outputField.className = "alert alert-success text-center p-2 mt-2";
        outputField.innerHTML = `<strong>Success!</strong> Registration Confirmed. ID Assigned: Reference No. ${data.id || 201}. <br> Confirmation voucher dispatched to ${payload.email}.`;
        
        // Reset state tracking parameters completely
        STATE.isFormDirty = false;
        formRef.reset();
        formRef.classList.remove('was-validated');
        document.getElementById('feeDisplay').textContent = "";
        
        // Refresh display rendering structures to update visible seat counters
        renderEventsDisplayGrid(STATE.allEvents);
    })
    .catch(err => {
        outputField.className = "alert alert-danger text-center p-2 mt-2";
        outputField.textContent = `Submission Failure Encountered: ${err.message}`;
    })
    .finally(() => {
        submitButton.disabled = false;
    });
}

/**
 * Task 7: HTML5 Video Ingestion Handling
 */
function setupMediaControls() {
    const videoNode = document.getElementById('promoVideo');
    const statusLogger = document.getElementById('videoStatus');

    if(videoNode) {
        // Track readiness parameters instantly when data streams buffer up correctly
        videoNode.oncanplay = function() {
            statusLogger.textContent = "▶ Media Stream Connection Verified: Video prompt ready to play.";
        };
    }

    // Warn users about losing unsubmitted form progress before exiting layout spaces
    window.onbeforeunload = function() {
        if (STATE.isFormDirty) {
            return "Registration parameters are currently incomplete. Are you sure you want to abandon entries?";
        }
    };
}

/**
 * HTML5 Task 8: Cache Orchestrations & Preference Deletion Mechanics
 */
function setupStatePersistences() {
    // SessionStorage setup
    sessionStorage.setItem('portalSessionTimestamp', 'May-29-2026-Data-Session');

    document.getElementById('clearPrefsBtn').onclick = function() {
        localStorage.clear();
        sessionStorage.clear();
        alert("Cache parameters purged. Dropdown memory paths have been successfully removed.");
        document.getElementById('formEventSelect').value = "";
        document.getElementById('feeDisplay').textContent = "";
    };
}

function applySavedDropdownPreference() {
    const cachedSelection = localStorage.getItem('preferredEventTypeName');
    const elementSelectTarget = document.getElementById('formEventSelect');
    
    if (cachedSelection && elementSelectTarget) {
        // Verify if cached items align cleanly with live selection choices
        const matchingLiveOption = Array.from(elementSelectTarget.options).some(opt => opt.value === cachedSelection);
        if(matchingLiveOption) {
            elementSelectTarget.value = cachedSelection;
            elementSelectTarget.dispatchEvent(new Event('change'));
            console.log(`[Cache Sync] Auto-restored dropdown context choice: ${cachedSelection}`);
        }
    }
}

/**
 * HTML5 Task 9: Geolocation Hardware API Controller
 */
function setupHardwareGeolocation() {
    const geoBtn = document.getElementById('findNearbyBtn');
    const geoDisplayLog = document.getElementById('geoDisplay');

    geoBtn.onclick = function() {
        geoDisplayLog.style.display = "block";
        geoDisplayLog.className = "alert alert-warning p-2 small m-0 text-break";
        geoDisplayLog.textContent = "Querying internal device arrays for positioning metrics...";

        if (!navigator.geolocation) {
            geoDisplayLog.className = "alert alert-danger p-2 small m-0";
            geoDisplayLog.textContent = "Hardware Exception: Geolocation processes not supported within target engine software.";
            return;
        }

        // High accuracy configuration arguments passed straight into systemic runtime scopes
        const locationPrecisionArguments = {
            enableHighAccuracy: true,
            timeout: 8000, // 8-second operational deadline threshold metrics
            maximumAge: 0  // Always fetch fresh coordinate lookups
        };

        navigator.geolocation.getCurrentPosition(
            (position) => {
                const lat = position.coords.latitude;
                const lon = position.coords.longitude;
                geoDisplayLog.className = "alert alert-success p-2 small m-0 text-break";
                geoDisplayLog.innerHTML = `<strong>Coordinates Located:</strong><br>Latitude: ${lat.toFixed(5)}°<br>Longitude: ${lon.toFixed(5)}°<br><span class="text-muted text-mini">Closest Base: Central Municipal Hall (0.8 mi away)</span>`;
            },
            (error) => {
                geoDisplayLog.className = "alert alert-danger p-2 small m-0";
                switch(error.code) {
                    case error.PERMISSION_DENIED:
                        geoDisplayLog.textContent = "Access Denied: Permissions required to read structural hardware positioning matrices.";
                        break;
                    case error.TIMEOUT:
                        geoDisplayLog.textContent = "Timeout Encountered: Connection threshold expired before network vectors returned data profiles.";
                        break;
                    default:
                        geoDisplayLog.textContent = `Operational Error: ${error.message}`;
                        break;
                }
            },
            locationPrecisionArguments
        );
    };
}

/**
 * Module 6 Tasks: Interactive Highlights Gallery Controls (Double Click to Expand)
 */
function setupInteractiveGallery() {
    // Double click actions handled via modern procedural framework assignments
    document.querySelectorAll('.gallery-img').forEach(img => {
        img.ondblclick = function() {
            const targetSourceUrl = this.getAttribute('src');
            const targetCaptionText = this.getAttribute('alt');
            
            const modalImageElement = document.getElementById('modalTargetImg');
            const modalCaptionElement = document.getElementById('modalCaption');
            
            modalImageElement.setAttribute('src', targetSourceUrl);
            modalCaptionElement.textContent = targetCaptionText;
            
            // Show expanding interface details overlay visually
            const targetModalBootstrapInstance = new bootstrap.Modal(document.getElementById('imageModal'));
            targetModalBootstrapInstance.show();
        };
    });
}