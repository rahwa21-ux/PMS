import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";
import { useSnackbar } from "notistack";
import "../App.css";

const ResetPassword = () => {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();
  const { search } = useLocation();

  // Extract the token and id from the URL query string
  const token = new URLSearchParams(search).get("token");
  const id = new URLSearchParams(search).get("id");

  useEffect(() => {
    console.log("Token:", token);
    console.log("ID:", id);
    if (!token || !id) {
      enqueueSnackbar("Invalid or expired token", { variant: "error" });
      navigate("/login");
    }
  }, [token, id, navigate, enqueueSnackbar]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!newPassword || !confirmPassword) {
      enqueueSnackbar("Please enter and confirm your new password", {
        variant: "error",
      });
      return;
    }

    if (newPassword !== confirmPassword) {
      enqueueSnackbar("Passwords do not match", { variant: "error" });
      return;
    }
    if (newPassword.length < 8) {
      enqueueSnackbar("Password must be at least 8 characters long", {
        variant: "error",
      });
      return;
    }

    setLoading(true);

    const url =
      "https://finalproject-backend-zagu.onrender.com/api/auth/reset-password";
    console.log("Request URL:", url);

    try {
      const response = await axios.post(
        url,
        { token, id, newPassword },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      enqueueSnackbar(response.data.message || "Password reset successful", {
        variant: "success",
      });
      navigate("/login");
    } catch (error) {
      console.error(
        "Error resetting password:",
        error?.response?.data?.message ||
          error?.message ||
          error?.toString() ||
          "Unknown error"
      );

      console.log("Error response data:", error.response?.data);

      enqueueSnackbar(
        error?.response?.data?.message ||
          "Error resetting password. Please try again.",
        {
          variant: "error",
        }
      );
      setLoading(false);
    }
  };

  return (
    <div className="reset-password-container">
      <h1>Reset Your Password</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>New Password</label>
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Confirm Password</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit" disabled={loading}>
          {loading ? "Processing..." : "Reset Password"}
        </button>
      </form>
    </div>
  );
};

export default ResetPassword;
