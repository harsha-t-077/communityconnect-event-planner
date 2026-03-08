import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import EventCard from '../components/EventCard';
import { PlusCircle, Search, Calendar, Heart, Shield, LayoutGrid, Clock, Loader2, Trash2, Edit } from 'lucide-react';
import { toast } from 'react-hot-toast';

const MyEvents = () => {
    const { token } = useAuth();
    const [createdEvents, setCreatedEvents] = useState([]);
    const [joinedEvents, setJoinedEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('created');
    const navigate = useNavigate();
    const API_BASE_URL = `http://${window.location.hostname}:5000/api/events`;

    const fetchMyEvents = async () => {
        try {
            setLoading(true);
            const config = { headers: { Authorization: `Bearer ${token}` } };
            const [createdRes, joinedRes] = await Promise.all([
                axios.get(`${API_BASE_URL}/my/created`, config),
                axios.get(`${API_BASE_URL}/my/joined`, config)
            ]);
            setCreatedEvents(createdRes.data);
            setJoinedEvents(joinedRes.data);
        } catch (err) {
            console.error('Error fetching my events:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (token) fetchMyEvents();
    }, [token]);

    const handleEdit = (id) => {
        navigate(`/events/edit/${id}`);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this event? This action cannot be undone.')) return;

        try {
            await axios.delete(`${API_BASE_URL}/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            toast.success('Event deleted successfully');
            fetchMyEvents();
        } catch (err) {
            toast.error('Failed to delete event');
        }
    };

    const displayEvents = activeTab === 'created' ? createdEvents : joinedEvents;

    if (loading) return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
            <Loader2 className="animate-spin text-primary-600" size={48} />
            <p className="text-slate-500 font-medium">Fetching your events...</p>
        </div>
    );

    return (
        <div className="max-w-7xl mx-auto px-4 pt-10">
            <header className="mb-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div>
                    <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-3 tracking-tighter">My Dashboard</h1>
                    <p className="text-slate-500 text-lg font-medium">Manage the impacts you're leading and the causes you're supporting.</p>
                </div>
                <Link to="/events/create" className="btn-primary py-4 px-8 flex items-center gap-2 text-lg shadow-xl shadow-primary-500/20 active:scale-95 transition-all">
                    <PlusCircle size={22} /> Host New Event
                </Link>
            </header>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                <div className="glass p-8 rounded-[2rem] border-white/60 flex items-center gap-6 shadow-sm">
                    <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center text-primary-600">
                        <Shield size={32} />
                    </div>
                    <div>
                        <p className="text-slate-500 font-bold text-xs uppercase tracking-widest mb-1">Impacts Created</p>
                        <p className="text-3xl font-black text-slate-800">{createdEvents.length}</p>
                    </div>
                </div>
                <div className="glass p-8 rounded-[2rem] border-white/60 flex items-center gap-6 shadow-sm">
                    <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600">
                        <Heart size={32} />
                    </div>
                    <div>
                        <p className="text-slate-500 font-bold text-xs uppercase tracking-widest mb-1">Impacts Joined</p>
                        <p className="text-3xl font-black text-slate-800">{joinedEvents.length}</p>
                    </div>
                </div>
                <div className="hidden lg:flex glass p-8 rounded-[2rem] border-white/60 items-center gap-6 shadow-sm">
                    <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-600">
                        <LayoutGrid size={32} />
                    </div>
                    <div>
                        <p className="text-slate-500 font-bold text-xs uppercase tracking-widest mb-1">Total Participation</p>
                        <p className="text-3xl font-black text-slate-800">{createdEvents.length + joinedEvents.length}</p>
                    </div>
                </div>
            </div>

            {/* Tab Navigation */}
            <div className="flex gap-4 p-2 bg-slate-100 rounded-2xl mb-10 w-fit">
                <button
                    onClick={() => setActiveTab('created')}
                    className={`px-8 py-3 rounded-xl font-bold transition-all ${activeTab === 'created' ? 'bg-white text-slate-900 shadow-md' : 'text-slate-500 hover:text-slate-800'}`}
                >
                    Organizing ({createdEvents.length})
                </button>
                <button
                    onClick={() => setActiveTab('joined')}
                    className={`px-8 py-3 rounded-xl font-bold transition-all ${activeTab === 'joined' ? 'bg-white text-slate-900 shadow-md' : 'text-slate-500 hover:text-slate-800'}`}
                >
                    Joining ({joinedEvents.length})
                </button>
            </div>

            {displayEvents.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-20">
                    {displayEvents.map(event => (
                        <div key={event._id} className="animate-in fade-in zoom-in-95 duration-500 fill-mode-both">
                            <EventCard
                                event={event}
                                onEdit={activeTab === 'created' ? handleEdit : null}
                                onDelete={activeTab === 'created' ? handleDelete : null}
                            />
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-20 glass rounded-[3rem] border-dashed border-2 border-slate-200">
                    <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-300">
                        <Clock size={32} />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-800 mb-2">No {activeTab} events yet</h3>
                    <p className="text-slate-500 max-w-sm mx-auto mb-8 font-medium">Ready to start making a difference in your community?</p>
                    <Link to={activeTab === 'created' ? '/events/create' : '/browse'} className="btn-primary py-3 px-8 inline-flex">
                        {activeTab === 'created' ? 'Create Your First Event' : 'Find Events to Join'}
                    </Link>
                </div>
            )}
        </div>
    );
};

export default MyEvents;
