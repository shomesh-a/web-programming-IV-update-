# EXPERIMENT 05

## Title
Form Validation and Error Handling in React.js

## Aim
To develop a form using React.js with form validation and error handling to ensure that users enter valid information before submitting the form.

## Algorithm
1. Start the experiment.
2. Create a new React application using Vite.
3. Open the project in Visual Studio Code.
4. Create a form with name, email, and password fields.
5. Use React state to store the user input values.
6. Validate the form fields when the user submits the form.
7. Check whether all fields contain valid information.
8. Display error messages for invalid inputs.
9. Display a success message when all inputs are valid.
10. Run the application and test the form.
11. Stop the application.

## Software Required
- Node.js
- React.js
- Visual Studio Code
- Web Browser
- HTML and CSS

## Program

**Step 1: Create React Project**

```bash
npm create vite@latest form-validation -- --template react
cd form-validation
npm install
npm run dev
```

**Step 2: Create App.jsx**

```jsx
import React, { useState } from 'react';

function App() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    setError('');
    setSuccess('');

    if (!name || !email || !password) {
      setError('All fields are required!');
      return;
    }

    if (!email.includes('@')) {
      setError('Enter a valid email address!');
      return;
    }

    if (password.length < 6) {
      setError('Password must contain at least 6 characters!');
      return;
    }

    setSuccess('Form Submitted Successfully!');
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>React Form Validation</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <br /><br />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <br /><br />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <br /><br />

        <button type="submit">Submit</button>
      </form>

      {error && (
        <p style={{ color: 'red' }}>{error}</p>
      )}

      {success && (
        <p style={{ color: 'green' }}>{success}</p>
      )}
    </div>
  );
}

export default App;
```

## Output

**Form Display:**

```text
React Form Validation

Enter Name
Enter Email
Enter Password

[ Submit ]
```

**Error Message:**

```text
All fields are required!
```

**Invalid Email Message:**

```text
Enter a valid email address!
```

**Invalid Password Message:**

```text
Password must contain at least 6 characters!
```

**Successful Submission:**

```text
Form Submitted Successfully!
```

## Result
Thus, form validation and error handling were successfully implemented using React.js. The application validates user inputs and displays appropriate error and success messages.

## Date of Submission
DD/MM/YYYY