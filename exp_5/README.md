# Dynamic Dashboard with React Vite

A modern, fast dashboard application built with React Vite, demonstrating the use of React hooks (useState, useEffect, useContext) for managing real-time data and user settings.

## Features

- **⚡ Vite-powered**: Lightning-fast development and building
- **🔄 Real-time Data Updates**: Dashboard data refreshes automatically based on user-defined intervals
- **⚙️ User Settings Management**: Persistent user preferences using React Context
- **🌓 Theme Switching**: Light and dark mode support with smooth transitions
- **📱 Responsive Design**: Works seamlessly on desktop and mobile devices
- **🎛️ Customizable Layout**: Grid and list layout options
- **🎯 Interactive Settings Panel**: Collapsible settings with immediate effect

## React Hooks Used

### useState
- Managing component state for real-time data
- Handling settings panel expansion state
- Managing user input in forms

### useEffect
- Setting up intervals for real-time data updates
- Cleaning up intervals when component unmounts
- Responding to refresh interval changes

### useContext
- Global state management for user settings
- Sharing theme and preferences across components
- Providing settings update methods

## Project Structure

```
src/
├── App.jsx                    # Main application component with all components
├── App.css                   # Complete application styles
├── main.jsx                  # Vite entry point
└── index.css                 # Global styles
```

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Open Browser**
   Navigate to `http://localhost:5173`

4. **Build for Production**
   ```bash
   npm run build
   ```

## Usage

### Dashboard Features
- **Real-time Metrics**: Active users, sales, revenue, and performance data
- **Auto-refresh**: Data updates based on selected interval (1-30 seconds)
- **Visual Indicators**: Color-coded stat cards with hover effects
- **Last Update Timestamps**: Shows when data was last refreshed

### Settings Panel
- Click the ⚙️ Settings button to open the panel
- **User Name**: Customize your display name
- **Theme**: Switch between light and dark modes
- **Refresh Interval**: Choose data update frequency (1-30 seconds)
- **Notifications**: Enable/disable notification indicators
- **Layout**: Switch between grid and list layouts

## Technical Implementation

### Vite Configuration
- Uses `@vitejs/plugin-react` for React support
- ES modules for modern JavaScript
- Fast HMR (Hot Module Replacement) during development

### State Management
The application uses React Context (`UserContext`) to manage global user settings, allowing any component to access and update settings without prop drilling.

### Real-time Data Simulation
The `useEffect` hook sets up intervals that simulate real-time data updates, automatically cleaning up when components unmount or settings change.

### Responsive Design
CSS Grid and Flexbox create a responsive layout that adapts to different screen sizes, with mobile-optimized settings panel positioning.

## Customization

To modify the dashboard:
1. Edit `App.jsx` to change data sources or add new metrics
2. Modify the `UserContext` settings object to add new user settings
3. Update `App.css` for visual customizations
4. Extend the settings panel in the `SettingsPanel` component

## Dependencies

- React 18.2.0
- React DOM 18.2.0
- Vite 5.2.0
- @vitejs/plugin-react 4.2.1

## Performance Benefits of Vite

- **⚡ Lightning-fast HMR**: Updates appear instantly during development
- **📦 Optimized builds**: Automatic code splitting and tree shaking
- **🚀 Quick startup**: No bundling during development
- **🎯 Modern ES modules**: Native browser module support

This project demonstrates fundamental React hooks concepts while leveraging Vite for optimal development experience and performance.
