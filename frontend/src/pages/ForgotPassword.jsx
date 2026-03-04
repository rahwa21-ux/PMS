import { useState } from "react";
import axios from "axios";
import { useSnackbar } from "notistack";
import "../App.css";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const { enqueueSnackbar } = useSnackbar();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email) {
      enqueueSnackbar("Please enter your email", { variant: "error" });
      return;
    }

    try {
      const response = await axios.post(
        "https://finalproject-backend-zagu.onrender.com/api/auth/forgot-password",
        { email }
      );
      enqueueSnackbar(response.data.message, { variant: "success" });
    } catch (error) {
      enqueueSnackbar("Error sending password reset email. Please try again.", {
        variant: "error",
      });
    }
  };

  return (
    <div className="forgot-password-container">
      <h1>Forgot Password</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <button type="submit">Send Reset Link</button>
      </form>
    </div>
  );
};

export default ForgotPassword;
