"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Leaf, ArrowRight } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate auth
    setTimeout(() => {
      router.push("/dashboard");
    }, 1000);
  };

  return (
    <div className="login-container">
      <div className="login-glass fade-in">
        <div className="login-header">
          <div className="logo-icon-large">
            <Leaf size={32} />
          </div>
          <h1>Upscale</h1>
          <p>Premium Recycling Dashboard</p>
        </div>

        <form onSubmit={handleLogin} className="login-form">
          <div className="form-group">
            <label>Email ID / Username</label>
            <input 
              type="text" 
              className="input-glass" 
              placeholder="eco_warrior@example.com"
              required 
            />
          </div>
          
          <div className="form-group">
            <label>Password</label>
            <input 
              type="password" 
              className="input-glass" 
              placeholder="••••••••"
              required 
            />
          </div>

          <button type="submit" className="btn-primary login-btn" disabled={isLoading}>
            {isLoading ? "Signing in..." : "Enter Dashboard"}
            {!isLoading && <ArrowRight size={18} />}
          </button>
        </form>

        <div className="login-footer">
          <p>Don&apos;t have an account? <span className="text-accent">Create one</span></p>
        </div>
      </div>

      <style jsx>{`
        .login-container {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: radial-gradient(circle at top right, rgba(34, 197, 94, 0.15), transparent 50%),
                      radial-gradient(circle at bottom left, rgba(22, 163, 74, 0.1), transparent 50%),
                      var(--bg-dark);
          padding: 24px;
        }

        .login-glass {
          background: rgba(22, 33, 26, 0.6);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: var(--radius-lg);
          padding: 48px;
          width: 100%;
          max-width: 440px;
          box-shadow: 0 24px 48px rgba(0, 0, 0, 0.4);
        }

        .login-header {
          text-align: center;
          margin-bottom: 40px;
        }

        .logo-icon-large {
          width: 64px;
          height: 64px;
          background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 20px;
          color: white;
          box-shadow: 0 8px 24px rgba(34, 197, 94, 0.4);
        }

        .login-header h1 {
          font-size: 2.5rem;
          margin-bottom: 8px;
          background: linear-gradient(to right, #fff, var(--text-secondary));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .login-header p {
          color: var(--text-secondary);
          font-size: 1.1rem;
        }

        .form-group {
          margin-bottom: 24px;
        }

        .form-group label {
          display: block;
          margin-bottom: 8px;
          font-size: 0.9rem;
          color: var(--text-secondary);
          font-weight: 500;
        }

        .login-btn {
          width: 100%;
          margin-top: 16px;
          padding: 16px;
          font-size: 1.1rem;
        }

        .login-footer {
          margin-top: 32px;
          text-align: center;
          color: var(--text-secondary);
          font-size: 0.95rem;
        }

        .text-accent {
          color: var(--accent-primary);
          font-weight: 600;
          cursor: pointer;
          transition: color 0.2s;
        }

        .text-accent:hover {
          color: #fff;
        }
      `}</style>
    </div>
  );
}
