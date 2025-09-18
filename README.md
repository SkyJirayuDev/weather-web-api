# 🌦️ SkyWeatherMap - Weather Web API Dashboard

SkyWeatherMap is a responsive weather intelligence dashboard that surfaces live conditions and short-range forecasts for any city in the world. Built with modern React, TypeScript, and Vite, it connects to the OpenWeather platform to deliver rich insights, intuitive interactions, and fast performance.

## 🌐 Live Preview
Deployment is coming soon - in the meantime, spin up the app locally with `npm run dev` to explore the experience.

## 📸 Preview Screenshot
![SkyWeatherMap Preview](/public/img/weather_1.png)

## 📌 Features
- **Global city lookup** with OpenWeather geocoding, smart ranking, and click-to-search suggestions.
- **Current conditions card** detailing temperature, feels-like, humidity, pressure, wind, visibility, and sun cycle with live icons.
- **3-hourly forecast timeline** that highlights trends for the next 24 hours, including humidity and precipitation probability.
- **Metric ↔ Imperial toggle** so users can switch seamlessly between °C/°F and km/h/mph.
- **Resilient UX states** covering loading, idle, retry, and error flows for a polished, accessible experience.

## 🔧 Tech Stack
- **React 18 + TypeScript** for strongly-typed, component-driven UI.
- **Vite** for lightning-fast dev server and optimized builds.
- **OpenWeather REST APIs** (Current Weather, 5 Day / 3 Hour Forecast, and Geocoding) for reliable data.
- **Modern CSS** with custom layout and responsive design tailored for desktop and mobile.
- **Intl APIs** to display human-readable region names across locales.

## 🚀 Getting Started
```bash
# 1. Clone the repository
git clone https://github.com/skyjirayudev/skyweathermap.git
cd skyweathermap

# 2. Install dependencies
npm install

# 3. Configure environment variables
cp .env.example .env
# Add your OpenWeather API key to VITE_WEATHER_API_KEY in .env

# 4. Run the development server
npm run dev

# 5. Build and preview production output
npm run build
npm run preview
```

## 🔑 API Configuration
- Create a free account on [OpenWeather](https://openweathermap.org/api) and generate an API key.
- Update the `VITE_WEATHER_API_KEY` value in your `.env` file 
- the same key powers both weather data and location suggestions.
- Restart the dev server whenever the environment file changes so Vite can pick up the new configuration.

## 🎯 Learning Outcomes
Working on SkyWeatherMap helped me strengthen:
- Building typed data services and domain models that map complex external APIs.
- Managing async workflows with custom React hooks, cancellation, debouncing, and state machines.
- Crafting accessible, keyboard-friendly search interactions with ARIA patterns.
- Presenting real-time data with responsive layouts, dynamic icons, and clear visual hierarchy.

## 👨‍💻 About the Developer
Created by **SkyJirayuDev**.

- ➡️ [My LinkedIn Profile](https://www.linkedin.com/in/skyjirayu)
- ➡️ [My Portfolio Website](https://sky-personal-portfolio-website.netlify.app)
- ➡️ [My Certificate](https://coursera.org/share/41ce0d02a3fec010fdfcf600dd820aee)
