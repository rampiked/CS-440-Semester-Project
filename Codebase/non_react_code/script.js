// Divvy Bike Route Optimizer - Main JavaScript File

class DivvyRouteOptimizer {
    constructor() {
        this.currentUser = null;
        this.currentRoute = [];
        this.selectedStations = [];
        this.activeRoute = null;
        this.settings = {
            maxStations: 8,
            maxDistance: 25,
            avoidLeftTurns: true,
            realTimeUpdates: true
        };
        
        // Google Maps variables
        this.map = null;
        this.activeMap = null;
        this.markers = [];
        this.routePolyline = null;
        this.activeRoutePolyline = null;
        this.googleMapsAvailable = false;
        this.mapsInitialized = false;
        this.debugMode = false;
        
        this.initializeEventListeners();
        this.loadSettings();
    }

    initializeEventListeners() {
        // Login form
        document.getElementById('loginForm').addEventListener('submit', (e) => this.handleLogin(e));
        
        // Primary view buttons
        document.getElementById('generateRouteBtn').addEventListener('click', () => this.generateRoute());
        document.getElementById('clearRouteBtn').addEventListener('click', () => this.clearRoute());
        document.getElementById('startRouteBtn').addEventListener('click', () => this.startRoute());
        document.getElementById('settingsBtn').addEventListener('click', () => this.openSettings());
        document.getElementById('logoutBtn').addEventListener('click', () => this.logout());
        
        // Active mode buttons
        document.getElementById('nextStationBtn').addEventListener('click', () => this.nextStation());
        document.getElementById('completeRouteBtn').addEventListener('click', () => this.completeRoute());
        
        // Settings modal
        document.getElementById('closeSettingsBtn').addEventListener('click', () => this.closeSettings());
        document.getElementById('saveSettingsBtn').addEventListener('click', () => this.saveSettings());
        
        // Modal backdrop click
        document.getElementById('settingsModal').addEventListener('click', (e) => {
            if (e.target.id === 'settingsModal') {
                this.closeSettings();
            }
        });
        
        // Debug button
        document.getElementById('debugBtn').addEventListener('click', () => this.toggleDebugMode());
    }

    async handleLogin(e) {
        e.preventDefault();
        
        const employeeId = document.getElementById('employeeId').value;
        const password = document.getElementById('password').value;
        
        // Show loading state
        const loginBtn = document.querySelector('.login-btn');
        const btnText = loginBtn.querySelector('.btn-text');
        const spinner = loginBtn.querySelector('.loading-spinner');
        
        btnText.style.display = 'none';
        spinner.style.display = 'block';
        loginBtn.disabled = true;
        
        try {
            // Simulate API call
            await this.simulateLogin(employeeId, password);
            
            // Store user data
            this.currentUser = {
                id: employeeId,
                name: this.getDriverName(employeeId),
                color: this.getDriverColor(employeeId)
            };
            
            // Update UI
            document.getElementById('driverName').textContent = this.currentUser.name;
            
            // Switch to primary view
            console.log('Switching to primary view...');
            this.showPage('primaryView');
            
            // Initialize maps after login
            console.log('=== USER LOGIN COMPLETED ===');
            console.log('User logged in, initializing maps...');
            console.log('Google Maps available at login:', this.googleMapsAvailable);
            console.log('Window googleMapsLoaded:', window.googleMapsLoaded);
            console.log('Maps initialized:', this.mapsInitialized);
            
            // Check if Google Maps is available and initialize accordingly
            if (window.googleMapsReady) {
                console.log('Google Maps already loaded and ready, setting available flag and initializing');
                this.googleMapsAvailable = true;
                this.initializeMap();
            } else if (window.googleMapsLoaded) {
                console.log('Google Maps loaded but not ready, setting available flag and initializing');
                this.googleMapsAvailable = true;
                this.initializeMap();
            } else {
                console.log('Google Maps not yet loaded, will initialize when callback fires');
                this.initializeMap(); // This will use fallback mode
            }
            
        } catch (error) {
            alert('Login failed. Please check your credentials.');
        } finally {
            // Reset button state
            btnText.style.display = 'block';
            spinner.style.display = 'none';
            loginBtn.disabled = false;
        }
    }

    async simulateLogin(employeeId, password) {
        // Simulate network delay
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // Simple validation for demo
                if (employeeId && password) {
                    resolve();
                } else {
                    reject(new Error('Invalid credentials'));
                }
            }, 2000);
        });
    }

    getDriverName(employeeId) {
        // Use demo data if available
        if (typeof getDriverInfo === 'function') {
            return getDriverInfo(employeeId).name;
        }
        
        const names = {
            'EMP001': 'John Doe',
            'EMP002': 'Jane Smith',
            'EMP003': 'Mike Johnson',
            'EMP004': 'Sarah Wilson'
        };
        return names[employeeId] || 'Driver ' + employeeId;
    }

    getDriverColor(employeeId) {
        // Use demo data if available
        if (typeof getDriverInfo === 'function') {
            return getDriverInfo(employeeId).color;
        }
        
        const colors = {
            'EMP001': '#00a651',
            'EMP002': '#ff6b6b',
            'EMP003': '#4ecdc4',
            'EMP004': '#45b7d1'
        };
        return colors[employeeId] || '#00a651';
    }

    showPage(pageId) {
        // Hide all pages
        document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active');
        });
        
        // Show target page
        document.getElementById(pageId).classList.add('active');
        
        // Add animation
        document.getElementById(pageId).classList.add('fade-in');
        setTimeout(() => {
            document.getElementById(pageId).classList.remove('fade-in');
        }, 300);
    }

    initializeMap() {
        try {
            console.log('initializeMap() called');
            console.log('Google Maps available:', this.googleMapsAvailable);
            
            // Create sample Divvy stations
            console.log('Generating sample stations...');
            this.divvyStations = this.generateSampleStations();
            console.log('Generated stations:', this.divvyStations.length);
            
            // Initialize maps if Google Maps is available
            if (this.googleMapsAvailable) {
                console.log('Using Google Maps mode');
                this.initGoogleMap();
                this.renderStations();
            } else {
                console.log('Using fallback mode');
                // Use fallback mode
                this.initFallbackMap();
                this.renderFallbackStations();
            }
            
            this.mapsInitialized = true;
            console.log('Maps initialization completed');
        } catch (error) {
            console.error('Error in initializeMap:', error);
            this.mapsInitialized = true; // Prevent infinite loops
        }
    }

    initGoogleMap() {
        try {
            console.log('Initializing Google Map...');
            console.log('Map container element:', document.getElementById('map'));
            
            // Check if Google Maps is available
            if (typeof google === 'undefined' || typeof google.maps === 'undefined') {
                throw new Error('Google Maps API not loaded');
            }
            
            // Chicago coordinates
            const chicago = { lat: 41.8781, lng: -87.6298 };
            
            // Initialize the map
            this.map = new google.maps.Map(document.getElementById('map'), {
                zoom: 12,
                center: chicago,
                mapTypeId: 'satellite',
                mapTypeControl: true,
                mapTypeControlOptions: {
                    style: google.maps.MapTypeControlStyle.HORIZONTAL_BAR,
                    position: google.maps.ControlPosition.TOP_CENTER,
                },
                zoomControl: true,
                streetViewControl: false,
                fullscreenControl: true,
                styles: [
                    {
                        featureType: 'poi',
                        elementType: 'labels',
                        stylers: [{ visibility: 'off' }]
                    }
                ]
            });
            
            console.log('Google Map initialized successfully');
        } catch (error) {
            console.error('Error initializing Google Map:', error);
            this.googleMapsAvailable = false;
            this.initFallbackMap();
        }
    }

    generateSampleStations() {
        console.log('generateSampleStations() called');
        console.log('getRealisticStations function available:', typeof getRealisticStations === 'function');
        
        // Use realistic demo data if available, otherwise generate random stations
        if (typeof getRealisticStations === 'function') {
            console.log('Using realistic demo data');
            const stations = getRealisticStations();
            console.log('Got realistic stations:', stations.length);
            return stations;
        }
        
        const stations = [];
        const stationNames = [
            'Millennium Park', 'Navy Pier', 'Lincoln Park', 'Wrigley Field',
            'Grant Park', 'Museum Campus', 'Bucktown', 'Wicker Park',
            'River North', 'Gold Coast', 'Old Town', 'Lakeview',
            'West Loop', 'South Loop', 'Pilsen', 'Hyde Park'
        ];
        
        for (let i = 0; i < 16; i++) {
            stations.push({
                id: `station_${i + 1}`,
                name: stationNames[i],
                x: Math.random() * 80 + 10, // 10-90% of container width
                y: Math.random() * 80 + 10, // 10-90% of container height
                bikesAvailable: Math.floor(Math.random() * 15) + 1,
                needsService: Math.random() < 0.3,
                isReserved: false,
                reservedBy: null
            });
        }
        
        return stations;
    }

    renderStations() {
        try {
            console.log('Rendering stations on Google Map...');
            
            // Clear existing markers
            this.markers.forEach(marker => marker.setMap(null));
            this.markers = [];
            
            // Create markers for each station
            this.divvyStations.forEach(station => {
            // Use actual lat/lng coordinates if available, otherwise convert from x/y
            let lat, lng;
            if (station.lat && station.lng) {
                lat = station.lat;
                lng = station.lng;
            } else {
                // Fallback: convert percentage coordinates to lat/lng (approximate Chicago area)
                lat = 41.8781 + (station.y - 50) * 0.01;
                lng = -87.6298 + (station.x - 50) * 0.015;
            }
            
            const position = { lat, lng };
            
            // Determine marker color and icon
            let markerColor = '#00a651'; // Default green
            let markerIcon = '🚲';
            
            if (station.isReserved) {
                if (station.reservedBy === this.currentUser.id) {
                    markerColor = this.currentUser.color;
                    markerIcon = '🔴';
                } else {
                    markerColor = '#ffc107';
                    markerIcon = '🟡';
                }
            } else if (station.needsService) {
                markerColor = '#dc3545';
                markerIcon = '🔧';
            }
            
            // Create custom marker
            const marker = new google.maps.Marker({
                position: position,
                map: this.map,
                title: `${station.name}\n📍 ${station.address || 'Chicago, IL'}\n🚲 Bikes: ${station.bikesAvailable}/${station.capacity || 20}\n${station.needsService ? '🔧 Needs Service' : '✅ Operational'}\n🏷️ Type: ${station.type || 'classic'}`,
                icon: {
                    path: google.maps.SymbolPath.CIRCLE,
                    scale: 15,
                    fillColor: markerColor,
                    fillOpacity: 0.8,
                    strokeColor: '#ffffff',
                    strokeWeight: 3
                },
                label: {
                    text: markerIcon,
                    fontSize: '12px',
                    color: '#ffffff'
                }
            });
            
            // Add click handler
            marker.addListener('click', () => this.toggleStationSelection(station));
            
            // Store marker reference
            this.markers.push(marker);
        });
        
        console.log(`Successfully rendered ${this.markers.length} stations`);
        } catch (error) {
            console.error('Error rendering stations:', error);
            // Fallback to non-Google Maps rendering
            this.renderFallbackStations();
        }
    }

    toggleStationSelection(station) {
        if (station.isReserved && station.reservedBy !== this.currentUser.id) {
            return; // Can't select stations reserved by others
        }
        
        const node = document.getElementById(station.id);
        
        if (this.selectedStations.includes(station.id)) {
            // Deselect station
            this.selectedStations = this.selectedStations.filter(id => id !== station.id);
            node.classList.remove('selected');
            station.isReserved = false;
            station.reservedBy = null;
        } else {
            // Select station (if under limit)
            if (this.selectedStations.length < this.settings.maxStations) {
                this.selectedStations.push(station.id);
                node.classList.add('selected');
                station.isReserved = true;
                station.reservedBy = this.currentUser.id;
                node.style.backgroundColor = this.currentUser.color;
            } else {
                alert(`Maximum ${this.settings.maxStations} stations allowed per route.`);
            }
        }
        
        this.updateRouteInfo();
        this.updateStationList();
    }

    updateRouteInfo() {
        const selectedStations = this.divvyStations.filter(station => 
            this.selectedStations.includes(station.id)
        );
        
        document.getElementById('totalStations').textContent = selectedStations.length;
        document.getElementById('bikesToCollect').textContent = selectedStations.reduce((sum, station) => sum + station.bikesAvailable, 0);
        
        // Estimate time (rough calculation: 5 minutes per station + travel time)
        const estimatedTime = selectedStations.length * 5 + Math.floor(selectedStations.length * 2.5);
        document.getElementById('estimatedTime').textContent = estimatedTime + ' min';
    }

    updateStationList() {
        const stationList = document.getElementById('stationList');
        
        if (this.selectedStations.length === 0) {
            stationList.innerHTML = '<p class="no-stations">No stations selected</p>';
            document.getElementById('generateRouteBtn').style.display = 'block';
            document.getElementById('clearRouteBtn').style.display = 'none';
            document.getElementById('startRouteBtn').style.display = 'none';
            return;
        }
        
        const selectedStations = this.divvyStations.filter(station => 
            this.selectedStations.includes(station.id)
        );
        
        stationList.innerHTML = selectedStations.map(station => `
            <div class="station-item">
                <span class="station-name">${station.name}</span>
                <span class="station-bikes">${station.bikesAvailable} bikes</span>
            </div>
        `).join('');
        
        document.getElementById('generateRouteBtn').style.display = 'none';
        document.getElementById('clearRouteBtn').style.display = 'block';
        document.getElementById('startRouteBtn').style.display = 'block';
    }

    generateRoute() {
        if (this.selectedStations.length === 0) {
            alert('Please select at least one station.');
            return;
        }
        
        // Use TSP algorithm to optimize route
        this.currentRoute = this.solveTSP(this.selectedStations);
        
        // Visualize route on map
        this.visualizeRoute();
        
        // Update UI
        document.getElementById('generateRouteBtn').style.display = 'none';
        document.getElementById('clearRouteBtn').style.display = 'block';
        document.getElementById('startRouteBtn').style.display = 'block';
        
        alert('Optimal route generated! Click "Start Route" to begin navigation.');
    }

    solveTSP(stationIds) {
        // Simplified TSP implementation using nearest neighbor heuristic
        const stations = this.divvyStations.filter(station => stationIds.includes(station.id));
        const route = [];
        const unvisited = [...stations];
        
        // Start with first station
        let current = unvisited.shift();
        route.push(current);
        
        // Greedily select nearest unvisited station
        while (unvisited.length > 0) {
            let nearest = unvisited[0];
            let minDistance = this.calculateDistance(current, nearest);
            let nearestIndex = 0;
            
            for (let i = 1; i < unvisited.length; i++) {
                const distance = this.calculateDistance(current, unvisited[i]);
                if (distance < minDistance) {
                    minDistance = distance;
                    nearest = unvisited[i];
                    nearestIndex = i;
                }
            }
            
            route.push(nearest);
            unvisited.splice(nearestIndex, 1);
            current = nearest;
        }
        
        return route;
    }

    calculateDistance(station1, station2) {
        // Simple Euclidean distance calculation
        const dx = station1.x - station2.x;
        const dy = station1.y - station2.y;
        return Math.sqrt(dx * dx + dy * dy);
    }

    visualizeRoute() {
        if (this.currentRoute.length < 2) return;
        
        if (this.googleMapsAvailable && this.map) {
            this.visualizeGoogleMapsRoute();
        } else {
            this.visualizeFallbackRoute();
        }
    }

    visualizeGoogleMapsRoute() {
        // Remove existing route polyline
        if (this.routePolyline) {
            this.routePolyline.setMap(null);
        }
        
        // Create path for polyline
        const path = this.currentRoute.map(station => {
            if (station.lat && station.lng) {
                return { lat: station.lat, lng: station.lng };
            } else {
                // Fallback: convert percentage coordinates
                const lat = 41.8781 + (station.y - 50) * 0.01;
                const lng = -87.6298 + (station.x - 50) * 0.015;
                return { lat, lng };
            }
        });
        
        // Create polyline
        this.routePolyline = new google.maps.Polyline({
            path: path,
            geodesic: true,
            strokeColor: this.currentUser.color,
            strokeOpacity: 0.8,
            strokeWeight: 4,
            map: this.map
        });
        
        // Fit map to show entire route
        const bounds = new google.maps.LatLngBounds();
        path.forEach(point => bounds.extend(point));
        this.map.fitBounds(bounds);
    }

    visualizeFallbackRoute() {
        const mapContainer = document.getElementById('map');
        
        // Remove existing route lines
        mapContainer.querySelectorAll('.route-line').forEach(line => line.remove());
        
        // Draw lines between consecutive stations
        for (let i = 0; i < this.currentRoute.length - 1; i++) {
            const current = this.currentRoute[i];
            const next = this.currentRoute[i + 1];
            
            // Convert coordinates to percentage
            const currentX = current.lat ? ((current.lng + 87.6298) / 0.15) + 50 : current.x;
            const currentY = current.lat ? ((current.lat - 41.8781) / 0.01) + 50 : current.y;
            const nextX = next.lat ? ((next.lng + 87.6298) / 0.15) + 50 : next.x;
            const nextY = next.lat ? ((next.lat - 41.8781) / 0.01) + 50 : next.y;
            
            const line = document.createElement('div');
            line.className = 'route-line';
            line.style.position = 'absolute';
            line.style.left = currentX + '%';
            line.style.top = currentY + '%';
            line.style.width = Math.abs(nextX - currentX) + '%';
            line.style.height = '2px';
            line.style.backgroundColor = this.currentUser.color;
            line.style.transformOrigin = '0 0';
            line.style.transform = `rotate(${Math.atan2(nextY - currentY, nextX - currentX)}rad)`;
            line.style.zIndex = '1';
            
            mapContainer.appendChild(line);
        }
    }

    clearRoute() {
        // Clear selected stations
        this.selectedStations.forEach(stationId => {
            const station = this.divvyStations.find(s => s.id === stationId);
            if (station) {
                station.isReserved = false;
                station.reservedBy = null;
            }
        });
        
        this.selectedStations = [];
        this.currentRoute = [];
        
        // Remove route visualization
        if (this.googleMapsAvailable && this.routePolyline) {
            this.routePolyline.setMap(null);
            this.routePolyline = null;
        } else {
            // Remove fallback route lines
            document.querySelectorAll('.route-line').forEach(line => line.remove());
        }
        
        // Re-render stations
        if (this.googleMapsAvailable) {
            this.renderStations();
        } else {
            this.renderFallbackStations();
        }
        this.updateRouteInfo();
        this.updateStationList();
    }

    startRoute() {
        if (this.currentRoute.length === 0) {
            alert('Please generate a route first.');
            return;
        }
        
        // Initialize active route
        this.activeRoute = {
            stations: [...this.currentRoute],
            currentIndex: 0,
            completedStations: [],
            startTime: new Date()
        };
        
        // Switch to active mode
        this.showPage('activeMode');
        this.initializeActiveMode();
    }

    initializeActiveMode() {
        this.initActiveMap();
        this.updateActiveModeUI();
        this.renderRouteSteps();
    }

    initActiveMap() {
        if (this.googleMapsAvailable) {
            this.initGoogleActiveMap();
        } else {
            this.initFallbackActiveMap();
        }
    }

    initGoogleActiveMap() {
        // Chicago coordinates
        const chicago = { lat: 41.8781, lng: -87.6298 };
        
        // Initialize the active map
        this.activeMap = new google.maps.Map(document.getElementById('activeMap'), {
            zoom: 13,
            center: chicago,
            mapTypeId: 'satellite',
            mapTypeControl: false,
            zoomControl: true,
            streetViewControl: false,
            fullscreenControl: false,
            styles: [
                {
                    featureType: 'poi',
                    elementType: 'labels',
                    stylers: [{ visibility: 'off' }]
                }
            ]
        });
        
        // Show only the current route on active map
        this.renderActiveRoute();
    }

    initFallbackActiveMap() {
        const activeMapContainer = document.getElementById('activeMap');
        activeMapContainer.innerHTML = `
            <div class="map-placeholder">
                <i class="fas fa-route"></i>
                <p>Navigation View</p>
                <small>Google Maps API not available - using fallback mode</small>
            </div>
        `;
        
        // Render fallback active route
        this.renderFallbackActiveRoute();
    }

    renderActiveRoute() {
        if (!this.activeRoute || this.activeRoute.stations.length === 0) return;
        
        // Clear existing markers and polylines
        if (this.activeRoutePolyline) {
            this.activeRoutePolyline.setMap(null);
        }
        
        // Create markers for route stations
        const routeMarkers = [];
        this.activeRoute.stations.forEach((station, index) => {
            let lat, lng;
            if (station.lat && station.lng) {
                lat = station.lat;
                lng = station.lng;
            } else {
                // Fallback: convert percentage coordinates
                lat = 41.8781 + (station.y - 50) * 0.01;
                lng = -87.6298 + (station.x - 50) * 0.015;
            }
            
            const marker = new google.maps.Marker({
                position: { lat, lng },
                map: this.activeMap,
                title: `${index + 1}. ${station.name}`,
                icon: {
                    path: google.maps.SymbolPath.CIRCLE,
                    scale: 20,
                    fillColor: index < this.activeRoute.currentIndex ? '#6c757d' : 
                               index === this.activeRoute.currentIndex ? '#00a651' : '#ffc107',
                    fillOpacity: 0.8,
                    strokeColor: '#ffffff',
                    strokeWeight: 3
                },
                label: {
                    text: (index + 1).toString(),
                    fontSize: '14px',
                    color: '#ffffff',
                    fontWeight: 'bold'
                }
            });
            
            routeMarkers.push(marker);
        });
        
        // Create route polyline
        const path = this.activeRoute.stations.map(station => {
            if (station.lat && station.lng) {
                return { lat: station.lat, lng: station.lng };
            } else {
                // Fallback: convert percentage coordinates
                const lat = 41.8781 + (station.y - 50) * 0.01;
                const lng = -87.6298 + (station.x - 50) * 0.015;
                return { lat, lng };
            }
        });
        
        this.activeRoutePolyline = new google.maps.Polyline({
            path: path,
            geodesic: true,
            strokeColor: this.currentUser.color,
            strokeOpacity: 0.8,
            strokeWeight: 4,
            map: this.activeMap
        });
        
        // Fit map to show entire route
        const bounds = new google.maps.LatLngBounds();
        path.forEach(point => bounds.extend(point));
        this.activeMap.fitBounds(bounds);
    }

    renderFallbackActiveRoute() {
        if (!this.activeRoute || this.activeRoute.stations.length === 0) return;
        
        const activeMapContainer = document.getElementById('activeMap');
        
        // Clear existing route elements
        activeMapContainer.querySelectorAll('.route-node').forEach(node => node.remove());
        activeMapContainer.querySelectorAll('.route-line').forEach(line => line.remove());
        
        // Create route nodes
        this.activeRoute.stations.forEach((station, index) => {
            const node = document.createElement('div');
            node.className = 'route-node';
            node.id = `active-${station.id}`;
            
            // Convert coordinates to percentage
            const x = station.lat ? ((station.lng + 87.6298) / 0.15) + 50 : station.x;
            const y = station.lat ? ((station.lat - 41.8781) / 0.01) + 50 : station.y;
            
            node.style.left = x + '%';
            node.style.top = y + '%';
            node.style.position = 'absolute';
            node.style.width = '30px';
            node.style.height = '30px';
            node.style.borderRadius = '50%';
            node.style.display = 'flex';
            node.style.alignItems = 'center';
            node.style.justifyContent = 'center';
            node.style.color = 'white';
            node.style.fontWeight = 'bold';
            node.style.fontSize = '14px';
            node.style.border = '3px solid white';
            node.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.3)';
            node.style.zIndex = '10';
            
            // Set color based on status
            if (index < this.activeRoute.currentIndex) {
                node.style.backgroundColor = '#6c757d'; // Completed
            } else if (index === this.activeRoute.currentIndex) {
                node.style.backgroundColor = '#00a651'; // Current
            } else {
                node.style.backgroundColor = '#ffc107'; // Pending
            }
            
            node.textContent = index + 1;
            node.title = `${index + 1}. ${station.name}`;
            
            activeMapContainer.appendChild(node);
        });
        
        // Draw route lines
        for (let i = 0; i < this.activeRoute.stations.length - 1; i++) {
            const current = this.activeRoute.stations[i];
            const next = this.activeRoute.stations[i + 1];
            
            // Convert coordinates to percentage
            const currentX = current.lat ? ((current.lng + 87.6298) / 0.15) + 50 : current.x;
            const currentY = current.lat ? ((current.lat - 41.8781) / 0.01) + 50 : current.y;
            const nextX = next.lat ? ((next.lng + 87.6298) / 0.15) + 50 : next.x;
            const nextY = next.lat ? ((next.lat - 41.8781) / 0.01) + 50 : next.y;
            
            const line = document.createElement('div');
            line.className = 'route-line';
            line.style.position = 'absolute';
            line.style.left = currentX + '%';
            line.style.top = currentY + '%';
            line.style.width = Math.abs(nextX - currentX) + '%';
            line.style.height = '3px';
            line.style.backgroundColor = this.currentUser.color;
            line.style.transformOrigin = '0 0';
            line.style.transform = `rotate(${Math.atan2(nextY - currentY, nextX - currentX)}rad)`;
            line.style.zIndex = '5';
            line.style.opacity = '0.8';
            
            activeMapContainer.appendChild(line);
        }
    }

    updateActiveModeUI() {
        const currentStation = this.activeRoute.stations[this.activeRoute.currentIndex];
        const remainingStations = this.activeRoute.stations.length - this.activeRoute.currentIndex;
        const bikesCollected = this.activeRoute.completedStations.reduce((sum, station) => sum + station.bikesAvailable, 0);
        const totalBikes = this.activeRoute.stations.reduce((sum, station) => sum + station.bikesAvailable, 0);
        
        document.getElementById('currentStation').textContent = currentStation.name;
        document.getElementById('timeRemaining').textContent = `${remainingStations * 5} min`;
        document.getElementById('bikesCollected').textContent = `${bikesCollected}/${totalBikes}`;
        
        // Update progress bar
        const progress = (this.activeRoute.currentIndex / this.activeRoute.stations.length) * 100;
        document.getElementById('progressFill').style.width = progress + '%';
        
        // Show/hide buttons
        document.getElementById('nextStationBtn').style.display = remainingStations > 1 ? 'block' : 'none';
        document.getElementById('completeRouteBtn').style.display = remainingStations <= 1 ? 'block' : 'none';
    }

    renderRouteSteps() {
        const routeSteps = document.getElementById('routeSteps');
        
        routeSteps.innerHTML = this.activeRoute.stations.map((station, index) => {
            let status = 'pending';
            if (index < this.activeRoute.currentIndex) {
                status = 'completed';
            } else if (index === this.activeRoute.currentIndex) {
                status = 'current';
            }
            
            return `
                <div class="route-step ${status}">
                    <div class="step-number">${index + 1}</div>
                    <div>
                        <div class="step-name">${station.name}</div>
                        <div class="step-info">${station.bikesAvailable} bikes</div>
                    </div>
                </div>
            `;
        }).join('');
    }

    nextStation() {
        if (this.activeRoute.currentIndex < this.activeRoute.stations.length - 1) {
            // Mark current station as completed
            const currentStation = this.activeRoute.stations[this.activeRoute.currentIndex];
            this.activeRoute.completedStations.push(currentStation);
            
            // Move to next station
            this.activeRoute.currentIndex++;
            
            // Update UI
            this.updateActiveModeUI();
            this.renderRouteSteps();
            
            // Update route visualization
            if (this.googleMapsAvailable) {
                this.renderActiveRoute();
            } else {
                this.renderFallbackActiveRoute();
            }
        }
    }

    completeRoute() {
        // Mark final station as completed
        const finalStation = this.activeRoute.stations[this.activeRoute.currentIndex];
        this.activeRoute.completedStations.push(finalStation);
        
        // Calculate route completion time
        const endTime = new Date();
        const duration = Math.round((endTime - this.activeRoute.startTime) / 1000 / 60); // minutes
        
        alert(`Route completed successfully!\nDuration: ${duration} minutes\nBikes collected: ${this.activeRoute.completedStations.reduce((sum, station) => sum + station.bikesAvailable, 0)}`);
        
        // Return to primary view
        this.showPage('primaryView');
        this.clearRoute();
    }

    openSettings() {
        // Populate settings form
        document.getElementById('maxStations').value = this.settings.maxStations;
        document.getElementById('maxDistance').value = this.settings.maxDistance;
        document.getElementById('avoidLeftTurns').checked = this.settings.avoidLeftTurns;
        document.getElementById('realTimeUpdates').checked = this.settings.realTimeUpdates;
        
        // Show modal
        document.getElementById('settingsModal').classList.add('active');
    }

    closeSettings() {
        document.getElementById('settingsModal').classList.remove('active');
    }

    saveSettings() {
        // Get form values
        this.settings.maxStations = parseInt(document.getElementById('maxStations').value);
        this.settings.maxDistance = parseInt(document.getElementById('maxDistance').value);
        this.settings.avoidLeftTurns = document.getElementById('avoidLeftTurns').checked;
        this.settings.realTimeUpdates = document.getElementById('realTimeUpdates').checked;
        
        // Save to localStorage
        localStorage.setItem('divvySettings', JSON.stringify(this.settings));
        
        // Close modal
        this.closeSettings();
        
        alert('Settings saved successfully!');
    }

    loadSettings() {
        const savedSettings = localStorage.getItem('divvySettings');
        if (savedSettings) {
            this.settings = { ...this.settings, ...JSON.parse(savedSettings) };
        }
    }

    logout() {
        if (confirm('Are you sure you want to logout?')) {
            this.currentUser = null;
            this.currentRoute = [];
            this.selectedStations = [];
            this.activeRoute = null;
            
            // Clear form
            document.getElementById('loginForm').reset();
            
            // Show login page
            this.showPage('loginPage');
        }
    }

    // Google Maps API callback methods
    onGoogleMapsLoaded() {
        console.log('=== onGoogleMapsLoaded() called ===');
        console.log('Google Maps API is now available');
        console.log('Current user:', this.currentUser);
        console.log('Maps initialized:', this.mapsInitialized);
        console.log('Google Maps available flag:', this.googleMapsAvailable);
        
        this.googleMapsAvailable = true;
        this.updateMapsStatus('✅ Google Maps loaded successfully', 'success');
        
        // Only initialize maps if user is logged in and maps haven't been initialized
        if (!this.mapsInitialized && this.currentUser) {
            console.log('User is logged in, re-initializing maps with Google Maps...');
            this.initializeMap();
        } else if (!this.currentUser) {
            console.log('Google Maps loaded but user not logged in yet');
        } else if (this.mapsInitialized) {
            console.log('Maps already initialized, but Google Maps is now available');
            // Re-initialize to use Google Maps instead of fallback
            console.log('Re-initializing maps to use Google Maps...');
            this.mapsInitialized = false; // Reset flag to allow re-initialization
            this.initializeMap();
        }
    }

    onGoogleMapsError() {
        console.log('Google Maps API not available, using fallback mode');
        this.googleMapsAvailable = false;
        this.updateMapsStatus('⚠️ Google Maps unavailable - using fallback mode', 'warning');
        
        // Only initialize maps if user is logged in and maps haven't been initialized
        if (!this.mapsInitialized && this.currentUser) {
            console.log('User is logged in, initializing fallback maps...');
            this.initializeMap();
        } else if (!this.currentUser) {
            console.log('Google Maps error but user not logged in yet');
        }
    }

    updateMapsStatus(message, type = 'info') {
        const statusElement = document.getElementById('mapsStatus');
        if (statusElement) {
            const icon = type === 'success' ? '✅' : type === 'warning' ? '⚠️' : 'ℹ️';
            statusElement.innerHTML = `${icon} ${message}`;
            statusElement.style.color = type === 'success' ? '#28a745' : type === 'warning' ? '#ffc107' : '#666';
        }
    }

    // Fallback map initialization
    initFallbackMap() {
        const mapContainer = document.getElementById('map');
        mapContainer.innerHTML = `
            <div class="map-placeholder">
                <i class="fas fa-map-marked-alt"></i>
                <p>Chicago Divvy Stations Map</p>
                <small>Google Maps API not available - using fallback mode</small>
            </div>
        `;
    }

    // Fallback station rendering
    renderFallbackStations() {
        const mapContainer = document.getElementById('map');
        
        // Clear existing nodes
        mapContainer.querySelectorAll('.node').forEach(node => node.remove());
        
        // Create nodes for each station
        this.divvyStations.forEach(station => {
            const node = document.createElement('div');
            node.className = 'node';
            node.id = station.id;
            
            // Use percentage positioning for fallback
            const x = station.lat ? ((station.lng + 87.6298) / 0.15) + 50 : station.x;
            const y = station.lat ? ((station.lat - 41.8781) / 0.01) + 50 : station.y;
            
            node.style.left = x + '%';
            node.style.top = y + '%';
            
            if (station.isReserved) {
                node.classList.add('reserved');
                node.style.backgroundColor = station.reservedBy === this.currentUser.id ? this.currentUser.color : '#ffc107';
            } else {
                node.classList.add('available');
            }
            
            // Add click handler
            node.addEventListener('click', () => this.toggleStationSelection(station));
            
            // Add tooltip with detailed information
            const serviceStatus = station.needsService ? '🔧 Needs Service' : '✅ Operational';
            const stationType = station.type || 'classic';
            const capacity = station.capacity || 20;
            node.title = `${station.name}\n📍 ${station.address || 'Chicago, IL'}\n🚲 Bikes: ${station.bikesAvailable}/${capacity}\n${serviceStatus}\n🏷️ Type: ${stationType}`;
            
            mapContainer.appendChild(node);
        });
    }

    toggleDebugMode() {
        this.debugMode = !this.debugMode;
        
        if (this.debugMode) {
            console.log('=== DEBUG MODE ENABLED ===');
            console.log('Google Maps Available:', this.googleMapsAvailable);
            console.log('Maps Initialized:', this.mapsInitialized);
            console.log('Current User:', this.currentUser);
            console.log('Divvy Stations:', this.divvyStations);
            console.log('Google Maps Object:', typeof google !== 'undefined' ? 'Available' : 'Not Available');
            console.log('Google Maps API:', typeof google !== 'undefined' && typeof google.maps !== 'undefined' ? 'Available' : 'Not Available');
            
            // Force fallback mode for testing
            this.googleMapsAvailable = false;
            this.mapsInitialized = false;
            
            if (this.currentUser) {
                this.initializeMap();
            }
            
            alert('Debug mode enabled! Check console for details. Forcing fallback mode.');
        } else {
            console.log('=== DEBUG MODE DISABLED ===');
            alert('Debug mode disabled. Restarting with Google Maps if available.');
            
            // Reset and try Google Maps again
            this.googleMapsAvailable = false;
            this.mapsInitialized = false;
            
            if (this.currentUser) {
                this.initializeMap();
            }
        }
    }
}

// Global variables for Google Maps API
window.googleMapsLoaded = false;
window.googleMapsError = false;
window.googleMapsReady = false; // New flag to track when Google Maps is fully ready

// Override the initMap function defined in HTML with the full implementation
window.initMap = function() {
    try {
        console.log('Google Maps API loaded successfully');
        console.log('Google Maps object available:', typeof google !== 'undefined');
        console.log('Google Maps Map constructor available:', typeof google.maps !== 'undefined' && typeof google.maps.Map !== 'undefined');
        
        window.googleMapsLoaded = true;
        window.googleMapsReady = true; // Mark as fully ready
        
        // Initialize maps if app is already loaded
        if (window.divvyApp) {
            console.log('Calling onGoogleMapsLoaded on existing app');
            window.divvyApp.onGoogleMapsLoaded();
        } else {
            console.log('App not yet initialized, Google Maps will be available when app loads');
        }
    } catch (error) {
        console.error('Error in initMap callback:', error);
    }
};

// Global function to handle Google Maps API errors
function handleGoogleMapsError() {
    console.warn('Google Maps API failed to load. Using fallback mode.');
    window.googleMapsError = true;
    
    // Initialize app in fallback mode
    if (window.divvyApp) {
        window.divvyApp.onGoogleMapsError();
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    try {
        console.log('DOM loaded, initializing Divvy Route Optimizer...');
        window.divvyApp = new DivvyRouteOptimizer();
        
        // Check if Google Maps is already loaded
        if (window.googleMapsLoaded) {
            console.log('Google Maps already loaded when app initialized');
            window.divvyApp.onGoogleMapsLoaded();
        } else if (window.googleMapsError) {
            console.log('Google Maps error detected when app initialized');
            window.divvyApp.onGoogleMapsError();
        } else {
            console.log('Google Maps not yet loaded, waiting for callback...');
            // Set a timeout to fallback if Google Maps doesn't load within 15 seconds
            setTimeout(() => {
                if (!window.googleMapsLoaded && !window.googleMapsError) {
                    console.warn('Google Maps API loading timeout (15s) - using fallback mode');
                    handleGoogleMapsError();
                }
            }, 15000);
        }
    } catch (error) {
        console.error('Error initializing Divvy Route Optimizer:', error);
        alert('Error initializing application: ' + error.message);
    }
});

// Add some additional CSS for route lines
const style = document.createElement('style');
style.textContent = `
    .route-line {
        position: absolute;
        background: #00a651;
        height: 2px;
        z-index: 1;
        opacity: 0.7;
    }
    
    .step-name {
        font-weight: 600;
        margin-bottom: 0.25rem;
    }
    
    .step-info {
        font-size: 0.8rem;
        opacity: 0.8;
    }
`;
document.head.appendChild(style);
