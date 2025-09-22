# Divvy Bike Route Optimizer

Test Push - Sam Eimiller

A web application designed to help Divvy van drivers in Chicago optimally plan their routes for bike collection, charging, and servicing operations.

## Features

### 🔐 Authentication
- Secure login system for Divvy employees
- Driver-specific color coding and identification
- Session management

### 🗺️ Interactive Map Interface
- Real-time visualization of Divvy bike stations
- Color-coded nodes showing station status:
  - **Green**: Available stations
  - **Yellow**: Reserved by other drivers
  - **Red**: Selected for current route
  - **Gray**: Completed stations
- Click-to-select station functionality
- Route visualization with connecting lines

### 🚀 Route Optimization
- **Traveling Salesman Problem (TSP)** algorithm implementation
- **Knapsack approach** for bike capacity optimization
- Nearest neighbor heuristic for efficient route generation
- Configurable maximum stations and distance limits

### 🎯 Active Mode Navigation
- Google Maps-like navigation interface
- Real-time route progress tracking
- Step-by-step station guidance
- Safety-focused design (settings disabled during navigation)
- Automatic return to primary view upon completion

### ⚙️ Settings & Configuration
- Maximum stations per route
- Maximum route distance
- Safety preferences (avoid left turns)
- Real-time traffic updates toggle
- Settings accessible only from Primary View

### 📱 Responsive Design
- Mobile-friendly interface for in-vehicle use
- Touch-optimized controls
- Minimal text, icon-heavy design for quick recognition
- Driver safety considerations

## Technical Implementation

### Frontend Technologies
- **HTML5**: Semantic structure and accessibility
- **CSS3**: Modern styling with Flexbox/Grid, animations, and responsive design
- **Vanilla JavaScript**: ES6+ features, modular architecture
- **Font Awesome**: Icon library for intuitive UI elements

### Key Algorithms
1. **TSP Solver**: Nearest neighbor heuristic for route optimization
2. **Distance Calculation**: Euclidean distance for station proximity
3. **Route Visualization**: Dynamic line drawing between stations
4. **State Management**: Comprehensive application state handling

### Architecture
- **Class-based JavaScript**: `DivvyRouteOptimizer` main class
- **Event-driven**: Comprehensive event listener system
- **Modular Design**: Separated concerns for maintainability
- **Local Storage**: Settings persistence

## Quick Start

### Running the Application
1. **Start the server on port 5500:**
   ```bash
   # Windows
   start-server.bat
   
   # Mac/Linux
   chmod +x start-server.sh
   ./start-server.sh
   
   # Or manually
   python -m http.server 5500
   ```

2. **Open your browser to:** `http://localhost:5500`

3. **Login with any credentials** (demo mode)

## Usage

### For Divvy Van Drivers

1. **Login**: Enter your Divvy employee credentials
2. **Select Stations**: Click on available (green) stations to add them to your route
3. **Generate Route**: Click "Generate Optimal Route" to create an optimized path
4. **Start Navigation**: Click "Start Route" to enter Active Mode
5. **Follow Route**: Navigate through stations using the step-by-step guidance
6. **Complete**: Finish the route and return to primary view

### Station Management
- **Available Stations**: Green nodes that can be selected
- **Reserved Stations**: Yellow nodes claimed by other drivers
- **Selected Stations**: Red nodes in your current route
- **Completed Stations**: Gray nodes that have been serviced

## Safety Features

- **Distraction Prevention**: Settings disabled during Active Mode
- **Visual Clarity**: High contrast colors and large touch targets
- **Minimal Text**: Icon-based interface for quick recognition
- **Route Validation**: Prevents unsafe or impossible routes
- **Real-time Updates**: Traffic and condition monitoring

## Configuration

Access settings through the gear icon in the primary view:

- **Maximum Stations**: Limit stations per route (1-20)
- **Maximum Distance**: Set route distance limits (5-50 miles)
- **Safety Options**: Toggle left-turn avoidance and real-time updates

## Browser Compatibility

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## Future Enhancements

- Real-time database integration
- Weather condition monitoring
- Traffic pattern analysis
- Multi-driver coordination
- Wearable device compatibility
- Integration with other micro-mobility services

## Development

### Project Structure
```
├── index.html          # Main application structure
├── styles.css          # Complete styling and responsive design
├── script.js           # Core application logic and algorithms
└── README.md           # Project documentation
```

### Key Classes and Methods
- `DivvyRouteOptimizer`: Main application class
- `handleLogin()`: Authentication system
- `solveTSP()`: Route optimization algorithm
- `initializeMap()`: Station visualization
- `startRoute()`: Active mode navigation

## License

This project is developed for educational purposes as part of CS 440 coursework.

## Team

Group 29 - CS 440 Project
- Sam Eimiller
- Aiden Kiefer  
- Jin Lee
- Matt Sagat
