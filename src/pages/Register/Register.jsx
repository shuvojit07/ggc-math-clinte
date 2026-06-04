import { useState } from "react";
import axios from "axios";
import { FcGoogle } from "react-icons/fc";
import { useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";

export default function Register() {
  const navigate = useNavigate();

  const {
    googleLogin,
    registerWithEmail,
  } = useAuth();

  const [googleUser, setGoogleUser] = useState(null);

  // Google Register
  const handleGoogleRegister = async () => {
    try {
      const result = await googleLogin();

      setGoogleUser(result.user);
    } catch (error) {
      console.log(error);
    }
  };

  // Submit Form
  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.target;

    const name = form.name.value;
    const registration = form.registration.value;
    const session = form.session.value;
    const department = form.department.value;
    const phone = form.phone.value;

    try {
      let firebaseUser;

      // Google User
      if (googleUser) {
        firebaseUser = googleUser;
      } else {
        const email = form.email.value;
        const password = form.password.value;

        const result = await registerWithEmail(
          email,
          password
        );

        firebaseUser = result.user;
      }

      const studentData = {
        uid: firebaseUser.uid,
        name,
        email: firebaseUser.email,
        photoURL: firebaseUser.photoURL || "",
        registration,
        session,
        department,
        phone,
        role: "student",
        status: "active",
        createdAt: new Date(),
      };

      await axios.post(
        "http://localhost:5000/users",
        studentData
      );

      navigate("/dashboard/student");
    } catch (error) {
      console.log(error);
      alert(error.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4 py-10">
      <div className="w-full max-w-lg bg-white rounded-xl shadow-lg p-8">

        <h2 className="text-3xl font-bold text-center mb-6">
          Student Registration
        </h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            defaultValue={
              googleUser?.displayName || ""
            }
            required
            className="w-full border p-3 rounded"
          />

          {!googleUser && (
            <>
              <input
                type="email"
                name="email"
                placeholder="Email"
                required
                className="w-full border p-3 rounded"
              />

              <input
                type="password"
                name="password"
                placeholder="Password"
                required
                className="w-full border p-3 rounded"
              />
            </>
          )}

          {googleUser && (
            <input
              type="email"
              value={googleUser.email}
              readOnly
              className="w-full border p-3 rounded bg-gray-100"
            />
          )}

          <input
            type="text"
            name="registration"
            placeholder="Registration Number"
            required
            className="w-full border p-3 rounded"
          />

          <input
            type="text"
            name="session"
            placeholder="Session (2024-25)"
            required
            className="w-full border p-3 rounded"
          />

          <input
            type="text"
            name="department"
            placeholder="Department"
            required
            className="w-full border p-3 rounded"
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            required
            className="w-full border p-3 rounded"
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg"
          >
            Register
          </button>
        </form>

        <div className="my-5 text-center">
          OR
        </div>

        <button
          onClick={handleGoogleRegister}
          className="w-full flex items-center justify-center gap-3 border py-3 rounded-lg hover:bg-gray-50"
        >
          <FcGoogle size={24} />
          Continue With Google
        </button>

      </div>
    </div>
  );
}