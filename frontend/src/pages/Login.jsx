import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, LogIn, ArrowRight, Loader2, ShieldCheck } from 'lucide-react';
import { toast } from 'react-hot-toast';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await login(email, password);
            toast.success('Welcome back to the community!');
            navigate('/');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Login failed. Check your credentials.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[85vh] flex items-center justify-center px-4 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-1/4 -left-12 w-64 h-64 bg-primary-100/50 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 -right-12 w-64 h-64 bg-emerald-100/50 rounded-full blur-3xl" />

            <div className="w-full max-w-xl relative z-10">
                <div className="glass p-10 md:p-14 rounded-[3rem] border-white/60 shadow-[0_20px_50px_rgba(0,0,0,0.1)]">
                    <div className="text-center mb-12">
                        <div className="w-20 h-20 bg-primary-600 rounded-[2rem] flex items-center justify-center mx-auto mb-8 shadow-xl shadow-primary-500/30 transform rotate-12">
                            <ShieldCheck className="text-white" size={40} />
                        </div>
                        <h1 className="text-4xl font-extrabold text-slate-900 mb-3">Welcome Back</h1>
                        <p className="text-slate-500 font-medium tracking-tight">Login to continue your community journey.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-8">
                        <div className="space-y-3">
                            <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                                <input 
                                    type="email" 
                                    required 
                                    placeholder="name@example.com"
                                    className="input pl-12 h-14 bg-white/50"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="space-y-3">
                            <div className="flex justify-between items-center ml-1">
                                <label className="text-sm font-bold text-slate-700">Password</label>
                                <a href="#" className="text-xs font-bold text-primary-600 hover:text-primary-700">Forgot?</a>
                            </div>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                                <input 
                                    type="password" 
                                    required 
                                    placeholder="••••••••"
                                    className="input pl-12 h-14 bg-white/50"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>
                        </div>

                        <button 
                            type="submit" 
                            disabled={loading}
                            className="w-full py-5 bg-slate-900 text-white rounded-2xl font-bold text-lg hover:bg-primary-600 transition-all shadow-xl active:scale-[0.98] flex items-center justify-center gap-3"
                        >
                            {loading ? <Loader2 className="animate-spin" size={24} /> : (
                                <>Sign In <LogIn size={20} /></>
                            )}
                        </button>
                    </form>

                    <div className="mt-12 text-center">
                        <p className="text-slate-500 font-medium">
                            Don't have an account? {' '}
                            <Link to="/register" className="text-primary-600 font-bold hover:underline inline-flex items-center gap-1 group">
                                Create Account <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
