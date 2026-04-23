# 📝 Notes App (React)

A simple and functional **Notes Application** built with **React (Vite)**. This app allows users to create, edit, and delete notes with data persistence using localStorage.

---

## 🚀 Features

* ➕ Create notes
* ✏️ Edit existing notes
* ❌ Delete notes
* 💾 Data persistence using localStorage
* 🧾 Controlled form inputs
* ⚡ Instant UI updates

---

## 🧱 Project Structure

```
notes-app/
│
├── src/
│   ├── components/
│   │   ├── NoteForm.jsx
│   │   ├── NoteList.jsx
│   │   └── NoteItem.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── package.json
└── vite.config.js
```

---

## ⚙️ Installation & Setup

### 1. Create Project

```bash
npm create vite@latest notes-app
cd notes-app
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Run the App

```bash
npm run dev
```

---

## 🧠 How It Works

### 1. Add Note

* User enters title and content
* Form submission updates state

### 2. Edit Note

* Clicking "Edit" loads note into form
* Updates existing note

### 3. Delete Note

* Removes note from state

### 4. Persistence

```js
localStorage.setItem("notes", JSON.stringify(notes));
```

---

## 🔄 App Flow

```
User enters note
      ↓
Clicks Add
      ↓
Note stored in state
      ↓
Saved in localStorage
      ↓
Displayed in list
```

---

## 🧠 Concepts Covered

* React Hooks (`useState`, `useEffect`)
* Controlled Components
* Form Handling
* Lifting State Up
* Conditional Rendering
* LocalStorage persistence

---

## ⚠️ Important Notes

* Data is stored in browser (localStorage)
* No backend/database used
* Data will be lost if browser storage is cleared

---

## 💡 Optional Enhancement (Markdown Support)

Install:

```bash
npm install marked
```

Usage:

```js
import { marked } from "marked";

<p dangerouslySetInnerHTML={{ __html: marked(note.content) }} />
```

---

## 💡 Future Improvements

* 🔍 Search notes
* 📌 Pin important notes
* 🎨 Dark mode
* ☁️ Backend integration (save notes in DB)
* 🏷️ Tags & categories

---

## 🎯 Learning Outcome

By building this project, you will:

* Understand controlled components
* Learn form handling in React
* Manage application state effectively
* Persist data in browser storage

---

## 🏁 Conclusion

This project is a great beginner-to-intermediate level application that helps you understand core React concepts and prepares you for real-world applications.

---

## 📄 License

Free to use for learning and personal projects.
