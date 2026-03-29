# Scheduled System Alert Application

## Description
This project implements the "Scheduled System Alert" assignment logic inside a fully functional, animated web interface. Instead of just printing console logs, it uses a modern, glassmorphic UI to capture customized alert messages and delays, and visualizes them using dynamic popup notifications.

## Features
- **UI-Driven Alerts:** Enter any custom message and delay in milliseconds.
- **Modern JavaScript:** Utilizes the core `setTimeout` assignment requirements directly in the browser.
- **Rich Aesthetics:** Dark mode glassmorphism UI with hover effects and micro-animations.
- **Error Handling:** Real-time, visible error notification if the user attempts to enter a negative delay value.
- **No Dependencies:** Built entirely with raw Vanilla HTML, CSS, and JS. 

## Getting Started

### Prerequisites
- Any modern web browser (Chrome, Edge, Firefox, Safari).
- (Optional) Node.js if you prefer to test via a local static server.

### Running Locally
There are two ways you can run this project:

**Option 1: Directly in Browser**
1. Navigate to your project folder.
2. Double-click on `index.html` to open it in your default web browser.

**Option 2: Local Web Server (Recommended)**
1. Open up a terminal in your project directory.
2. Run the following command:
   ```bash
   npx serve -l 3000
   ```
3. Open your browser and go to `http://localhost:3000`.

## Files Structure
- `index.html`: The structural markup and web app skeleton.
- `style.css`: All the styling, variables, theme colors, and CSS animations.
- `script.js`: The core assignment logic combined with DOM manipulation to render visual toasts.
- `scheduleAlert.js`: The initial console-only code stub testing file.

## Expected Behavior
1. **Valid Setup:** E.g., Message: "High CPU Usage", Delay: `2000`. 
   - *Result*: The website will wait exactly 2 seconds and smoothly slide in a green success alert.
2. **Invalid Setup:** E.g., Message: "Invalid Alert", Delay: `-500`. 
   - *Result*: The system will catch the negative delay and instantly slide in a red error alert.
