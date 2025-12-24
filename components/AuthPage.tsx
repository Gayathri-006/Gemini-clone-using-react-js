
import React, { useState } from 'react';

interface AuthPageProps {
  onLogin: (user: string) => void;
}

interface UserRecord {
  email: string;
  password: string;
}

const AuthPage: React.FC<AuthPageProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Retrieve "database" from localStorage
    const usersJson = localStorage.getItem('gemini_registered_users');
    const users: UserRecord[] = usersJson ? JSON.parse(usersJson) : [];

    if (isLogin) {
      // Login Logic
      const existingUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());
      if (!existingUser) {
        setError('Account not found. Please sign up first.');
        return;
      }
      if (existingUser.password !== password) {
        setError('Incorrect password. Please try again.');
        return;
      }
      // Success
      localStorage.setItem('gemini_user', existingUser.email);
      onLogin(existingUser.email);
    } else {
      // Sign Up Logic
      const userExists = users.some(u => u.email.toLowerCase() === email.toLowerCase());
      if (userExists) {
        setError('An account with this email already exists.');
        return;
      }
      
      const newUser: UserRecord = { email, password };
      users.push(newUser);
      localStorage.setItem('gemini_registered_users', JSON.stringify(users));
      localStorage.setItem('gemini_user', email);
      onLogin(email);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[#050506] relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-900/20 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-900/20 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }} />
      
      <div className="w-full max-w-md relative">
        <div className="auth-card p-10 rounded-[2.5rem] shadow-2xl relative z-10 overflow-hidden bg-[#0d0d0f]/80 backdrop-blur-2xl border border-white/5">
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-50" />
          
          <div className="flex flex-col items-center mb-8 text-center">
            <div className="w-16 h-16 bg-gradient-to-tr from-purple-600 to-indigo-600 rounded-2xl flex items-center justify-center mb-6 shadow-2xl shadow-purple-500/20 transform hover:rotate-6 transition-transform duration-300">
              <span className="text-white font-black text-2xl tracking-tighter">G</span>
            </div>
            <h2 className="text-3xl font-bold text-white tracking-tight mb-2">
              {isLogin ? 'Welcome Back' : 'Create Account'}
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed max-w-[240px]">
              {isLogin ? 'Enter your details to resume your AI experience' : 'Start your journey with the world\'s most capable AI'}
            </p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-400 text-xs font-medium animate-in fade-in slide-in-from-top-1">
              <div className="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
                {error}
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1.5 group">
              <label className="text-[11px] font-bold text-gray-500 uppercase tracking-widest ml-1 group-focus-within:text-purple-400 transition-colors">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3.5 text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500/40 transition-all duration-300"
                placeholder="name@example.com"
                required
              />
            </div>
            <div className="space-y-1.5 group">
              <label className="text-[11px] font-bold text-gray-500 uppercase tracking-widest ml-1 group-focus-within:text-purple-400 transition-colors">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3.5 text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500/40 transition-all duration-300"
                placeholder="••••••••"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold py-4 rounded-2xl mt-4 hover:brightness-110 active:scale-[0.98] transition-all duration-200 shadow-xl shadow-purple-500/10"
            >
              {isLogin ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-white/5 text-center">
            <button
              onClick={() => {
                setIsLogin(!isLogin);
                setError(null);
              }}
              className="text-sm font-medium text-gray-400 hover:text-purple-400 transition-colors duration-200"
            >
              {isLogin ? "Don't have an account? Sign up" : 'Already have an account? Sign in'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
