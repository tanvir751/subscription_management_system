# Subscription Management System

A full-stack **Laravel + React + Tailwind CSS** application for managing users, vendors, subscription plans, and products.  
This system allows users to browse vendors, subscribe to plans, and manage their accounts, while admins can manage vendors, plans, and users.

---

## 🔗 GitHub Repository

You can find the project here:  
[https://github.com/tanvir751/subscription_management_system](https://github.com/tanvir751/subscription_management_system.git)

---

## 🚀 Features

- User registration, Vendor registration, login, and management
- Vendor management
- Subscription plans and products
- Admin dashboard for managing admins, users, vendors, and subscriptions
- Laravel 12 + React + Inertia.js + Tailwind CSS
- Database seeder for testing with fake data
- Simple and clean UI for both users and admins

---

## 💻 Installation Guide

Follow these steps to set up the project locally.

### 1. Clone the Repository

git clone https://github.com/tanvir751/subscription_management_system.git
cd subscription_management_system

### 2. Install Backend Dependencies

composer install

### 3. Install Frontend Dependencies

npm install

### 4. Environment Setup

Copy the example environment file and update your database credentials:
cp .env.example .env

Edit `.env` to set your database connection details.

### 5. Generate Application Key

php artisan key:generate

### 6. Run Database Migrations

php artisan migrate

### 7. Seed the Database

php artisan db:seed

### 8. Build Frontend Assets

npm run dev

### 9. Serve the Application

php artisan serve

Open your browser and visit:
http://127.0.0.1:8000

---

## 🔐 Login Details

### Admin Login

http://127.0.0.1:8000/admin/login

- Use any seeded admin email.
- Default password: `password123`

### User & Vendor Login

http://127.0.0.1:8000/login

- Default password: `password123`
