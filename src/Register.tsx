// import React, { useState } from "react";
// import axios from "axios";
// import { useFormik } from "formik";
// import * as Yup from "yup";

// interface Props {
//   onRegisterSuccess: () => void;
// }

// const Register: React.FC<Props> = ({ onRegisterSuccess }) => {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");

//   const handleRegister = async () => {
//     if (!name || !email || !password) {
//       setError("כל השדות חובה למלא");
//       return;
//     }

//     try {
//       // קודם בודקים אם המשתמש כבר קיים
//       const response = await axios.get(`http://localhost:3001/users?email=${email}`);
//       if (response.data.length > 0) {
//         setError("משתמש עם אימייל זה כבר קיים");
//         return;
//       }

//       // מוסיפים משתמש חדש
//       await axios.post("http://localhost:3001/users", {
//         name,
//         email,
//         password,
//         role: "user"
//       });

//       console.log("User added:", response.data);



//       setSuccess("הרשמה הצליחה! כנסי ללוגין");
//       setError("");
//       setName("");
//       setEmail("");
//       setPassword("");

//       // אופציונלי: קוראים ללוגין אחרי כמה שניות
//       setTimeout(() => {
//         onRegisterSuccess();
//       }, 1500);
//     } catch (err) {
//       console.log(err);
//       setError("שגיאה בשרת");
//     }
//   };

//   return (
//     <div style={{ padding: 20 }}>
//       <h2>הרשמה</h2>
//       <input
//         type="text"
//         placeholder="שם מלא"
//         value={name}
//         onChange={e => setName(e.target.value)}
//       /><br /><br />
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
//       <button onClick={handleRegister}>הרשם</button>

//       {error && <p style={{ color: "red" }}>{error}</p>}
//       {success && <p style={{ color: "green" }}>{success}</p>}
//     </div>
//   );
// };

// export default Register;



// import React from "react";
// import { useFormik } from "formik";
// import * as Yup from "yup";
// import axios from "axios";

// interface Props {
//   onRegisterSuccess: () => void; // נקרא כשמישהו נרשם בהצלחה
// }

// const Register: React.FC<Props> = ({ onRegisterSuccess }) => {

//   const formik = useFormik({
//     initialValues: {
//       name: "",
//       email: "",
//       password: "",
//       confirmPassword: ""
//     },
//     validationSchema: Yup.object({
//       name: Yup.string().required("שם חובה"),
//       email: Yup.string().email("אימייל לא תקין").required("אימייל חובה"),
//       password: Yup.string()
//         .min(4, "סיסמה קצרה מדי")
//         .matches(/[0-9]/, "הסיסמה חייבת לכלול ספרה")
//         .matches(/[a-zA-Z]/, "הסיסמה חייבת לכלול אותיות")
//         .required("סיסמה חובה"),
//       confirmPassword: Yup.string()
//         .oneOf([Yup.ref("password")], "סיסמאות לא תואמות")
//         .required("חייב לאשר סיסמה")
//     }),
//     onSubmit: async (values, { setSubmitting, setErrors, resetForm }) => {
//       try {
//         // בדיקה אם האימייל כבר קיים
//         const usersRes = await axios.get("http://localhost:3001/users");
//         if (usersRes.data.some((u: any) => u.email === values.email)) {
//           setErrors({ email: "אימייל כבר קיים במערכת" });
//           return;
//         }

//         // הוספת המשתמש לשרת
//         await axios.post("http://localhost:3001/users", {
//           name: values.name,
//           email: values.email,
//           password: values.password,
//           role: "user"
//         });

//         resetForm();
//         alert("הרשמה הצליחה! כנסי להתחברות");
//         onRegisterSuccess();

//       } catch (err) {
//         console.log(err);
//         alert("שגיאה בשרת, נסי שוב");
//       } finally {
//         setSubmitting(false);
//       }
//     }
//   });

//   return (
//     <div style={{ padding: 20 }}>
//       <h2>Register - הרשמה</h2>
//       <form onSubmit={formik.handleSubmit}>
//         <div>
//           <input
//             type="text"
//             placeholder="שם"
//             {...formik.getFieldProps("name")}
//           />
//           {formik.touched.name && formik.errors.name && (
//             <div style={{ color: "red" }}>{formik.errors.name}</div>
//           )}
//         </div>
//         <br />
//         <div>
//           <input
//             type="email"
//             placeholder="אימייל"
//             {...formik.getFieldProps("email")}
//           />
//           {formik.touched.email && formik.errors.email && (
//             <div style={{ color: "red" }}>{formik.errors.email}</div>
//           )}
//         </div>
//         <br />
//         <div>
//           <input
//             type="password"
//             placeholder="סיסמה"
//             {...formik.getFieldProps("password")}
//           />
//           {formik.touched.password && formik.errors.password && (
//             <div style={{ color: "red" }}>{formik.errors.password}</div>
//           )}
//         </div>
//         <br />
//         <div>
//           <input
//             type="password"
//             placeholder="אשר סיסמה"
//             {...formik.getFieldProps("confirmPassword")}
//           />
//           {formik.touched.confirmPassword && formik.errors.confirmPassword && (
//             <div style={{ color: "red" }}>{formik.errors.confirmPassword}</div>
//           )}
//         </div>
//         <br />
//         <button type="submit" disabled={formik.isSubmitting}>הרשם</button>
//       </form>
//     </div>
//   );
// };

// export default Register;








import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";
import PasswordInput from "./PasswordInput";    

interface Props {
  onRegisterSuccess: () => void;
}

const Register: React.FC<Props> = ({ onRegisterSuccess }) => {
  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: ""
    },
    validationSchema: Yup.object({
      name: Yup.string().required("שם חובה"),
      email: Yup.string().email("אימייל לא תקין").required("אימייל חובה"),
      password: Yup.string()
        .min(6, "סיסמה קצרה מדי")
        .matches(/[0-9]/, "הסיסמה חייבת לכלול ספרה")
        .matches(/[a-zA-Z]/, "הסיסמה חייבת לכלול אותיות")
        .required("סיסמה חובה"),
      confirmPassword: Yup.string()
        .oneOf([Yup.ref("password")], "סיסמאות לא תואמות")
        .required("חייב לאשר סיסמה")
    }),
    onSubmit: async (values, { setSubmitting, setErrors, resetForm }) => {
      try {
        const usersRes = await axios.get("http://localhost:3001/users");
        if (usersRes.data.some((u: any) => u.email === values.email)) {
          setErrors({ email: "אימייל כבר קיים במערכת" });
          return;
        }

        await axios.post("http://localhost:3001/users", {
          name: values.name,
          email: values.email,
          password: values.password,
          role: "user"
        });

        resetForm();
        alert("הרשמה הצליחה! כנסי להתחברות");
        onRegisterSuccess();
      } catch (err) {
        console.log(err);
        alert("שגיאה בשרת, נסי שוב");
      } finally {
        setSubmitting(false);
      }
    }
  });

  return (
    <div style={{ padding: 20 }}>
      <h2>Register - הרשמה</h2>
      <form onSubmit={formik.handleSubmit}>
        <div>
          <input
            type="text"
            // name="name"
            placeholder="שם"
            {...formik.getFieldProps("name")}
          />
          {formik.touched.name && formik.errors.name && (
            <div style={{ color: "red" }}>{formik.errors.name}</div>
          )}
        </div>
        <br />
        <div>
          <input
            type="email"
            // name="email"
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
        <div>
          <PasswordInput
            name="confirmPassword"
            value={formik.values.confirmPassword}
            onChange={formik.handleChange}
            placeholder="אשר סיסמה"
          />
          {formik.touched.confirmPassword && formik.errors.confirmPassword && (
            <div style={{ color: "red" }}>{formik.errors.confirmPassword}</div>
          )}
        </div>
        <br />
        <button type="submit" disabled={formik.isSubmitting}>הרשם</button>
      </form>
    </div>
  );
};

export default Register;
