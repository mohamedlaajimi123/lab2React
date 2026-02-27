# Lab 2: React State and Forms

This project is a comprehensive exploration of **React State Management**, **Controlled Components**, and **Lifting State Up**. It demonstrates how to handle user input, manage complex object states, and synchronize data across multiple sibling components.

## 🚀 How to Run
1. Clone the repository
2. Install dependencies: `npm install`
3. Start the development server: `npm run dev`

---

## 📚 Concepts Recap

### 1. Simple & Object State
We used the `useState` hook to manage both primitive values (like counters) and complex objects (like application settings). 
* **Key Learning:** When updating objects, we used the spread operator `(...settings)` to ensure we didn't mutate or lose existing state.

### 2. Events & Real-time UI
We implemented various event handlers to make the UI interactive:
* **Click Events:** Tracking clicks and building a calculator.
* **Change Events:** Using `onChange` to create a "Text Echo" that calculates word and character counts in real-time.

### 3. Controlled Components & Forms
We built several forms where React is the "single source of truth."
* **Form Validation:** Implemented custom validation logic for emails and passwords.
* **Touch Tracking:** Used `onBlur` to show error messages only after a user interacts with a field.
* **Submission:** Used `e.preventDefault()` to handle data without refreshing the page.

### 4. Lifting State Up
The most advanced part of the lab involved moving state from children to a common parent.
* **Thermostat:** Shared a temperature value between a display and a control component.
* **Fruit Basket:** Managed an array of items across a list and an addition form.
* **Shopping Cart:** Created a global `cart` state in `App.js` shared by a Product List, a Shopping Cart, and a Checkout component.

---

## 🛠️ Components Checklist
- [x] **Counter**: Basic state increment/decrement.
- [x] **TextEcho**: Real-time text analysis.
- [x] **Calculator**: Multiple operations on a single state.
- [x] **SignupFormWithValidation**: Professional form handling.
- [x] **Thermostat**: Basic state lifting.
- [x] **FruitBasket**: Array manipulation in parent state.
- [x] **Shopping System**: Complex e-commerce state logic.