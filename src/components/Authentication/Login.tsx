import FormInput from "../../common/FormInput/FormInput.tsx";
import Buttons from "../../common/Button/Button.tsx";
import { signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "../../Firebase.js";
import { useState } from "react";
import GoogleLogin from "./GoogleLogin.tsx";

function Login() {
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    email: "",
    password: "",
  });

  const LoginInputs = [
    // {
    //     id: 1,
    //     name: "user",
    //     type: "text",
    //     placeholder: "Enter user name",
    //     errorMessage: "",
    //     label: "User Name",
    //     required: true,
    // },
    {
      id: 1,
      name: "email",
      type: "email",
      placeholder: "Enter E-Mail",
      errorMessage: "",
      label: "E-Mail",
      required: true,
    },
    {
      id: 2,
      name: "password",
      type: "password",
      placeholder: "Enter password",
      errorMessage: "",
      label: "Password",
      required: true,
    },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        form.email,
        form.password
      );
      console.log(auth, form);
      const user = userCredential.user;
      const userDoc = await getDoc(doc(db, "users", user.uid));
      console.log(userDoc);
      if (userDoc.exists()) {
        const userData = userDoc.data();
        alert(`Welcome ${userData.name}! Mobile: ${userData.mobile}`);
      }
    } catch (error) {
      alert(error.message);
    }
  };

  const onChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <>
      <div className="content form-content">
        <div className="login-form">
          <form onSubmit={handleSubmit}>
            <h2>Login</h2>
            {LoginInputs &&
              LoginInputs.map((input) => (
                <FormInput key={input.id} {...input} onChange={onChange} />
              ))}
            <Buttons
              data={{ name: "Login", class: "full-length-button login-button" }}
            />
          </form>
          <GoogleLogin />
        </div>
      </div>
    </>
  );
}

export default Login;
