# GreenNest
## 📌 Project Overview

**GreenNest** is a modern, single-page web application designed for indoor plant enthusiasts.
It helps users explore indoor plants, learn plant care tips, purchase plants, and book expert consultations — all in a calm, nature-inspired interface.

The application focuses on **usability, authentication security, and smooth SPA navigation** to deliver a seamless user experience.


## 🎯 Project Goals

1. Build a **responsive and visually appealing** plant care & store platform
2. Implement **secure Firebase Authentication** (Login, Signup, Google Sign-In, Forgot Password)
3. Fetch plant data from **JSON files** for listings
4. Protect sensitive routes (Plant Details, My Profile)
5. Maintain **Single Page Application (SPA)** behavior with smooth navigation

---

## 🧩 Core Features & Functional Requirements

### 1️⃣ Layout Structure

#### 🔹 Navbar

* Logo: **GreenNest**
* Navigation Links:

  * Home
  * Plants
  * My Profile
* Conditional Rendering:

  * **Logged in:** User avatar + dropdown (displayName, Logout)
  * **Logged out:** Login & Register buttons

#### 🔹 Footer

* Quick Links: About, Contact, Privacy Policy
* Social Media Icons: Instagram, Facebook, Pinterest
* Copyright:

  ```
  © 2025 GreenNest. All rights reserved.
  ```

✔ Navbar and Footer remain visible on all routes
✔ No reload or crash issues during route changes

---

### 2️⃣ JSON Data Setup

A `plants.json` file contains **at least 6 indoor plant objects** with the following fields:

```json
{
  "plantId": 1,
  "plantName": "Snake Plant",
  "category": "Air Purifier",
  "price": 18,
  "rating": 4.8,
  "availableStock": 10,
  "careLevel": "Easy",
  "description": "A hardy plant that purifies indoor air and thrives in low light.",
  "image": "https://i.postimg.cc/example1.png",
  "providerName": "UrbanGreen Studio"
}
```

---

### 3️⃣ Home Page Sections

* **Hero Section**

  * Animated slider using Swiper.js / Framer Motion
  * Nature-inspired plant slogans
* **Top Rated Indoor Plants**

  * Plant cards (Image, Name, Price, Rating)
  * “View Details” button
* **Plant Care Tips**

  * Watering, sunlight, fertilizing tips (static / fake JSON)
* **Meet Our Green Experts**

  * 3–4 experts with image, name & specialization
* **Extra Section (Optional)**

  * 🌱 *Eco Decor Ideas* / *Plant of the Week*

---

### 4️⃣ Plant Details Page (Protected Route)

🔒 Accessible **only for logged-in users**

* Redirects unauthenticated users to Login
* Redirects back after successful login
* Displays:

  * Large plant image
  * Name, description, price, rating, stock
* **Book Consultation Form**

  * Name
  * Email
  * “Book Now” button
* On submit:

  * Show success toast
  * Clear form fields

---

### 5️⃣ Authentication System

#### 🔐 Login Page

* Fields:

  * Email
  * Password
  * Forgot Password
* Features:

  * Email/Password login
  * Google Sign-In
  * Redirect to intended route or Home
  * Error handling with toast messages

#### 📝 Signup Page

* Fields:

  * Name
  * Email
  * Photo URL
  * Password
* Password Validation:

  * At least **1 uppercase letter**
  * At least **1 lowercase letter**
  * Minimum **6 characters**
* Features:

  * Google Sign-In
  * Error handling with toast
  * Redirect to Home on success

🚫 Email verification is intentionally **not implemented** to avoid inconvenience during evaluation.

---

### 6️⃣ My Profile Page

* Displays:

  * User Name
  * Email
  * Profile Photo
* **Update Profile**

  * Update `displayName` & `photoURL`
  * Uses Firebase `updateProfile()` method
* Profile changes reflect only after saving

---

## ⚙️ Technologies Used

* **Frontend:** React, Tailwind CSS, DaisyUI
* **Routing:** React Router DOM
* **Authentication:** Firebase Authentication
* **State Management:** React Context API
* **Animations:** Swiper.js / Framer Motion
* **Hosting:** Firebase Hosting

---

## 🚧 Challenges Faced

1. Implementing `updateProfile()` for real-time profile updates
2. Handling **Forgot Password** flow with Gmail redirect
3. Password show/hide toggle on Login & Signup pages
4. Designing an extra homepage section with creative value

---

##  Links

* 🔗 **Live Site:** [https://greennest-fc529.web.app/](https://greennest-fc529.web.app/)

