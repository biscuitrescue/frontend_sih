import React, { useState } from 'react';
import { UserRole } from '../types';
import { login, getAllUsers, createUser } from '../services/authService';
import { User, LogIn, AlertCircle, UserPlus, X } from 'lucide-react';
import ValidatedInput from './common/ValidatedInput';

interface LoginPageProps {
  onLogin: (role: UserRole, userId: string, userName: string) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showSignUp, setShowSignUp] = useState(false);
  
  // Sign up form state
  const [signUpData, setSignUpData] = useState({
    username: '',
    password: '',
    confirmPassword: '',
    name: '',
    role: UserRole.FARMER as UserRole,
  });
  const [signUpError, setSignUpError] = useState('');
  const [signUpLoading, setSignUpLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Simulate a small delay for better UX
    setTimeout(() => {
      const user = login(username, password);
      
      if (user) {
        onLogin(user.role, user.id, user.name);
      } else {
        setError('Invalid username or password. Please try again.');
        setLoading(false);
      }
    }, 300);
  };

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    setSignUpError('');
    setSignUpLoading(true);

    // Validation
    if (signUpData.password.length < 6) {
      setSignUpError('Password must be at least 6 characters long.');
      setSignUpLoading(false);
      return;
    }

    if (signUpData.password !== signUpData.confirmPassword) {
      setSignUpError('Passwords do not match.');
      setSignUpLoading(false);
      return;
    }

    // Check if username already exists
    const allUsers = getAllUsers();
    if (allUsers.some(u => u.username === signUpData.username)) {
      setSignUpError('Username already exists. Please choose a different one.');
      setSignUpLoading(false);
      return;
    }

    // Create user
    setTimeout(() => {
      try {
        const newUser = createUser(
          signUpData.username,
          signUpData.password,
          signUpData.role,
          signUpData.name
        );

        if (newUser) {
          // Auto-login after successful sign-up
          onLogin(newUser.role, newUser.id, newUser.name);
        } else {
          setSignUpError('Failed to create account. Please try again.');
          setSignUpLoading(false);
        }
      } catch (error) {
        setSignUpError('An error occurred. Please try again.');
        setSignUpLoading(false);
      }
    }, 300);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50/50 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Subtle Hexacomb Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: 'repeating-linear-gradient(60deg, transparent, transparent 50px, rgba(34, 197, 94, 0.08) 50px, rgba(34, 197, 94, 0.08) 100px), repeating-linear-gradient(-60deg, transparent, transparent 50px, rgba(34, 197, 94, 0.08) 50px, rgba(34, 197, 94, 0.08) 100px)',
        backgroundSize: '100px 87px',
        backgroundPosition: '0 0, 50px 43px'
      }}></div>
      
      {/* Very subtle decorative hexagons */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-40 h-40 opacity-[0.02]">
          <svg viewBox="0 0 100 100" className="w-full h-full text-green-600">
            <polygon points="50,5 90,25 90,75 50,95 10,75 10,25" fill="currentColor" stroke="currentColor" strokeWidth="0.3" />
          </svg>
        </div>
        <div className="absolute bottom-20 right-20 w-36 h-36 opacity-[0.02]">
          <svg viewBox="0 0 100 100" className="w-full h-full text-green-500">
            <polygon points="50,5 90,25 90,75 50,95 10,75 10,25" fill="currentColor" stroke="currentColor" strokeWidth="0.3" />
          </svg>
        </div>
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Header with Logos */}
        <div className="text-center mb-8 space-y-4">
          {/* Logos Container */}
          <div className="flex items-center justify-center gap-6 mb-6">
            {/* Government of India Logo */}
            <div className="bg-white rounded-full p-3 shadow-md border-2 border-green-300 relative">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Emblem_of_India.svg/1200px-Emblem_of_India.svg.png" 
                alt="Government of India" 
                className="w-20 h-20 object-contain"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  const parent = target.parentElement;
                  if (parent) {
                    parent.innerHTML = `
                      <div class="w-20 h-20 rounded-full bg-gradient-to-br from-green-600 to-green-800 flex flex-col items-center justify-center shadow-inner">
                        <div class="w-14 h-14 rounded-full border-4 border-white flex items-center justify-center">
                          <div class="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center">
                            <div class="w-5 h-5 rounded-full bg-white"></div>
                          </div>
                        </div>
                        <div class="text-white text-[7px] font-bold mt-0.5">भारत</div>
                      </div>
                    `;
                  }
                }}
              />
            </div>
            
            {/* Ministry of Agriculture and Farmers Welfare Logo */}
            <div className="bg-white rounded-full p-3 shadow-md border-2 border-green-300 relative">
              <img 
                src="https://www.agriwelfare.gov.in/images/logo.png" 
                alt="Ministry of Agriculture and Farmers Welfare" 
                className="w-20 h-20 object-contain"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  const parent = target.parentElement;
                  if (parent) {
                    parent.innerHTML = `
                      <div class="w-20 h-20 rounded-full bg-gradient-to-br from-green-600 to-green-800 flex flex-col items-center justify-center shadow-inner">
                        <svg class="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5zm-1 16.5v-5H8l4-4 4 4h-3v5h-2z"/>
                        </svg>
                        <div class="text-white text-[6px] font-bold mt-0.5 text-center leading-tight">कृषि</div>
                      </div>
                    `;
                  }
                }}
              />
            </div>
          </div>
          
          {/* Ministry Text */}
          <div className="bg-white/70 backdrop-blur-sm rounded-lg px-4 py-2 border border-green-200 shadow-sm">
            <p className="text-xs font-bold text-green-800 uppercase tracking-wide">Government of India</p>
            <p className="text-sm font-semibold text-green-700">Ministry of Agriculture & Farmers Welfare</p>
          </div>
          
          <h1 className="text-4xl font-bold text-green-700 mt-4">KisanSetu</h1>
          <p className="text-green-600 font-semibold text-lg">National Mission on Edible Oils</p>
          <p className="text-green-500 text-sm font-medium">(NMEO-OP)</p>
          <div className="pt-2">
            <p className="text-gray-600 text-sm">Login to access your dashboard</p>
          </div>
        </div>

        {/* Login Form */}
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-8 border border-green-100 relative overflow-hidden">
          {/* Very subtle hexagon pattern inside form */}
          <div className="absolute top-0 right-0 w-32 h-32 opacity-[0.015] pointer-events-none">
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <polygon points="50,5 90,25 90,75 50,95 10,75 10,25" fill="currentColor" className="text-green-600" />
            </svg>
          </div>
          <div className="absolute bottom-0 left-0 w-24 h-24 opacity-[0.015] pointer-events-none">
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <polygon points="50,5 90,25 90,75 50,95 10,75 10,25" fill="currentColor" className="text-green-600" />
            </svg>
          </div>
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-green-100">
              <h2 className="text-2xl font-bold text-green-700 flex items-center gap-2">
                <LogIn size={24} className="text-green-500" />
                {showSignUp ? 'Create Account' : 'Login'}
              </h2>
              {showSignUp && (
                <button
                  onClick={() => {
                    setShowSignUp(false);
                    setSignUpError('');
                    setSignUpData({
                      username: '',
                      password: '',
                      confirmPassword: '',
                      name: '',
                      role: UserRole.FARMER,
                    });
                  }}
                  className="text-gray-500 hover:text-green-600 transition-colors"
                >
                  <X size={20} />
                </button>
              )}
            </div>
            
            {!showSignUp ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <ValidatedInput
                  type="text"
                  value={username}
                  onChange={(value) => {
                    setUsername(value as string);
                    setError('');
                  }}
                  label="Username"
                  placeholder="Enter your username"
                  required
                  minLength={3}
                  maxLength={50}
                  autoFocus
                  className="mb-4"
                  inputClassName="border-2 border-green-200 focus:ring-green-500 focus:border-green-500 bg-green-50/50"
                />

                <ValidatedInput
                  type="password"
                  value={password}
                  onChange={(value) => {
                    setPassword(value as string);
                    setError('');
                  }}
                  label="Password"
                  placeholder="Enter your password"
                  required
                  minLength={6}
                  className="mb-4"
                  inputClassName="border-2 border-green-200 focus:ring-green-500 focus:border-green-500 bg-green-50/50 pr-10"
                />

                {error && (
                  <div className="bg-red-50 border-2 border-red-300 rounded-lg p-3 flex items-center gap-2 text-red-700 shadow-sm">
                    <AlertCircle size={18} className="text-red-600" />
                    <span className="text-sm font-medium">{error}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-bold py-3 rounded-lg shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Logging in...</span>
                    </>
                  ) : (
                    <>
                      <LogIn size={18} />
                      <span>Login</span>
                    </>
                  )}
                </button>
              </form>
            ) : (
              <form onSubmit={handleSignUp} className="space-y-4">
                <div className="mb-4">
                  <ValidatedInput
                    type="text"
                    value={signUpData.name}
                    onChange={(value) => setSignUpData({ ...signUpData, name: value as string })}
                    label="Full Name"
                    placeholder="Enter your full name"
                    required
                    minLength={2}
                    maxLength={100}
                    className="mb-4"
                    inputClassName="border-2 border-green-200 focus:ring-green-500 focus:border-green-500 bg-green-50/50"
                  />

                <div className="mb-4">
                  <label className="block text-sm font-semibold text-green-700 mb-2">
                    Role *
                  </label>
                  <select
                    value={signUpData.role}
                    onChange={(e) => setSignUpData({ ...signUpData, role: e.target.value as UserRole })}
                    className="w-full p-3 border-2 border-green-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition bg-green-50/50"
                    required
                  >
                    <option value={UserRole.FARMER}>Farmer (Kisan)</option>
                    <option value={UserRole.FPO}>FPO Representative</option>
                    <option value={UserRole.PROCESSOR}>Processor</option>
                    <option value={UserRole.RETAILER}>Retailer</option>
                  </select>
                </div>

                <div className="mb-4">
                  <ValidatedInput
                    type="text"
                    value={signUpData.username}
                    onChange={(value) => {
                      setSignUpData({ ...signUpData, username: value as string });
                      setSignUpError('');
                    }}
                    label="Username"
                    placeholder="Choose a username"
                    required
                    minLength={3}
                    maxLength={30}
                    pattern="^[a-zA-Z0-9_]+$"
                    className="mb-4"
                    inputClassName="border-2 border-green-200 focus:ring-green-500 focus:border-green-500 bg-green-50/50"
                    errorClassName="text-red-600"
                  />

                <div className="mb-4">
                  <ValidatedInput
                    type="password"
                    value={signUpData.password}
                    onChange={(value) => {
                      setSignUpData({ ...signUpData, password: value as string });
                      setSignUpError('');
                    }}
                    label="Password"
                    placeholder="Create a password"
                    required
                    minLength={6}
                    className="mb-4"
                    inputClassName="border-2 border-green-200 focus:ring-green-500 focus:border-green-500 bg-green-50/50 pr-10"
                    showValidation={false}
                  />
                </div>

                <div className="mb-6">
                  <ValidatedInput
                    type="password"
                    value={signUpData.confirmPassword}
                    onChange={(value) => {
                      setSignUpData({ ...signUpData, confirmPassword: value as string });
                      setSignUpError('');
                    }}
                    label="Confirm Password"
                    placeholder="Confirm your password"
                    required
                    className="mb-4"
                    inputClassName={`border-2 ${signUpData.password && signUpData.confirmPassword && signUpData.password !== signUpData.confirmPassword ? 'border-red-500' : 'border-green-200'} focus:ring-green-500 focus:border-green-500 bg-green-50/50`}
                    showValidation={false}
                  />
                  {signUpData.password && signUpData.confirmPassword && signUpData.password !== signUpData.confirmPassword && (
                    <p className="text-red-500 text-sm mt-1">Passwords do not match</p>
                  )}
                </div>

                {signUpError && (
                  <div className="bg-red-50 border-2 border-red-300 rounded-lg p-3 flex items-center gap-2 text-red-700 shadow-sm">
                    <AlertCircle size={18} className="text-red-600" />
                    <span className="text-sm font-medium">{signUpError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={signUpLoading}
                  className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-bold py-3 rounded-lg shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {signUpLoading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Creating account...</span>
                    </>
                  ) : (
                    <>
                      <UserPlus size={18} />
                      <span>Create Account</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {!showSignUp && (
              <div className="mt-6 pt-4 border-t-2 border-green-100 text-center">
                <button
                  onClick={() => setShowSignUp(true)}
                  className="text-sm text-green-600 hover:text-green-700 font-semibold flex items-center justify-center gap-2 transition-colors"
                >
                  <UserPlus size={16} className="text-green-500" />
                  Create a new account
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default LoginPage;
