# QR4Change
![QR4Change Banner](https://via.placeholder.com/1200x300.png?text=QR4Change+-+Smart+Civic+Grievance+System)

A smart QR-based platform for streamlined civic issue reporting, leveraging AI for automated verification and urgency scoring, with real-time dashboards for urban governance transparency.

[![Live Demo](https://img.shields.io/badge/Live_Demo-Vercel-black?style=for-the-badge&logo=vercel)](https://qr4change.vercel.app)
[![GitHub Repo](https://img.shields.io/badge/GitHub-Repo-blue?style=for-the-badge&logo=github)](https://github.com/yash-maske/QR4Change)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

## Overview
QR4Change empowers citizens to report civic issues (e.g., potholes, waste) by scanning location-specific QR codes, with AI-driven verification (99.43% pothole detection accuracy) and NLP urgency scoring. Built with a modern full-stack architecture, it offers real-time public dashboards and heatmaps to enhance municipal transparency and efficiency.

## Features
- 📍 **QR-Based Reporting**: Scan QR codes for contextual, location-specific grievance submission.
- 🤖 **AI Verification**: Deep learning (YOLOv11n, InceptionV3) verifies reported issues with high accuracy.
- 🧠 **NLP Urgency Scoring**: ELECTRA-based NLP prioritizes complaints by urgency.
- 📊 **Real-Time Dashboards**: Public-facing heatmaps and analytics for transparent governance.
- ⚡ **Scalable Architecture**: Built with React.js, Express.js, Django, and MongoDB for robust performance.

## Tech Stack
- **Frontend**: React.js, Vite, TypeScript, Tailwind CSS
- **Backend**: Express.js, Node.js, Django
- **Database**: MongoDB
- **AI/ML**: YOLOv11n, InceptionV3 (Computer Vision), ELECTRA (NLP)
- **Tools**: Git, Docker, Postman

## Getting Started

### Prerequisites
- Node.js (>= 16.x)
- Python (>= 3.8)
- MongoDB
- Git

### Installation
1. **Clone the Repository**
   ```bash
   git clone https://github.com/yash-maske/QR4Change.git
   cd QR4Change
   ```

2. **Frontend Setup (Client)**
   ```bash
   cd client
   npm install
   npm run dev
   ```

3. **Backend Setup (Server)**
   ```bash
   cd server
   npm install
   npm start
   ```

4. **AI Models Setup (Django)**
   ```bash
   cd models
   pip install -r requirements.txt
   python manage.py runserver
   ```

5. **Environment Variables**
   - Create `.env` files in `client`, `server`, and `models` folders.
   - Add necessary configs (e.g., MongoDB URI, API keys). See `.env.example` for details.

### Running the App
- Frontend: `http://localhost:5173` (Vite default)
- Backend: `http://localhost:3000` (Express default)
- AI Server: `http://localhost:8000` (Django default)

## Usage
1. Scan a QR code to access the grievance form.
2. Submit issue details (title, type, description, image).
3. View real-time updates on the public dashboard at [qr4change.vercel.app](https://qr4change.vercel.app).

## Contributing
Contributions are welcome! Please:
1. Fork the repo.
2. Create a feature branch (`git checkout -b feature/YourFeature`).
3. Commit changes (`git commit -m 'Add YourFeature'`).
4. Push to the branch (`git push origin feature/YourFeature`).
5. Open a Pull Request.

## License
Distributed under the MIT License. See `LICENSE` for more information.

## Contact
Yash Maske - [yash.kishor.maske@gmail.com](mailto:yash.kishor.maske@gmail.com)  
Project Link: [https://github.com/yash-maske/QR4Change](https://github.com/yash-maske/QR4Change)

---

<div align="center">
  <sub>⭐ Star this repo to support the project! | 📫 Reach out for collaborations</sub>
</div>
