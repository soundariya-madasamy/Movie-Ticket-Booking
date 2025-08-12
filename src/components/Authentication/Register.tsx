import React, { useState } from "react";
import FormInput from "../../common/FormInput/FormInput.tsx";
import Buttons from "../../common/Button/Button.tsx";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "../../Firebase.js";
import GoogleLogin from "./GoogleLogin.tsx";

function Register() {
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    email: "",
    password: "",
  });

  const RegInputs = [
    {
      id: 1,
      name: "name",
      type: "text",
      placeholder: "Enter Name",
      errorMessage: "",
      label: "Name",
      required: true,
    },
    {
      id: 2,
      name: "mobileno",
      type: "number",
      placeholder: "Enter Mobile Number",
      errorMessage: "",
      label: "Mobile Number",
      required: true,
    },
    {
      id: 3,
      name: "email",
      type: "email",
      placeholder: "Enter E-Mail",
      errorMessage: "",
      label: "E-Mail",
      required: true,
    },
    {
      id: 4,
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
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        form.email,
        form.password
      );
      console.log(auth, form);
      const user = userCredential.user;
      console.log(user);
      // Save name and mobile to Firestore
      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        name: form.name,
        email: form.email,
        mobile: form.mobile,
        createdAt: new Date(),
      });

      alert("User registered successfully!");
    } catch (error) {
      alert(error.message);
    }
  };

  const onChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="content form-content">
      <div className="login-form">
        <form onSubmit={handleSubmit}>
          <h2>Register</h2>
          {RegInputs &&
            RegInputs.map((input) => (
              <FormInput key={input.id} {...input} onChange={onChange} />
            ))}
          <Buttons
            data={{
              name: "Register",
              class: "full-length-button login-button",
            }}
          />
        </form>
        <GoogleLogin />
      </div>
    </div>
  );
}

export default Register;
