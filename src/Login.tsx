// import React, { useState } from "react";
// import axios from "axios";
// import Register from "./Register";
// import { useFormik } from "formik";
// import * as Yup from "yup";

// interface User {
//   id: number;
//   name: string;
//   email: string;
//   password: string;
//   role: "user" | "admin";
// }

// interface Props {
//   onLoginSuccess: (user: User) => void;
// }

// const Login: React.FC<Props> = ({ onLoginSuccess }) => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const [showRegister, setShowRegister] = useState(false);

//   const handleLogin = async () => {
//     try {
//       const response = await axios.get<User[]>("http://localhost:3001/users");
//       const users = response.data;

//       const userByEmail = users.find(u => u.email === email);

//       if (!userByEmail) {
//         // המייל לא קיים – מציגים הודעה להרשמה
//         setError("המייל לא קיים! כדאי להרשם.");
//         // אופציונלי: מציגים את מסך ההרשמה מיד
//         setTimeout(() => setShowRegister(true), 1500);
//         return;
//       }

//       // המייל קיים – בודקים סיסמה
//       if (userByEmail.password !== password) {
//         setError("סיסמה שגויה");
//         return;
//       }

//       // הכל תקין – התחברות
//       setError("");
//       onLoginSuccess(userByEmail);

//     } catch (err) {
//       console.log(err);
//       setError("שגיאה בשרת");
//     }
//   };

//   if (showRegister) {
//     return <Register onRegisterSuccess={() => setShowRegister(false)} />;
//   }

//   return (
//     <div style={{ padding: 20 }}>
//       <h2>Login - התחברות</h2>
//       <input
//         type="email"
//         placeholder="אימייל"
//         value={email}
//         onChange={e => setEmail(e.target.value)}
//       /><br /><br />
//       <input
//         type="password"
//         placeholder="סיסמה"
//         value={password}
//         onChange={e => setPassword(e.target.value)}
//       /><br /><br />
//       <button onClick={handleLogin}>התחבר</button>
//       <button onClick={() => setShowRegister(true)} style={{ marginLeft: 10 }}>
//         הרשמה
//       </button>
//       {error && <p style={{ color: "red" }}>{error}</p>}
//     </div>
//   );
// };

// export default Login;



import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";
import PasswordInput from "./PasswordInput";

interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  role: "user" | "admin";
}

interface Props {
  onLoginSuccess: (user: User) => void;
  onGoToRegister: () => void;
}

const Login: React.FC<Props> = ({ onLoginSuccess, onGoToRegister }) => {
  const formik = useFormik({
    initialValues: { email: "", password: "" },
    validationSchema: Yup.object({
      email: Yup.string().email("אימייל לא תקין").required("שדה חובה"),
      password: Yup.string().required("שדה חובה")
    }),
    onSubmit: async (values, { setErrors, setSubmitting }) => {
      try {
        const response = await axios.get<User[]>("http://localhost:3001/users");
        const user = response.data.find(u => u.email === values.email && u.password === values.password);

        if (!response.data.some(u => u.email === values.email)) {
          setErrors({ email: "האימייל אינו קיים, אנא הרשם" });
        } else if (!user) {
          setErrors({ password: "סיסמה שגויה" });
        } else {
          onLoginSuccess(user);
        }

      } catch (err) {
        console.log(err);
        setErrors({ email: "שגיאה בשרת" });
      } finally {
        setSubmitting(false);
      }
    }
  });

  return (
    <div style={{ padding: 20 }}>
      <h2>Login - התחברות</h2>
      <form onSubmit={formik.handleSubmit}>
        <div>
          <input
            type="email"
            name="email"
            placeholder="אימייל"
            {...formik.getFieldProps("email")}
          />
          {formik.touched.email && formik.errors.email && (
            <div style={{ color: "red" }}>{formik.errors.email}</div>
          )}
        </div>
        <br />
        <div>
          <PasswordInput
            name="password"
            value={formik.values.password}
            onChange={formik.handleChange}
            placeholder="סיסמה"
          />
          {formik.touched.password && formik.errors.password && (
            <div style={{ color: "red" }}>{formik.errors.password}</div>
          )}
        </div>
        <br />
        <button type="submit" disabled={formik.isSubmitting}>התחבר</button>
      </form>
      <p>
        אין לך חשבון? <span style={{ color: "blue", cursor: "pointer" }} onClick={onGoToRegister}>הרשמי כאן</span>
      </p>
    </div>
  );
};

export default Login;
