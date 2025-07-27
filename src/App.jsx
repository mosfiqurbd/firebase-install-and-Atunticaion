import React from "react";
import { useForm } from "react-hook-form";
import { auth } from "./firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";

function App() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const onSubmit = async (data) => {
    const { email, password } = data;
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      alert(`✅ User Created: ${userCredential.user.email}`);
    } catch (error) {
      alert(`❌ Error: ${error.message}`);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Sign Up with Firebse Athuntication</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Email Field */}
        <input
          type="email"
          placeholder="Enter Email"
          {...register("email", { required: "Email is required" })}
        />
        {errors.email && <p style={{ color: "red" }}>{errors.email.message}</p>}
        <br /><br />

        {/* Password Field */}
        <input
          type="password"
          placeholder="Enter Password"
          {...register("password", {
            required: "Password is required",
            minLength: { value: 6, message: "Minimum 6 characters required" },
          })}
        />
        {errors.password && <p style={{ color: "red" }}>{errors.password.message}</p>}
        <br /><br />

        <button type="submit">Sign Up</button>
      </form>
    </div>
  );
}

export default App;
