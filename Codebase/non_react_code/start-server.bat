@echo off
echo Starting Divvy Route Optimizer on localhost:5500...
echo.
echo Make sure your Google Maps API key is restricted to localhost:5500/*
echo.
echo Starting server...
python -m http.server 5500
pause
