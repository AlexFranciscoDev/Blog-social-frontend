# 💻 Blog Social Frontend

Frontend for a social blog platform built with React and Vite.

This application connects to a custom backend API and provides the user interface for authentication, profiles, posts and comments.

---

## 🚀 Technologies

- React
- Vite
- React Router
- Formik
- Yup
- React Icons
- Lottie animations
- React Time Ago

---

## ✨ Features

- User authentication (signup & login)
- Profile management
- Create, edit and delete posts
- View posts feed
- Post detail page
- Comments and replies
- Image uploads
- Form validation with Formik + Yup
- Responsive UI

---

## 🔐 Authentication

Authentication is handled via JWT tokens provided by the backend API.

Protected routes restrict access to authenticated users for actions such as:

- creating posts
- editing profiles
- commenting

---

## 🌐 API Integration

The frontend communicates with a custom Express + MongoDB backend API.

Main flows include:

- login and registration
- fetching paginated posts
- viewing single posts
- creating comments and replies
- uploading profile and post images

---

## 📚 What I Learned

- Building a modern React SPA with Vite
- Managing form validation with Formik and Yup
- Connecting a frontend to a custom REST API
- Structuring medium-size React applications

---

## ⚡ Architecture Considerations

- API communication is separated from UI logic
- Form validation is handled centrally with Yup
- Routing is managed with React Router for scalable navigation
- Testing ensures key components behave correctly

---

## 🔮 Improvements

- Add global state management
- Improve error handling UX
- Add optimistic UI updates
- Improve accessibility
- Add dark mode
- Expand test coverage
- Add testing

---

## ▶️ Running the Project

Clone the repository:

```bash
git clone https://github.com/AlexFranciscoDev/Blog-social-frontend.git
```

Install independencies
```
npm install
```

Run development server:
```
npm run dev
```

## Related repository
[Backend](https://github.com/AlexFranciscoDev/blog-social)

## Preview
![Social-blog-demo](https://raw.githubusercontent.com/AlexFranciscoDev/Blog-social-frontend/main/public/social-blog.gif)

