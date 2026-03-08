import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Users, PlusCircle, LogOut, LogIn, UserPlus, Menu, X, Calendar, Search } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const location = useLocation();
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Browse', path: '/browse', icon: <Search size={18} /> },
        { name: 'My Events', path: '/events/mine', icon: <Calendar size={18} />, protected: true },
    ];

    const activeLink = (path) => location.pathname === path ? 'text-primary-600' : 'text-slate-600 hover:text-primary-600';

    return (
        <nav className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'py-3' : 'py-6'}`}>
            <div className="max-w-7xl mx-auto px-4">
                <div className={`glass rounded-2xl md:rounded-3xl border-white/60 shadow-xl transition-all duration-300 ${scrolled ? 'px-6 py-3' : 'px-8 py-4'}`}>
                    <div className="flex justify-between items-center">
                        <Link to="/" className="flex items-center gap-2 group">
                            <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform">
                                <Users className="text-white" size={24} />
                            </div>
                            <span className="text-2xl font-black text-slate-800 tracking-tighter">Community<span className="text-primary-600">Connect</span></span>
                        </Link>

                        {/* Desktop Nav */}
                        <div className="hidden md:flex items-center gap-8">
                            {navLinks.map(link => (!link.protected || user) && (
                                <Link key={link.path} to={link.path} className={`flex items-center gap-2 font-bold transition-colors ${activeLink(link.path)}`}>
                                    {link.icon} {link.name}
                                </Link>
                            ))}
                            <div className="h-6 w-px bg-slate-200 mx-2" />
                            {user ? (
                                <div className="flex items-center gap-4">
                                    <Link to="/events/create" className="btn-primary py-2.5 px-6 flex items-center gap-2">
                                        <PlusCircle size={20} /> Host Event
                                    </Link>
                                    <button onClick={logout} className="p-2.5 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all">
                                        <LogOut size={22} />
                                    </button>
                                </div>
                            ) : (
                                <div className="flex items-center gap-4">
                                    <Link to="/login" className="text-slate-600 hover:text-primary-600 font-bold px-4 py-2 ring-1 ring-slate-200 rounded-xl hover:ring-primary-200 transition-all">
                                        Sign In
                                    </Link>
                                    <Link to="/register" className="btn-primary py-2.5 px-6">
                                        Join Now
                                    </Link>
                                </div>
                            )}
                        </div>

                        {/* Mobile Toggle */}
                        <button className="md:hidden p-2 text-slate-600" onClick={() => setIsOpen(!isOpen)}>
                            {isOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>

                    {/* Mobile Menu */}
                    {isOpen && (
                        <div className="md:hidden pt-6 pb-2 space-y-4 animate-in slide-in-from-top-4 duration-300">
                            {navLinks.map(link => (!link.protected || user) && (
                                <Link key={link.path} to={link.path} className={`block py-3 px-4 rounded-xl font-bold ${location.pathname === link.path ? 'bg-primary-50 text-primary-600' : 'text-slate-600'}`} onClick={() => setIsOpen(false)}>
                                    {link.name}
                                </Link>
                            ))}
                            <div className="pt-4 border-t border-slate-100 flex flex-col gap-3">
                                {user ? (
                                    <>
                                        <Link to="/events/create" className="btn-primary w-full justify-center text-center py-4" onClick={() => setIsOpen(false)}>
                                            Host Event
                                        </Link>
                                        <button onClick={() => { logout(); setIsOpen(false); }} className="w-full py-4 text-rose-500 font-bold hover:bg-rose-50 rounded-xl transition-all">
                                            Sign Out
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <Link to="/login" className="w-full text-center py-4 text-slate-600 font-bold border border-slate-200 rounded-xl" onClick={() => setIsOpen(false)}>
                                            Sign In
                                        </Link>
                                        <Link to="/register" className="btn-primary w-full text-center py-4" onClick={() => setIsOpen(false)}>
                                            Join Now
                                        </Link>
                                    </>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
