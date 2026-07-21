# National Level Symposium 2026 Website

A modern, responsive landing page for the National Level Symposium 2026 hosted by Aditya Institute of Technology. The site highlights the event schedule, registration flow, payment details, contact information, and social links in a polished single-page experience.

## Features

- Attractive hero section with event details and call-to-action buttons
- Showcase of technical events such as Paper Presentation, Project Expo, Remote Car Racing, and Metal Factory
- Registration form for participants
- Payment section with UPI details and payment confirmation form
- Contact section with phone, email, address, WhatsApp, and a map embed
- Smooth scrolling, animated reveal effects, and a scroll-to-top button

## Project Structure

- index.html — Main structure of the website
- style.css — Visual styling, layout, responsiveness, and animations
- script.js — Form handling, toast notifications, reveal-on-scroll, and event interactions

## Technology Stack

- HTML5
- CSS3
- JavaScript
- Bootstrap Icons
- Google Fonts

## How to Run

1. Open the project folder in your browser.
2. Launch [index.html](index.html) directly, or use a simple local server for a smoother experience.

Example:

```bash
python -m http.server 8000
```

Then visit:

```text
http://localhost:8000/
```

## Notes

The forms in this website are wired to submit data to API endpoints such as `/api/contacts`, `/api/registrations`, and `/api/payments`. For full form functionality, a compatible backend server must be running.

## Contact

For questions or support regarding the event website, please use the contact details provided on the site.
