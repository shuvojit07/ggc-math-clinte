import axios from "axios";
import { FcGoogle } from "react-icons/fc";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";

export default function Login() {
  const navigate = useNavigate();

  const { googleLogin, loginWithEmail } = useAuth();

  const checkUserAndRedirect = async (email) => {
    try {
      const res = await axios.get(
        `http://localhost:5000/users/${email}`
      );

      const user = res.data;

      if (user?.status === "banned") {
        alert("Account Banned");
        return;
      }

      if (user?.status === "suspended") {
        alert("Account Suspended");
        return;
      }

      // Save User To LocalStorage
      localStorage.setItem(
        "user",
        JSON.stringify({
          _id: user._id,
          uid: user.uid,
          name: user.name,
          email: user.email,
          photoURL: user.photoURL,
          role: user.role,
          status: user.status,
          registration: user.registration,
          department: user.department,
        })
      );

      if (user?.role === "admin") {
        navigate("/dashboard/admin");
      } else {
        navigate("/dashboard/student");
      }

      // Refresh Navbar
      window.location.reload();
    } catch (error) {
      console.log(error);
      navigate("/register");
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const result = await googleLogin();

      await checkUserAndRedirect(
        result.user.email
      );
    } catch (error) {
      console.log(error);
    }
  };

  const handleEmailLogin = async (e) => {
    e.preventDefault();

    const email = e.target.email.value;
    const password = e.target.password.value;

    try {
      await loginWithEmail(email, password);

      await checkUserAndRedirect(email);
    } catch (error) {
      console.log(error);
      alert("Login Failed");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        <h2 className="text-3xl font-bold text-center mb-6">
          Login
        </h2>

        <form
          onSubmit={handleEmailLogin}
          className="space-y-4"
        >
          <input
            type="email"
            name="email"
            placeholder="Email"
            required
            className="w-full border p-3 rounded-lg"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            required
            className="w-full border p-3 rounded-lg"
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
          >
            Login
          </button>
        </form>

        <div className="my-4 text-center font-medium">
          OR
        </div>

        <button
          onClick={handleGoogleLogin}
          className="w-full border py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-gray-50"
        >
          <FcGoogle size={24} />
          Continue With Google
        </button>

        <div className="text-center mt-5">
          <Link
            to="/register"
            className="text-blue-600"
          >
            New User? Register
          </Link>
        </div>
      </div>
    </div>
  );
}