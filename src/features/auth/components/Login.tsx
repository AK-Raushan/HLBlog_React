
import { useForm } from "react-hook-form";
import { useLogin } from "../hooks";
import { useAuthContext } from "../AuthContext";
import type { LoginRequest} from "../types";
import { useNavigate, Navigate } from "react-router-dom";
import { useState } from "react";
import Button from "../../../components/ui/Button";


const Login: React.FC = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<LoginRequest>();
  const { mutate, isPending } = useLogin();
  const { data, isLoading } = useAuthContext();
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState("");
``
  // If auth is loading, show nothing or a spinner
  if (isLoading) return null;

  // If already authenticated, redirect
  if (data?.isAuthenticated) {
    return <Navigate to="/admin" replace />;
  }

  const onSubmit = (data: LoginRequest) => {
    setErrorMessage("");
    mutate(data, {
      onSuccess: () => {
        console.log("Login success");
        navigate("/admin");
      },
      onError: (err: any) => {
        console.error("Login failed:", err);
        setErrorMessage(
          err?.response?.data || "Invalid email or password"
        );
      },
    });
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-96 p-6 shadow-lg rounded bg-white"
      >
        <h2 className="text-2xl font-semibold mb-4 text-center">
          Login
        </h2>

        {/* Email */}
        <input
          {...register("email", { required: "Email is required" })}
          placeholder="Email"
          className="border p-2 w-full mb-1 rounded"
        />
        {errors.email && (
          <p className="text-red-500 text-sm mb-2">
            {errors.email.message}
          </p>
        )}

        {/* Password */}
        <input
          {...register("password", { required: "Password is required" })}
          type="password"
          placeholder="Password"
          className="border p-2 w-full mb-1 rounded"
        />
        {errors.password && (
          <p className="text-red-500 text-sm mb-2">
            {errors.password.message}
          </p>
        )}

        {/* Error message */}
        {errorMessage && (
          <p className="text-red-500 text-sm mb-3 text-center">
            {errorMessage}
          </p>
        )}

        {/* Button */}
        <Button
          type="submit"
          btnType="outline"
          variant="primary"
          className="w-full rounded"
          disabled={isPending}
        >
          {isPending ? "Logging in..." : "Login"}
        </Button>
      </form>
    </div>
  );
};

export default Login;