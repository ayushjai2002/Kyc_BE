🏢 KYC_BE – Know Your Candidate (HR & Recruitment)

This project is a Node.js + Express + MongoDB backend for managing candidate verification workflows in HR recruitment systems.
It focuses on Know Your Candidate (KYC) processes like verifying education, previous employment, and police clearance.

📌 Features

✅ User Authentication

Sign Up (Candidate Registration)

Sign In (JWT-based authentication)

✅ Candidate Data API

Fetch candidate profile details

Store verification status (education, employment, police check)

✅ Google Maps Preview API

Fetch location details of candidate's address using Google Maps API

Useful for address verification during onboarding

✅ Secure & Scalable

Passwords are securely hashed with bcrypt

JWT-based authentication for secure endpoints

🏗️ Tech Stack
Layer	Technology
Backend	Node.js, Express
Database	MongoDB (Mongoose ODM)
Authentication	JWT (JSON Web Token)
External API	Google Maps Geocoding API
Environment	dotenv for environment variables