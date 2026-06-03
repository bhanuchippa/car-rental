# Veloce Car Rental Management System

A premium, modern, and completely responsive car rental web portal built using HTML, CSS, JavaScript, and LocalStorage. Designed with rich glassmorphism elements, clean layout structures, custom filters, booking forms, validation patterns, and an admin dashboard interface.

## 🚀 Key Features

1. **Stunning Homepage**:
   - High-fidelity Hero section containing premium photographic images.
   - Quick booking widget for instantly checking categories and picking dates.
   - Elegant interactive about section highlighting key benefits.
   - Carousel-style featured vehicle listings with ratings and dynamic detail views.

2. **Interactive Car Listing Section**:
   - Clean, professional cards with images, seating capacity, price per day, transmission style, and fuel indicators.
   - Real-time instant search input.
   - Filters for Categories (Electric, SUV, Luxury, Sports) and daily rates (under $150, $150 to $200, over $200).
   - Fast sort ordering by Relevance, Price (Ascending/Descending), and highest customer feedback rating.

3. **Validated Booking Flow**:
   - Automated pickup date validation preventing booking in past dates.
   - Mandatory field verification for Names, correct Email regex patterns, Driver's License numbers, and matching date ranges.
   - Real-time tax (12%), local deposit security charges, and cumulative booking rates computation.
   - Complete booking history section reflecting all reservations currently recorded on the user's browser.

4. **Robust Admin Dashboard**:
   - Active metrics showcasing Total Sales Revenue, active order volumes, and fleet occupancy percentages.
   - Responsive bookings table to keep track of names, selected dates, and customer details.
   - Interactive deletion/cancellation keys to modify state instantly.

5. **Design System & Aesthetics**:
   - Double Theme Engine: Premium Neon-Dark Mode and Minimalist Light Mode support.
   - Inter-observer fade-in scroll transitions.
   - Full glassmorphism, harmonious CSS variables, and modern Outfit typography.

---

## 📁 Project Structure

- `index.html` - Homepage with Hero section & Quick Reservation Widget.
- `cars.html` - Search, filter, and sorting grid interface.
- `booking.html` - Core booking checkout and reservation history panel.
- `login.html` - Quick signup/login template interfaces.
- `admin.html` - Revenue metrics, statistics, and cancellation controls.
- `css/style.css` - Centralized CSS stylesheet with design tokens and styling systems.
- `js/data.js` - Mock car records database array.
- `js/app.js` - Global scripts (dark mode, responsive nav, scroll transitions).
- `images/` - Visual media files for backgrounds and vehicle catalog images.

---

## 🛠️ Technologies Applied
- HTML5 (Semantic Structure)
- CSS3 (Custom Variables, Flexbox, CSS Grid, Transitions)
- JavaScript (DOM manipulation, query sorting, validation, state management)
- LocalStorage (Client-side database simulation)
- FontAwesome (Vector glyphs & icons)
- Outfit Google Font (Typography)
