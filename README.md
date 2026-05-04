# Zerostock - Inventory Management App

A full-stack inventory management system that allows users to search, create, update, and delete products, along with supplier-based inventory aggregation.

---

## 🚀 Features

* 🔍 Search products with filters (name, category, price range)
* ➕ Add new products
* ✏️ Edit existing products
* ❌ Delete products
* 📊 View inventory grouped by suppliers (total value calculation)
* ⚡ Optimized API calls (debounce, request cancellation, deduplication)

---

## 🛠️ Tech Stack

**Frontend**

* React
* Zustand (state management)
* React Hook Form
* Tailwind CSS
* Axios

**Backend**

* Node.js
* Express
* PostgreSQL (Neon DB)

---

## 📦 Database Schema

### Suppliers

* supplier_id (PK)
* name
* city

### Inventory

* id (PK)
* supplier_id (FK)
* product_name
* quantity
* price
* category
* image_url

---

## 🔎 Search Logic

* Case-insensitive product name search
* Supports multiple filters (category, minPrice, maxPrice)
* Returns all results if no filters applied
* Handles invalid price ranges

---

## ⚡ Performance Optimizations

* Debounced search input
* Request cancellation using AbortController
* Avoid duplicate API calls
* Force refresh after mutations (create/update/delete)

---

## ▶️ Setup

1. Install dependencies

```bash
npm install
```

2. Run backend

```bash
npm run server
```

3. Run frontend

```bash
npm run dev
```

---

## 💡 Future Improvements

* Pagination & sorting
* Better UI states (skeleton loaders)
* Optimistic UI updates
* Authentication system

---
