# 💼 JobPortal – Find Your Next Opportunity

A modern and responsive **Job Portal Application** built with **React.js** that helps job seekers explore job opportunities, discover companies, save their favourite jobs, and manage their job applications.

The application includes user authentication, job searching and filtering, company listings, job details, saved jobs, application tracking, user profile management, and persistent state management using Redux Toolkit and Redux Persist.

---

## 🚀 Live Demo

> **Live Demo:** Not deployed yet.

---

## 📸 Screenshots

<!-- Add your project screenshots inside a screenshots folder and update these paths. -->

## Home Page

<!-- ![Home](./screenshots/home.png) -->

## Login

<!-- ![Login](./screenshots/login.png) -->

## Register

<!-- ![Login](./screenshots/register.png) -->

## All Jobs

<!-- ![All Jobs](./screenshots/all-jobs.png) -->

## Companies

<!-- ![Companies](./screenshots/companies.png) -->

## Job Details

<!-- ![Job Details](./screenshots/job-details.png) -->

## Saved Jobs

<!-- ![Saved Jobs](./screenshots/saved-jobs.png) -->

## My Applications

<!-- ![My Applications](./screenshots/my-applications.png) -->

## My Profile

<!-- ![My Profile](./screenshots/my-profile.png) -->

## Mobile Responsive Design

<!-- ![Mobile View](./screenshots/mobile-view.png) -->

---

## ✨ Features

### 🏠 Home Page
- Responsive landing page.
- Display total available jobs.
- Display total registered candidates.
- Display total companies.
- Featured job listings.
- Featured companies section.
- Why Choose Us section.

### 🔐 User Authentication
- User Registration.
- User Login.
- Logout functionality.
- Persistent authentication state.
- Protected routes for authenticated users.
- Redirect users to their originally requested page after login.

### 🔍 Job Search & Filtering
- Browse available job opportunities.
- Search jobs by keywords.
- Filter jobs by location.
- Filter jobs by job category.
- View jobs posted by specific companies.

### 🏢 Company Management
- Explore available companies.
- View company information.
- Browse jobs posted by individual companies.

### 💼 Job Details
- View detailed job descriptions.
- Display company information.
- View job requirements and responsibilities.
- Save and remove jobs from favourites.
- Apply for available job opportunities.

### ❤️ Saved Jobs
- Save favourite job listings.
- Remove saved jobs.
- View all saved jobs.
- Prevent duplicate saved job entries.

### 📝 Job Applications
- Apply for jobs using an application form.
- Submit personal information and resume details.
- Prevent users from applying for the same job multiple times.
- Track submitted applications.
- View application status.
- Withdraw submitted applications.

### 👤 User Profile
- View user profile information.
- Update profile photo.
- Update personal information.
- Edit name, email, phone number, and location.

### 💾 State Persistence
- Redux Toolkit for centralized state management.
- Redux Persist for maintaining application state.
- Persist user registration and authentication information.
- Maintain application data across page reloads.
- Persist saved jobs and other configured Redux state.

### 📱 Responsive Design
- Desktop.
- Tablet.
- Mobile.
- Responsive navigation.
- Mobile-friendly job filters.
- Responsive job cards and layouts.

---

## 🛠️ Tech Stack

- **React 19** – Building user interfaces.
- **JavaScript (ES6+)** – Application logic and functionality.
- **TypeScript** – Type safety in Redux store and selected feature files.
- **Vite** – Development environment and build tool.
- **Tailwind CSS v4** – Responsive styling and UI design.
- **Redux Toolkit** – Centralized state management.
- **Redux Persist** – Persisting Redux state across page reloads.
- **React Router v7** – Client-side routing and navigation.
- **React Icons** – Icons and visual elements.
- **React Multi Carousel** – Responsive carousel components.
- **HTML5 & CSS3** – Application structure and styling.

---

## 📂 Folder Structure

```text
JobPortal/
│
├── public/
│
├── src/
│   ├── app/
│   │
│   ├── assets/
│   │
│   ├── components/
│   │
│   ├── features/
│   │   ├── applications/
│   │   ├── auth/
│   │   ├── jobs/
│   │   └── savedJobs/
│   │
│   ├── pages/
│   │   ├── AllJobs.jsx
│   │   ├── Application.jsx
│   │   ├── Companies.jsx
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── MyApplications.jsx
│   │   ├── MyProfile.jsx
│   │   ├── Register.jsx
│   │   └── SavedJobs.jsx
│   │
│   ├── popups/
│   │
│   ├── App.tsx
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.ts
└── README.md
```

---

## ⚙️ Installation

### Clone the repository

```bash
git clone https://github.com/KomalpreetDev/JobPortal.git
```

### Go to project folder

```bash
cd JobPortal
```

### Install dependencies

```bash
npm install
```

### Run the application

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

### Create production build

```bash
npm run build
```

---

## 🎯 What I Learned

This project helped me strengthen my understanding of:

- React Components and Props.
- React Hooks and State Management.
- JavaScript and TypeScript.
- Redux Toolkit and Redux Slices.
- Redux Persist.
- React Router and Protected Routes.
- User Authentication and Authorization Flow.
- CRUD Operations.
- Search and Filtering Functionality.
- Managing User-Specific Data.
- Form Handling and Validation.
- Responsive Web Design using Tailwind CSS.
- Component Reusability.
- State Persistence.
- Managing Complex Application State.

---

## 👨‍💻 Author

**Komalpreet Singh**

- GitHub: https://github.com/KomalpreetDev

---

## 📄 License

No license specified.
