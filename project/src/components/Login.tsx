import React, { useState } from "react";
import { auth, googleProvider } from "../firebase";
import { signInWithPopup, signInWithEmailAndPassword } from "firebase/auth";
import { FaApple } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { getUserRole, getRoleRedirectPath, UserRole } from "../utils/roleUtils";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [selectedRole, setSelectedRole] = useState<UserRole>('user');
  const [error, setError] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);
  const navigate = useNavigate();

  const handleGoogleSignIn = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      
      // Try to fetch user role from database
      try {
        const response = await fetch(`/api/user/${result.user.email}`);
        if (response.ok) {
          const userData = await response.json();
          localStorage.setItem('userRole', userData.role);
          const redirectPath = getRoleRedirectPath(userData.role);
          
          setShowSuccess(true);
          setTimeout(() => {
            setShowSuccess(false);
            navigate(redirectPath);
          }, 2000);
        } else {
          // Fallback to email-based role detection
          const userRole = getUserRole(result.user.email || "");
          const redirectPath = getRoleRedirectPath(userRole);
          
          setShowSuccess(true);
          setTimeout(() => {
            setShowSuccess(false);
            navigate(redirectPath);
          }, 2000);
        }
      } catch (fetchError) {
        console.error('Error fetching user role:', fetchError);
        // Fallback to email-based role detection
        const userRole = getUserRole(result.user.email || "");
        const redirectPath = getRoleRedirectPath(userRole);
        
        setShowSuccess(true);
        setTimeout(() => {
          setShowSuccess(false);
          navigate(redirectPath);
        }, 2000);
      }
    } catch (error) {
      setError("Google sign-in failed");
    }
  };

  // Placeholder for Apple sign-in
  const handleAppleSignIn = async () => {
    alert("Apple sign-in is not yet implemented.");
  };

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      await signInWithEmailAndPassword(auth, email, password);
      
      // Try to fetch user role from database
      try {
        const response = await fetch(`/api/user/${email}`);
        if (response.ok) {
          const userData = await response.json();
          localStorage.setItem('userRole', userData.role);
          const redirectPath = getRoleRedirectPath(userData.role);
          
          setShowSuccess(true);
          setTimeout(() => {
            setShowSuccess(false);
            navigate(redirectPath);
          }, 2000);
        } else {
          // Use selected role as fallback
          localStorage.setItem('userRole', selectedRole);
          const redirectPath = getRoleRedirectPath(selectedRole);
          
          setShowSuccess(true);
          setTimeout(() => {
            setShowSuccess(false);
            navigate(redirectPath);
          }, 2000);
        }
      } catch (fetchError) {
        console.error('Error fetching user role:', fetchError);
        // Use selected role as fallback
        localStorage.setItem('userRole', selectedRole);
        const redirectPath = getRoleRedirectPath(selectedRole);
        
        setShowSuccess(true);
        setTimeout(() => {
          setShowSuccess(false);
          navigate(redirectPath);
        }, 2000);
      }
    } catch (err: any) {
      setError("Incorrect email or password. Please try again.");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-teal-200 via-white to-purple-200">
      {showSuccess && (
        <div className="fixed top-8 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded-xl shadow-lg z-50 text-lg font-semibold animate-fade-in">
          Login successful!
        </div>
      )}
      <div className="bg-white/80 p-16 sm:p-20 rounded-3xl shadow-2xl flex flex-col items-center w-full max-w-lg">
        <h2 className="text-3xl font-bold mb-8">Sign in to Nirvaha</h2>
        <form onSubmit={handleEmailAuth} className="w-full flex flex-col gap-5 mb-8">
          <input
            type="email"
            placeholder="Email"
            className="rounded-full border-2 border-teal-200 p-4 bg-white/90 focus:outline-none focus:ring-2 focus:ring-teal-400 transition text-gray-800 text-lg"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            className="rounded-full border-2 border-teal-200 p-4 bg-white/90 focus:outline-none focus:ring-2 focus:ring-teal-400 transition text-gray-800 text-lg"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />
          <select
            value={selectedRole}
            onChange={e => setSelectedRole(e.target.value as UserRole)}
            className="rounded-full border-2 border-teal-200 p-4 bg-white/90 focus:outline-none focus:ring-2 focus:ring-teal-400 transition text-gray-800 text-lg"
            required
          >
            <option value="user">User/Patient</option>
            <option value="doctor">Doctor</option>
            <option value="hr">HR Administrator</option>
          </select>
          {error && <div className="text-red-500 text-base text-center">{error}</div>}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-teal-500 to-purple-500 text-white rounded-full py-4 px-8 font-semibold shadow hover:from-teal-600 hover:to-purple-600 transition text-xl"
          >
            Sign In
          </button>
        </form>
        <button
          onClick={handleGoogleSignIn}
          className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-teal-500 to-purple-500 text-white px-8 py-3 rounded-full font-medium shadow hover:from-teal-600 hover:to-purple-600 transition mb-3 text-lg"
        >
          Sign in with Google
        </button>
        <button
          onClick={handleAppleSignIn}
          className="w-full flex items-center justify-center gap-3 bg-black text-white px-8 py-3 rounded-full font-medium shadow hover:bg-gray-900 transition mb-4 text-lg"
        >
          <FaApple size={20} /> Sign in with Apple
        </button>
        <button
          onClick={() => navigate("/register")}
          className="text-teal-600 hover:underline mt-2 text-base"
        >
          Don't have an account? Register
        </button>
      </div>
    </div>
  );
};

export default Login; 