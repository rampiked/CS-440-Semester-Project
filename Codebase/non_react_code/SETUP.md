# Divvy Route Optimizer - Setup Guide

## Google Maps API Setup

To use the Google Maps integration, you'll need to set up a Google Maps API key:

### 1. Get a Google Maps API Key

1. Go to the [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the following APIs:
   - **Maps JavaScript API** (Required) - Core map functionality
   - **Distance Matrix API** (Recommended) - Real driving distances
   - **Directions API** (Optional) - Turn-by-turn navigation
   - **Maps Static API** (Optional) - Static map images
4. Go to "Credentials" and create an API key
5. Restrict the API key to your domain for security

### 2. Configure the API Key

Replace `YOUR_API_KEY` in `index.html` with your actual API key:

```html
<script async defer src="https://maps.googleapis.com/maps/api/js?key=YOUR_ACTUAL_API_KEY&callback=initMap"></script>
```

### 3. API Key Restrictions (Recommended)

For security, restrict your API key:

1. In Google Cloud Console, go to "Credentials"
2. Click on your API key
3. Under "Application restrictions", select "HTTP referrers"
4. Add your domain(s):
   - `localhost:*` (for development)
   - `yourdomain.com/*` (for production)

### 4. Billing Setup

Google Maps API requires billing to be enabled, but offers a free tier:
- $200 free credit per month
- **Maps JavaScript API**: $7 per 1,000 map loads
- **Distance Matrix API**: $5 per 1,000 elements (origins × destinations)
- **Directions API**: $5 per 1,000 requests
- This should be sufficient for development and testing

### 5. API Usage & Costs

#### Development Phase:
- Maps JavaScript API only: ~$0-5/month
- With Distance Matrix API: ~$0-15/month

#### Production Phase (100 drivers, 8 routes/day):
- Maps JavaScript API: ~$20-50/month
- Distance Matrix API: ~$30-100/month
- Total estimated cost: ~$50-150/month

### 6. API Details & Use Cases

#### Maps JavaScript API (Required)
- **Current Usage**: Map display, markers, polylines, controls
- **Features**: Satellite view, custom styling, interactive elements
- **Implementation**: Already integrated in the application

#### Distance Matrix API (Recommended)
- **Purpose**: Calculate real driving distances between stations
- **Benefits**: More accurate TSP optimization, traffic-aware routing
- **Current Limitation**: Using simple Euclidean distance
- **Implementation**: Replace `calculateDistance()` method

#### Directions API (Optional)
- **Purpose**: Turn-by-turn navigation for active routes
- **Benefits**: Real navigation instructions, traffic avoidance
- **Use Case**: Enhanced active mode with step-by-step directions
- **Implementation**: Future enhancement for navigation mode

## Running the Application

### Option 1: Simple HTTP Server
```bash
# Using Python (if installed)
python -m http.server 5500

# Using Node.js (if installed)
npx http-server -p 5500 -o
```

### Option 2: Live Server (Recommended for Development)
```bash
# Install live-server globally
npm install -g live-server

# Run the application
live-server --port=5500 --open=/index.html
```

### Option 3: Using the Package Scripts
```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

**Note**: The application is configured to run on port 5500 to match the Google Maps API key restrictions for `localhost:5500/*`.

## Features

### Map Integration
- **Satellite View**: Real Chicago satellite imagery
- **Custom Markers**: Color-coded Divvy stations
- **Route Visualization**: Polylines showing optimal routes
- **Interactive Navigation**: Click to select stations

### Responsive Design
- **Desktop**: Full map and sidebar layout
- **Tablet**: Stacked layout with larger map area
- **Mobile**: Optimized for touch interaction

### Station Markers
- 🚲 **Green**: Available stations
- 🟡 **Yellow**: Reserved by other drivers
- 🔴 **Red**: Selected for your route
- 🔧 **Red with wrench**: Needs service

## Troubleshooting

### Map Not Loading
1. Check that your API key is correctly set
2. Verify the API key has the Maps JavaScript API enabled
3. Check browser console for error messages
4. Ensure billing is enabled in Google Cloud Console

### CORS Issues
- Make sure you're running the app through a web server (not file://)
- Use one of the server options listed above

### Performance Issues
- The app uses realistic Chicago coordinates for better performance
- Markers are optimized for mobile devices
- Route calculations use efficient TSP algorithms

## Development Notes

- The app works without Google Maps API (falls back to placeholder)
- All coordinates are real Chicago locations
- Station data is realistic and includes proper addresses
- The TSP algorithm is optimized for mobile use

## Security Considerations

- Never commit API keys to version control
- Use environment variables for production
- Restrict API keys to specific domains
- Monitor API usage in Google Cloud Console
