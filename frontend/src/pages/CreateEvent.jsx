import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Calendar, Clock, MapPin, AlignLeft, Type, Users, ArrowLeft, Loader2, Sparkles } from 'lucide-react';
import { toast } from 'react-hot-toast';

const categories = [
    'Blood Donation Camp',
    'Tree Plantation Drive',
    'Cleanliness Campaign',
    'Charity/Fundraising Event',
    'Health Checkup Camp',
    'Community Festival Celebration',
    'Sports Tournament (Cricket, Football, Volleyball)',
    'Educational Workshop or Seminar',
    'Food Festival',
    'Awareness Program'
];
// Dynamic API URL
const API_BASE_URL = `http://${window.location.hostname}:5000/api/events`;

const CreateEvent = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { token } = useAuth();
    const isEdit = !!id;

    const [formData, setFormData] = useState({
        title: '',
        category: categories[0],
        description: '',
        date: '',
        time: '',
        location: '',
        maxParticipants: ''
    });
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(isEdit);

    useEffect(() => {
        if (isEdit) {
            fetchEvent();
        }
    }, [id]);

    const fetchEvent = async () => {
        try {
            const res = await axios.get(`${API_BASE_URL}/${id}`);
            const event = res.data;
            setFormData({
                title: event.title,
                category: event.category,
                description: event.description,
                date: event.date.split('T')[0],
                time: event.time,
                location: event.location,
                maxParticipants: event.maxParticipants || ''
            });
        } catch (err) {
            toast.error('Failed to fetch event data');
            navigate('/events/mine');
        } finally {
            setFetching(false);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            if (isEdit) {
                await axios.put(`${API_BASE_URL}/${id}`, formData, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                toast.success('Event updated successfully!');
            } else {
                await axios.post(API_BASE_URL, formData, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                toast.success('Event created! Time to change the world.');
            }
            navigate('/events/mine');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Error occurred while saving event');
        } finally {
            setLoading(false);
        }
    };

    if (fetching) return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
            <Loader2 className="animate-spin text-primary-600" size={48} />
            <p className="text-slate-500 font-medium tracking-wide">Initializing form...</p>
        </div>
    );

    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            <button
                onClick={() => navigate(-1)}
                className="flex items-center gap-2 text-slate-500 hover:text-slate-800 font-medium mb-10 transition-colors"
            >
                <ArrowLeft size={20} /> Cancel and Back
            </button>

            <header className="mb-12">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 text-primary-700 text-sm font-bold mb-6 border border-primary-100">
                    <Sparkles size={16} /> Impact Creation
                </div>
                <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
                    {isEdit ? 'Refine Your Event' : 'Create a New Impact'}
                </h1>
                <p className="text-slate-500 text-lg">
                    {isEdit ? 'Update your event details to keep your community informed.' : 'Share your vision and bring people together for a common cause.'}
                </p>
            </header>

            <form onSubmit={handleSubmit} className="glass p-10 md:p-12 rounded-[2.5rem] border-white/60 shadow-2xl space-y-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="space-y-4">
                        <label className="flex items-center gap-2 text-sm font-bold text-slate-700 ml-1">
                            <Type size={16} className="text-primary-500" /> Event Title
                        </label>
                        <input
                            name="title"
                            type="text"
                            required
                            placeholder="e.g. Annual Blood Donation Camp 2024"
                            className="input h-14 bg-white/50"
                            value={formData.title}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="space-y-4">
                        <label className="flex items-center gap-2 text-sm font-bold text-slate-700 ml-1">
                            <Sparkles size={16} className="text-primary-500" /> Category
                        </label>
                        <select
                            name="category"
                            required
                            className="input h-14 bg-white/50 appearance-none"
                            value={formData.category}
                            onChange={handleChange}
                        >
                            {categories.map(cat => (
                                <option key={cat} value={cat}>{cat}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="space-y-4">
                    <label className="flex items-center gap-2 text-sm font-bold text-slate-700 ml-1">
                        <AlignLeft size={16} className="text-primary-500" /> Description
                    </label>
                    <textarea
                        name="description"
                        required
                        rows="6"
                        placeholder="Tell the community what this event is about, why it matters, and what to expect..."
                        className="input py-4 bg-white/50 resize-none"
                        value={formData.description}
                        onChange={handleChange}
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    <div className="space-y-4">
                        <label className="flex items-center gap-2 text-sm font-bold text-slate-700 ml-1">
                            <Calendar size={16} className="text-primary-500" /> Date
                        </label>
                        <input
                            name="date"
                            type="date"
                            required
                            className="input h-14 bg-white/50"
                            value={formData.date}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="space-y-4">
                        <label className="flex items-center gap-2 text-sm font-bold text-slate-700 ml-1">
                            <Clock size={16} className="text-primary-500" /> Time
                        </label>
                        <input
                            name="time"
                            type="time"
                            required
                            className="input h-14 bg-white/50"
                            value={formData.time}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="space-y-4">
                        <label className="flex items-center gap-2 text-sm font-bold text-slate-700 ml-1">
                            <Users size={16} className="text-primary-500" /> Max Participants
                        </label>
                        <input
                            name="maxParticipants"
                            type="number"
                            placeholder="Optional"
                            className="input h-14 bg-white/50"
                            value={formData.maxParticipants}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div className="space-y-4">
                    <label className="flex items-center gap-2 text-sm font-bold text-slate-700 ml-1">
                        <MapPin size={16} className="text-primary-500" /> Location
                    </label>
                    <input
                        name="location"
                        type="text"
                        required
                        placeholder="Full address or meeting point details"
                        className="input h-14 bg-white/50"
                        value={formData.location}
                        onChange={handleChange}
                    />
                </div>

                <div className="pt-6">
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-5 bg-primary-600 text-white rounded-2xl font-bold text-xl hover:bg-primary-500 transition-all shadow-xl shadow-primary-500/20 active:scale-[0.98] flex items-center justify-center gap-4"
                    >
                        {loading ? <Loader2 className="animate-spin" size={24} /> : (isEdit ? 'Update Impact Event' : 'Launch Impact Event')}
                    </button>
                    <p className="mt-6 text-center text-slate-400 text-sm font-medium">
                        By launching this event, you agree to organize it responsibly for your community.
                    </p>
                </div>
            </form>
        </div>
    );
};

export default CreateEvent;
