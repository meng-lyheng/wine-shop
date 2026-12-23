# WineShop Vue 3 Mini Project

A classroom WineShop catalogue and Vue Router / Form Handling demonstration.

## Technologies
- Vue 3 (`<script setup>` / Composition API)
- Vue Router 4
- JavaScript
- Tailwind CSS 4 + Vite
- Browser LocalStorage for demonstration records

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (normally `http://localhost:5173`).

## Main pages
- `/` Home
- `/about` About
- `/products` Product catalogue
- `/products/:id` Product detail (dynamic route)
- `/categories` Categories
- `/search?q=red` Search with query parameter
- `/featured` Featured products
- `/new-arrivals` New arrivals
- `/contact` Contact form
- `/profile` User profile form
- `/register` Registration form
- `/login` Login form
- `/customers` Customer Registration + CRUD table
- `/product-management` Product form + CRUD table
- `/feedback` Feedback form + CRUD

## Form handling concepts
The forms demonstrate `ref()`, `computed()`, `v-model`, `@submit.prevent`, `@input`, `@change`, native HTML validation, custom validation messages, conditional rendering, `v-for`, and LocalStorage.

## Important classroom-demo notice
This project has no backend, server authentication, authorization, or database. LocalStorage is editable by the browser user and is not secure storage. Do not enter real passwords, payment details, or sensitive personal information. All catalogue records and contact details are fictional samples.

## Account and checkout UI simulation

This classroom build includes standalone `/login` and `/register` screens, a `/payment-method` demo preference form, and `/demo-checkout/:id`. Product cards and product details provide a **Try Checkout Demo** action. The route guard demonstrates this sequence:

1. A signed-out visitor is sent to the standalone Login or Register screen.
2. After login, a visitor without a saved demo preference is sent to Payment Method.
3. After selecting a simulated option, the visitor returns to the demo checkout screen.
4. Completing the UI simulation stores a local demo record only.

No real purchase, order fulfilment, card/bank credential collection, or payment processing is implemented. The app uses browser LocalStorage for classroom demonstration only. Do not enter real passwords or financial information.
