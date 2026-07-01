import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../store/authSlice";
import api from "../utils/api";
import BrandMark from "../Components/ui/BrandMark";
import Input from "../Components/ui/Input";
import Button from "../Components/ui/Button";
import Divider from "../Components/ui/Divider";
import Card from "../Components/ui/Card";

const API_BASE = import.meta.env.VITE_API_BASE_URL;

const GoogleIcon = () => (
  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
  </svg>
);

function Login() {
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("error") === "not_registered") {
      toast.error("Account not found. Please sign up first.");
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await api.post("/auth/login", {
        email: formData.email,
        password: formData.password,
      });

      if (response.data.token) {
        dispatch(
          loginSuccess({
            role: response.data.role ?? "user",
            userId: response.data.id ?? null,
          })
        );
        toast.success("Welcome back!");
        localStorage.setItem("token", response.data.token);
        if (response.data.id) {
          localStorage.setItem("userId", response.data.id);
        }
        navigate("/");
      } else {
        toast.error("Unexpected response from server");
      }
    } catch (err) {
      toast.error(
        err?.response?.data?.message || "Login failed. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fafafa] dark:bg-gray-950 flex items-center justify-center px-4 py-10 sm:py-12">
      <motion.div
        className="w-full max-w-[400px]"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      >
        <div className="mb-8 text-center">
          <div className="mb-6 flex justify-center">
            <BrandMark />
          </div>
          <h1 className="text-2xl font-semibold text-heading tracking-tight">
            Welcome Back
          </h1>
          <p className="mt-2 text-sm text-muted leading-relaxed">
            Sign in to continue managing your finances.
          </p>
        </div>

        <Card className="!p-6 sm:!p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              id="email"
              label="Email"
              type="email"
              name="email"
              autoComplete="email"
              value={formData.email}
              onChange={handleInputChange}
              required
              placeholder="you@example.com"
            />

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="password" className="field-label !mb-0">
                  Password
                </label>
                <Link to="/forgot-password" className="link-subtle">
                  Forgot password?
                </Link>
              </div>
              <input
                id="password"
                type="password"
                name="password"
                autoComplete="current-password"
                value={formData.password}
                onChange={handleInputChange}
                required
                placeholder="Enter your password"
                className="input-field"
              />
            </div>

            <Button type="submit" disabled={isLoading}>
              {isLoading ? "Signing in…" : "Sign in"}
            </Button>
          </form>

          <Divider />

          <Button
            type="button"
            variant="secondary"
            onClick={() => (window.location.href = `${API_BASE}/auth/google`)}
          >
            <span className="inline-flex items-center gap-2.5">
              <GoogleIcon />
              Continue with Google
            </span>
          </Button>
        </Card>

        <p className="mt-6 text-center text-sm text-muted">
          Don&apos;t have an account?{" "}
          <Link to="/sign-up" className="link-accent">
            Sign up
          </Link>
        </p>
      </motion.div>
    </div>
  );
}

export default Login;
