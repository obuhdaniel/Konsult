# Konsult - Consultation Booking System

<p align="center">
  <img src="https://img.shields.io/badge/version-1.0.0-blue" alt="Version">
  <img src="https://img.shields.io/badge/license-MIT-green" alt="License">
  <img src="https://img.shields.io/badge/Node.js-14%2B-339933?logo=node.js" alt="Node.js">
  <img src="https://img.shields.io/badge/Express-4.18-blue?logo=express" alt="Express">
</p>

---

## 📋 Table of Contents

1. [Project Overview](#-project-overview)
2. [Features](#-features)
3. [Tech Stack](#-tech-stack)
4. [Project Structure](#-project-structure)
5. [Prerequisites](#-prerequisites)
6. [Installation & Setup](#-installation--setup)
7. [API Documentation](#-api-documentation)
8. [Frontend Pages](#-frontend-pages)
9. [Admin Dashboard](#-admin-dashboard)
10. [Configuration](#-configuration)
11. [Database Schema](#-database-schema)
12. [Email Service](#-email-service)
13. [Usage Guide](#-usage-guide)
14. [Troubleshooting](#-troubleshooting)
15. [License](#-license)

---

## 📖 Project Overview

**Konsult** (also branded as **NOVUS**) is a comprehensive consultation booking web application designed to streamline the process of scheduling professional consultations. It provides a complete solution for businesses and consultants to manage their appointment bookings, client communications, and administrative tasks efficiently.

### What Makes Konsult Unique?

- **Seamless Booking Experience**: Intuitive calendar-based interface for selecting available time slots
- **Real-time Availability**: Dynamic slot management prevents double bookings
- **Email Notifications**: Automated confirmation emails keep clients informed
- **Powerful Admin Dashboard**: Comprehensive dashboard for managing bookings, contacts, and content
- **Modern UI/UX**: Responsive design with smooth animations and professional aesthetics

---

## ✨ Features

### 🔐 Authentication & Security
- Secure admin login with JWT (JSON Web Tokens)
- Password hashing using bcryptjs
- Protected API routes with authentication middleware
- Session management with token expiration

### 📅 Booking System
- Interactive calendar for date selection
- Real-time available time slot calculation
- Automatic conflict detection (prevents double bookings)
- Booking status management (pending, confirmed, completed, cancelled)
- Booking notes and company information storage

### 📧 Email Notifications
- Automated booking confirmation emails
- HTML-formatted email templates
- Integration with Brevo (Sendinblue) email service
- Email testing endpoint for development

### 👨‍💼 Admin Dashboard
- **Dashboard Overview**: Statistics, recent bookings, quick actions
- **Bookings Management**: View, filter, update status, delete bookings
- **Contact Messages**: Read and manage inquiry submissions
- **Newsletter Subscribers**: Manage email subscription list
- **Blog Management**: Create, edit, publish articles
- **Case Studies**: Showcase successful projects
- **Settings Configuration**: Customize consultation hours, booking rules

### 📱 Public Website Pages
- **Home/Landing Page**: Hero section, services overview, testimonials, contact form
- **About Us**: Company information, team showcase
- **Services**: Detailed service offerings
- **Case Studies**: Portfolio of successful projects
- **Blog**: Articles and industry insights
- **Contact**: Inquiry form with validation

### 🛠 Additional Features
- Newsletter subscription system
- Contact form with validation
- Responsive design for all devices
- SEO-friendly URL structure
- Image gallery management

---

## 🛠 Tech Stack

### Backend
| Technology | Description |
|------------|-------------|
| **Node.js** | JavaScript runtime environment |
| **Express.js** | Web application framework |
| **PostgreSQL** | Primary relational database |
| **JSON Web Token (JWT)** | Authentication mechanism |
| **Bcryptjs** | Password hashing |
| **Nodemailer** | Email sending functionality |
| **Brevo (Sendinblue)** | Email delivery service |
| **Express Validator** | Input validation |
| **Date-fns** | Date manipulation utilities |
| **Axios** | HTTP client for external APIs |

### Frontend
| Technology | Description |
|------------|-------------|
| **HTML5** | Markup language |
| **CSS3** | Styling with animations |
| **JavaScript (ES6+)** | Client-side logic |
| **Font Awesome** | Icon library |
| **Fetch API** | HTTP requests |

### Development Tools
| Tool | Purpose |
|------|---------|
| **Nodemon** | Development server with auto-reload |
| **npm** | Package management |
| **VS Code** | Recommended IDE |

---

## 📁 Project Structure

```
Konsult/
├── backend/
│   ├── config/
│   │   ├── database.js          # PostgreSQL connection configuration
│   │   └── initDatabase.js      # Database initialization script
│   ├── controllers/
│   │   ├── adminController.js   # Admin-related operations
│   │   ├── authController.js    # Authentication logic
│   │   ├── blogController.js    # Blog CRUD operations
│   │   ├── bookingController.js # Booking management
│   │   ├── contactController.js # Contact form submissions
│   │   ├── newsletterController.js # Newsletter subscriptions
│   │   └── settingsController.js   # System settings
│   ├── middleware/
│   │   ├── auth.js              # JWT authentication middleware
│   │   └── validation.js       # Request validation middleware
│   ├── models/
│   │   ├── Admin.js             # Admin user model
│   │   ├── Blog.js              # Blog post model
│   │   ├── Booking.js           # Booking model
│   │   ├── Contact.js           # Contact inquiry model
│   │   ├── Newsletter.js       # Newsletter subscriber model
│   │   └── Settings.js          # Settings model
│   ├── routes/
│   │   ├── adminRoutes.js
│   │   ├── authRoutes.js
│   │   ├── blogRoutes.js
│   │   ├── bookingRoutes.js
│   │   ├── contactRoutes.js
│   │   ├── newsletterRoutes.js
│   │   └── settingsRoutes.js
│   ├── scripts/
│   │   ├── createAdmin.js       # Script to create initial admin
│   │   ├── createDatabase.js   # Script to create database tables
│   │   └── initDb.js            # Database initialization
│   ├── utils/
│   │   └── emailservice.js      # Email sending utilities
│   ├── package.json
│   ├── server.js                # Main server entry point
│   └── settings.json
├── frontend/
│   ├── images/                  # Image assets
│   ├── about.html               # About Us page
│   ├── admindashboard.css       # Admin dashboard styles
│   ├── admindashboard.html      # Admin dashboard page
│   ├── admindashboard.js        # Admin dashboard logic
│   ├── blog.html                # Blog listing page
│   ├── blog.js                  # Blog functionality
│   ├── casestudies.html         # Case Studies page
│   ├── contact.css              # Contact page styles
│   ├── contact.html             # Contact page
│   ├── contact.js               # Contact form handling
│   ├── index.html               # Landing/Home page
│   ├── landingpage.css          # Landing page styles
│   ├── landingpage.js           # Landing page logic
│   ├── meeting.css              # Booking page styles
│   ├── meeting.html             # Booking scheduler page
│   ├── meeting.js               # Calendar and booking logic
│   ├── provider.js              # API provider configuration
│   └── services.html            # Services page
└── README.md                    # This file
```

---

## 📌 Prerequisites

Before installing Konsult, ensure you have the following:

1. **Node.js** (v14 or higher)
   ```bash
   # Check your Node.js version
   node --version
   ```

2. **npm** (v6 or higher)
   ```bash
   # Check your npm version
   npm --version
   ```

3. **PostgreSQL** (v12 or higher)
   ```bash
   # Check your PostgreSQL version
   psql --version
   ```

4. **Brevo Account** (for email notifications)
   - Sign up at [brevo.com](https://www.brevo.com)
   - Get your API key from Settings → SMTP & API

---

## 🚀 Installation & Setup

### Step 1: Clone the Repository

```bash
# Navigate to your desired directory
cd /path/to/your/directory

# Clone the repository (if applicable)
git clone https://github.com/yourusername/konsult.git
cd konsult
```

### Step 2: Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install
```

### Step 3: Environment Configuration

Create a `.env` file in the `backend` directory:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=konsult
DB_USER=postgres
DB_PASSWORD=your_password

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-in-production

# Email Configuration (Brevo/Sendinblue)
BREVO_API_KEY=your-brevo-api-key
EMAIL_FROM=your-email@example.com
EMAIL_FROM_NAME=Konsult Team

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:5500
```

### Step 4: Database Setup

```bash
# Create database and tables
npm run create-db

# Initialize database with default data
npm run init-db

# Create initial admin user
npm run create-admin

# Or run all setup commands at once
npm run setup
```

### Step 5: Start the Backend Server

```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

The server will start on `http://localhost:5000`

### Step 6: Frontend Setup

You can open the frontend files directly in a browser or use a local server:

```bash
# Using VS Code Live Server extension
# Right-click index.html → Open with Live Server

# Or using Python
cd frontend
python -m http.server 5500

# Or using npx
npx serve frontend
```

The frontend will be available at `http://localhost:5500`

---

## 📡 API Documentation

### Authentication Routes (`/api/auth`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|--------------|
| POST | `/register` | Register new admin | No |
| POST | `/login` | Admin login | No |
| GET | `/verify` | Verify JWT token | Yes |

**Register Request:**
```json
{
  "username": "admin",
  "email": "admin@example.com",
  "password": "securepassword123"
}
```

**Login Request:**
```json
{
  "username": "admin",
  "password": "securepassword123"
}
```

### Booking Routes (`/api/bookings`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|--------------|
| GET | `/` | Get all bookings | Yes |
| GET | `/slots` | Get available slots for a date | No |
| POST | `/` | Create new booking | No |
| PUT | `/:id` | Update booking status | Yes |
| DELETE | `/:id` | Delete a booking | Yes |

**Get Available Slots:**
```
GET /api/bookings/slots?date=2024-01-15
```

**Create Booking:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "company": "Acme Corp",
  "notes": "Looking for IT consultation",
  "date": "2024-01-15",
  "timeSlot": "10:00"
}
```

### Contact Routes (`/api/contact`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|--------------|
| GET | `/` | Get all contact messages | Yes |
| POST | `/` | Submit contact form | No |
| DELETE | `/:id` | Delete contact message | Yes |

### Newsletter Routes (`/api/newsletter`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|--------------|
| GET | `/` | Get all subscribers | Yes |
| POST | `/subscribe` | Subscribe to newsletter | No |
| DELETE | `/:id` | Unsubscribe | Yes |

### Blog Routes (`/api/blog`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|--------------|
| GET | `/` | Get all blog posts | No |
| GET | `/:id` | Get single blog post | No |
| POST | `/` | Create blog post | Yes |
| PUT | `/:id` | Update blog post | Yes |
| DELETE | `/:id` | Delete blog post | Yes |

### Admin Routes (`/api/admin`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|--------------|
| GET | `/stats` | Get dashboard statistics | Yes |

### Settings Routes (`/api/admin/settings`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|--------------|
| GET | `/` | Get current settings | Yes |
| PUT | `/` | Update settings | Yes |

---

## 🌐 Frontend Pages

### 1. Landing Page (`index.html`)

The main entry point featuring:
- **Hero Section**: Compelling headline and CTA
- **Quick Contact Form**: Embedded lead capture
- **Services Overview**: Brief service descriptions
- **Testimonials Slider**: Client reviews carousel
- **Statistics Counter**: Animated numbers
- **Call to Action**: Conversion-focused section

### 2. Meeting Scheduler (`meeting.html`)

The core booking interface with:
- **Interactive Calendar**: Navigate months, select dates
- **Time Slot Selection**: Choose from available times
- **Booking Form**: Capture client details
- **Confirmation Display**: Booking confirmation feedback

### 3. About Us (`about.html`)

Company information page:
- Company story and mission
- Team member showcase
- Company values and approach

### 4. Services (`services.html`)

Detailed service offerings:
- IT Consulting
- Software Development
- System Integration
- Technical Support

### 5. Case Studies (`casestudies.html`)

Success stories showcase:
- Project descriptions
- Client testimonials
- Results achieved

### 6. Blog (`blog.html`)

Content hub:
- Article listings
- Category filtering
- Reading time estimates

### 7. Contact (`contact.html`)

Contact information and form:
- Contact details display
- Inquiry form
- Map integration area

---

## 👨‍💼 Admin Dashboard

The admin dashboard (`admindashboard.html`) provides comprehensive management capabilities:

### Dashboard Home
- Total bookings statistics
- Recent bookings list
- Quick action buttons

### Bookings Management
- View all bookings in tabular format
- Filter by status, date range
- Update booking status (Pending → Confirmed → Completed)
- Delete unwanted bookings

### Contact Messages
- View all inquiry submissions
- Mark as read/unread
- Delete spam/invalid entries

### Newsletter Subscribers
- View subscriber list
- Export subscriber emails
- Remove unsubscribed users

### Blog Management
- Create new blog posts with rich content
- Edit existing articles
- Publish/unpublish posts
- Manage featured images

### Settings Configuration
- **Consultation Hours**: Define available time ranges
- **Booking Rules**: Set slot duration, buffer times
- **Email Templates**: Customize confirmation emails

---

## ⚙️ Configuration

### Database Settings

The application uses PostgreSQL with the following main tables:
- `admins` - Admin user accounts
- `bookings` - Consultation appointments
- `contacts` - Contact form submissions
- `newsletters` - Newsletter subscribers
- `blogs` - Blog posts
- `settings` - System configuration

### Booking Settings

Configure via admin dashboard or database:
```json
{
  "consultationHours": {
    "start": "09:00",
    "end": "17:00"
  },
  "slotDuration": 60,
  "bufferTime": 15,
  "workingDays": [1, 2, 3, 4, 5]
}
```

### Email Configuration

The system uses Brevo (Sendinblue) for email delivery. Configure:
- API Key in `.env`
- Sender email and name
- Email templates in `backend/utils/emailservice.js`

---

## 🗄 Database Schema

### admins Table
```sql
CREATE TABLE admins (
  id SERIAL PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(20) DEFAULT 'admin',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### bookings Table
```sql
CREATE TABLE bookings (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL,
  company VARCHAR(100),
  notes TEXT,
  date DATE NOT NULL,
  time_slot VARCHAR(10) NOT NULL,
  status VARCHAR(20) DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### contacts Table
```sql
CREATE TABLE contacts (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL,
  phone VARCHAR(20),
  subject VARCHAR(200),
  message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### newsletters Table
```sql
CREATE TABLE newsletters (
  id SERIAL PRIMARY KEY,
  email VARCHAR(100) UNIQUE NOT NULL,
  subscribed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### blogs Table
```sql
CREATE TABLE blogs (
  id SERIAL PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  slug VARCHAR(200) UNIQUE NOT NULL,
  content TEXT NOT NULL,
  excerpt TEXT,
  image_url VARCHAR(500),
  author VARCHAR(100),
  category VARCHAR(50),
  status VARCHAR(20) DEFAULT 'draft',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### settings Table
```sql
CREATE TABLE settings (
  id SERIAL PRIMARY KEY,
  key VARCHAR(50) UNIQUE NOT NULL,
  value TEXT,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## 📧 Email Service

### Configuration

The email service is configured in `backend/utils/emailservice.js` and uses Brevo (Sendinblue):

```javascript
// Email service features:
- sendBookingConfirmation() - Sends booking confirmation to client
- testEmailService() - Tests email configuration
```

### Email Templates

Customize email templates in `emailservice.js`:
- Booking confirmation email
- Admin notification email

### Testing Emails

```bash
# Use the test endpoint
POST /api/bookings/testemail
```

---

## 📖 Usage Guide

### For Visitors/Clients

1. **Browse Services**: Visit the landing page to learn about available services
2. **Schedule Consultation**: Click "Start a Conversation" or navigate to Meeting page
3. **Select Date & Time**: Choose an available slot from the calendar
4. **Fill Contact Form**: Provide your name, email, company, and notes
5. **Receive Confirmation**: Get instant feedback and email confirmation

### For Administrators

1. **Access Dashboard**: Navigate to `admindashboard.html`
2. **Login**: Use admin credentials
3. **Manage Bookings**: 
   - View incoming bookings
   - Update status (Confirm, Complete, Cancel)
   - Filter by date or status
4. **Handle Inquiries**: Review and respond to contact form submissions
5. **Publish Content**: Create blog posts and case studies
6. **Configure Settings**: Adjust consultation hours and booking rules

---

## 🔧 Troubleshooting

### Common Issues

#### 1. Database Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:5432
```
**Solution**: Ensure PostgreSQL is running and credentials are correct in `.env`

#### 2. Email Not Sending
```
Error: Email send failed
```
**Solution**: 
- Verify Brevo API key is correct
- Check email sender is verified in Brevo
- Review sending limits

#### 3. CORS Errors
```
Access to fetch blocked by CORS policy
```
**Solution**: Update `FRONTEND_URL` in `.env` to match your frontend URL

#### 4. JWT Token Expired
```
401 Unauthorized - Token expired
```
**Solution**: Log out and log back in to get a fresh token

#### 5. Double Booking Error
```
This time slot is already booked
```
**Solution**: The slot was just taken; select a different time

### Development Tips

- Use `npm run dev` for auto-reload during development
- Check server logs for error details
- Use Postman or curl to test API endpoints
- Clear browser cache after CSS changes

---

## 📝 License

This project is licensed under the **MIT License**.

```
MIT License

Copyright (c) 2024 Konsult/NOVUS

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## 🙋 Support & Contributing

### Support

For issues and questions:
1. Check the [Troubleshooting](#troubleshooting) section
2. Review API documentation
3. Examine server logs for error messages

### Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 🔮 Future Enhancements

Planned features for future releases:
- [ ] User authentication for clients
- [ ] Online payment integration
- [ ] Calendar sync (Google Calendar, Outlook)
- [ ] SMS notifications
- [ ] Multi-language support
- [ ] Mobile app
- [ ] Analytics dashboard
- [ ] Video conferencing integration

---

## 📞 Contact

- **Project Name**: Konsult (NOVUS)
- **Website**: [Your Website URL]
- **Email**: support@konsult.example.com

---

<p align="center">
  <strong>Built with ❤️ using Node.js, Express, and PostgreSQL</strong>
</p>
