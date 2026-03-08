import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart, TreePine, Recycle, HandHelping, ArrowRight, Sparkles } from 'lucide-react';
import axios from 'axios';
import EventCard from '../components/EventCard';

const categories = [
    { title: 'Blood Donation Camp', icon: <Heart className="text-red-500" />, count: 'Active' },
    { title: 'Tree Plantation Drive', icon: <TreePine className="text-emerald-500" />, count: 'Active' },
    { title: 'Cleanliness Campaign', icon: <Recycle className="text-blue-500" />, count: 'Active' },
    { title: 'Charity/Fundraising Event', icon: <HandHelping className="text-amber-500" />, count: 'Active' },
];

// Dynamic API URL
const API_BASE_URL = `http://${window.location.hostname}:5000/api/events`;

const Home = () => {
    const [recentEvents, setRecentEvents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const res = await axios.get(`${API_BASE_URL}?sort=upcoming`);
                setRecentEvents(res.data.slice(0, 3));
            } catch (err) {
                console.error('Error fetching events:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchEvents();
    }, []);

    return (
        <div className="max-w-7xl mx-auto px-4 pt-10">
            {/* Hero Section */}
            <section className="text-center py-20 px-4 mb-16 bg-gradient-to-br from-slate-900 via-primary-900 to-slate-900 rounded-[3rem] text-white shadow-2xl relative overflow-hidden border border-white/10">
                <div className="absolute top-0 left-0 w-full h-full opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] pointer-events-none"></div>
                <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary-500/20 rounded-full blur-[100px] pointer-events-none animate-pulse"></div>
                <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none animate-pulse"></div>

                <div className="relative z-10 max-w-4xl mx-auto">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-primary-200 text-sm font-medium mb-8 animate-bounce">
                        <Sparkles size={16} /> Connecting Communities Everywhere
                    </div>
                    <h1 className="text-5xl md:text-7xl font-extrabold mb-8 leading-[1.1] tracking-tight">
                        Impact Lives. <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-emerald-400">Together.</span>
                    </h1>
                    <p className="text-xl md:text-2xl mb-12 text-slate-300 font-light leading-relaxed">
                        The ultimate platform to discover, organize, and join community volunteering events. Start making a difference today.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-6">
                        <Link to="/browse" className="px-10 py-5 bg-primary-500 text-white rounded-2xl font-bold text-lg hover:bg-primary-400 transition-all shadow-[0_0_20px_rgba(14,165,233,0.4)] hover:shadow-[0_0_30px_rgba(14,165,233,0.6)] hover:-translate-y-1">
                            Explore Events
                        </Link>
                        <Link to="/events/create" className="px-10 py-5 bg-white/10 backdrop-blur-lg text-white border border-white/30 rounded-2xl font-bold text-lg hover:bg-white/20 transition-all hover:-translate-y-1">
                            Host an Event
                        </Link>
                    </div>
                </div>
            </section>

            {/* Recent Events */}
            <section className="mb-20">
                <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4">
                    <div>
                        <h2 className="text-4xl font-bold text-slate-900 mb-3 tracking-tight">Upcoming Events</h2>
                        <p className="text-slate-500 text-lg">Join these community-driven initiatives happening soon.</p>
                    </div>
                    <Link to="/browse" className="group text-primary-600 font-bold text-lg flex items-center gap-2 hover:gap-3 transition-all">
                        View All <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[1, 2, 3].map(i => <div key={i} className="h-96 rounded-2xl bg-slate-200 animate-pulse" />)}
                    </div>
                ) : recentEvents.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {recentEvents.map(event => <EventCard key={event._id} event={event} />)}
                    </div>
                ) : (
                    <div className="text-center py-16 bg-slate-100 rounded-[2rem] border-2 border-dashed border-slate-300">
                        <p className="text-slate-500 text-xl">No upcoming events found. Why not host one?</p>
                    </div>
                )}
            </section>

            {/* Categories */}
            <section className="mb-24 px-4 overflow-hidden relative">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[150%] bg-primary-50/50 -skew-y-3 -z-10 rounded-[4rem]"></div>
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-slate-900 mb-4 tracking-tight">Browse by Category</h2>
                    <p className="text-slate-500 text-lg max-w-2xl mx-auto">Focused volunteering areas designed to foster local development and community support.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {categories.map((cat, idx) => (
                        <Link key={idx} to={`/browse?category=${cat.title}`} className="glass group p-10 rounded-3xl hover:-translate-y-2 transition-all duration-300 cursor-pointer border-white/50 text-center flex flex-col items-center">
                            <div className="w-20 h-20 bg-white rounded-[2rem] shadow-xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300 border border-slate-100">
                                {React.cloneElement(cat.icon, { size: 40 })}
                            </div>
                            <h3 className="text-2xl font-bold text-slate-800 mb-3 leading-tight">{cat.title}</h3>
                            <p className="text-primary-600 font-bold text-sm bg-primary-50 px-4 py-1.5 rounded-full">{cat.count}</p>
                        </Link>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;
