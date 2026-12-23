# Experiment 5: Form Validation & Error Handling in React

## 1. AIM
To implement client-side form validation, inline error alerts, API loading/error states in React, and synchronized backend validation and HTTP error handling in **TravelMate**.

---

## 2. ALGORITHM
1. **Client-Side Auth Form Validation (`AuthPage` in `App.jsx`):**
   - Enforce HTML5 attributes (`required`, `minLength="2"`, `minLength="8"`, `type="email"`).
   - On submit, clear previous errors (`setError('')`), verify `form.password === form.confirmPassword` during registration, and verify `form.password.length >= 8`.
   - Disable the submit button (`disabled={busy}`) while the Axios request is in flight.
   - Catch Axios errors and display `err.response?.data?.message` or a fallback connection message inside `<p className="form-error" role="alert">`.
2. **Client-Side Video Form Validation (`TravelVideos` in `App.jsx`):**
   - Check if a raw file was selected (`file`) and prompt for a hosted video URL instead.
   - Verify `form.url` is provided before calling `POST /api/videos`.
   - Display validation or server errors in `<p className="form-error">`.
3. **API Loading & Error Handling (`useData` & `DestinationDetails`):**
   - Track `loading` and `error` states in `useData(path)` and render `.notice` / `.notice.error` / `.empty-state` UI feedback.
4. **Server-Side Validation & Error Responses (`backend/routes/`):**
   - Validate inputs in `userRoutes.js` (`400` invalid input, `409` duplicate email, `401` invalid credentials) and `destinationRoutes.js` (`400` missing search query or Mongoose validation error, `404` missing ID).

---

## 3. SOFTWARE REQUIRED
- **Frontend:** React (`^19.3.1`), Axios (`^1.22.0`), Vite (`^8.4.3`)
- **Backend:** Node.js, Express.js (`^5.3.0`), Mongoose (`^9.13.6`)
- **Database:** MongoDB / MongoDB Atlas

---

## 4. PROGRAM

### Auth Form Validation & Error Handling (`Source Code/frontend/src/App.jsx` excerpt)
```jsx
function AuthPage({ register = false }) {
  const { signIn } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async e => {
    e.preventDefault();
    setError('');
    if (register && form.password !== form.confirmPassword) {
      return setError('Passwords do not match.');
    }
    if (form.password.length < 8) {
      return setError('Use a password with at least 8 characters.');
    }
    setBusy(true);
    try {
      const { data } = await axios.post(
        `${API}/users/${register ? 'register' : 'login'}`,
        register ? { name: form.name, email: form.email, password: form.password } : { email: form.email, password: form.password }
      );
      signIn(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not connect to TravelMate. Check the backend and try again.');
    } finally {
      setBusy(false);
    }
  };
  // Renders <p className="form-error" role="alert">{error}</p>
}
```

### Video Form Validation (`Source Code/frontend/src/App.jsx` excerpt)
```jsx
const submitVideo = async e => {
  e.preventDefault();
  setFormError('');
  const file = e.currentTarget.elements.videoFile.files[0];
  if (file) return setFormError('Raw file uploads need a storage provider. Add a hosted video URL to publish this video.');
  if (!form.url) return setFormError('Enter a hosted video URL to publish.');
  setSending(true);
  try {
    const response = await axios.post(`${API}/videos`, form);
    data.unshift(response.data.data);
    setForm({ title: '', destination: '', url: '' });
    setShow(false);
  } catch (err) {
    setFormError(err.response?.data?.message || 'Could not save video details.');
  } finally {
    setSending(false);
  }
};
```

*(Complete source code is available in `EXP 5/Source Code/frontend/` and `EXP 5/Source Code/backend/`.)*

---

## 5. OUTPUT
- Submitting mismatched passwords in the registration form displays the inline `.form-error` alert (`Passwords do not match.`) without sending a request.
- Submitting invalid credentials displays the backend's `401` message (`Email or password is incorrect.`).
- Selecting a local video file or omitting a URL in Travel Videos displays a clear validation error.
- **Captured Screenshot:** [`Output/exp5-form-validation.png`](./Output/exp5-form-validation.png) — Live React form validation error alert.

---

## 6. RESULT
Client-side form validation, loading/error UI states, and synchronized backend HTTP error handling were successfully implemented and verified in **TravelMate**.
