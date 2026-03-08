import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Calendar, MapPin, Clock, Users, User, ArrowLeft, Trash2, Edit, Heart, TreePine, Recycle, HandHelping, Activity, PartyPopper, Trophy, GraduationCap, Utensils, Megaphone, Loader2 } from 'lucide-react';
import { format } from 'date-fns';
import { toast } from 'react-hot-toast';

const categoryIcons = {
    'Blood Donation Camp': <Heart className="text-red-500" />,
    'Tree Plantation Drive': <TreePine className="text-emerald-500" />,
    'Cleanliness Campaign': <Recycle className="text-blue-500" />,
    'Charity/Fundraising Event': <HandHelping className="text-amber-500" />,
    'Health Checkup Camp': <Activity className="text-rose-500" />,
    'Community Festival Celebration': <PartyPopper className="text-purple-500" />,
    'Sports Tournament (Cricket, Football, Volleyball)': <Trophy className="text-orange-500" />,
    'Educational Workshop or Seminar': <GraduationCap className="text-indigo-500" />,
    'Food Festival': <Utensils className="text-amber-500" />,
    'Awareness Program': <Megaphone className="text-blue-500" />,
};

const EventDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user, token } = useAuth();
    const [event, setEvent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [rsvpLoading, setRsvpLoading] = useState(false);

    const API_BASE_URL = `http://${window.location.hostname}:5000/api/events`;

    useEffect(() => {
        fetchEvent();
    }, [id]);

    const fetchEvent = async () => {
        try {
            const res = await axios.get(`${API_BASE_URL}/${id}`);
            setEvent(res.data);
        } catch (err) {
            console.error('Error fetching event:', err);
            toast.error('Failed to load event details');
        } finally {
            setLoading(false);
        }
    };

    const handleRSVP = async () => {
        if (!user) {
            toast.error('Please login to RSVP');
            return navigate('/login');
        }

        if (!event) return;

        setRsvpLoading(true);
        try {
            const isAttending = event.attendees && event.attendees.some(a => (a._id || a) === user.id);
            const endpoint = isAttending ? 'cancel-rsvp' : 'rsvp';
            await axios.post(`${API_BASE_URL}/${id}/${endpoint}`, {}, {
                headers: { Authorization: `Bearer ${token}` }
            });

            toast.success(isAttending ? 'RSVP cancelled successfully' : 'RSVP successful! See you there!');
            fetchEvent();
        } catch (err) {
            toast.error(err.response?.data?.message || 'Something went wrong');
        } finally {
            setRsvpLoading(false);
        }
    };

    const handleDelete = async () => {
        if (!window.confirm('Are you sure you want to delete this event?')) return;

        try {
            await axios.delete(`${API_BASE_URL}/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            toast.success('Event deleted successfully');
            navigate('/events/mine');
        } catch (err) {
            toast.error('Failed to delete event');
        }
    };

    if (loading) return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
            <div className="w-16 h-16 border-4 border-primary-100 border-t-primary-600 rounded-full animate-spin" />
            <p className="text-slate-500 font-medium">Loading event details...</p>
        </div>
    );

    if (!event) return (
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
            <h2 className="text-3xl font-bold text-slate-800">Event not found</h2>
            <Link to="/browse" className="text-primary-600 font-bold mt-4 inline-block">Back to browsing</Link>
        </div>
    );

    const isOrganizer = user && event?.organizerId?._id === user.id;
    const isAttending = user && event?.attendees?.some(a => (a?._id || a) === user.id);
    const isFull = event?.maxParticipants && (event?.attendees?.length || 0) >= event?.maxParticipants;

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <button
                onClick={() => navigate(-1)}
                className="flex items-center gap-2 text-slate-500 hover:text-slate-800 font-medium mb-8 transition-colors"
            >
                <ArrowLeft size={20} /> Back
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Left Column: Event Content */}
                <div className="lg:col-span-2 space-y-10">
                    <section>
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-50 text-primary-600 text-sm font-bold mb-6 border border-primary-100">
                            {event.category}
                        </div>
                        <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6 leading-tight tracking-tight">
                            {event.title}
                        </h1>
                        <div className="flex flex-wrap gap-6 text-slate-600">
                            <div className="flex items-center gap-2 font-medium">
                                <User size={20} className="text-primary-500" />
                                Organized by <span className="text-slate-900">{event.organizerName}</span>
                            </div>
                        </div>
                    </section>

                    <div className="aspect-video bg-slate-100 rounded-[2.5rem] flex items-center justify-center overflow-hidden border border-slate-200 relative shadow-inner">
                        <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-transparent pointer-events-none" />
                        {categoryIcons[event.category] ? React.cloneElement(categoryIcons[event.category], { size: 120, className: 'opacity-20 stroke-[1]' }) : null}
                    </div>

                    <section>
                        <h2 className="text-2xl font-bold text-slate-900 mb-6">About this Event</h2>
                        <div className="prose prose-slate lg:prose-xl max-w-none text-slate-600 leading-relaxed whitespace-pre-wrap">
                            {event.description}
                        </div>
                    </section>

                    {/* Attendee List */}
                    <section className="bg-slate-50 rounded-[2rem] p-8 border border-slate-200">
                        <div className="flex justify-between items-center mb-8">
                            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Attendees ({event?.attendees?.length || 0})</h2>
                            {event?.maxParticipants && (
                                <span className="text-sm font-bold bg-white px-4 py-1.5 rounded-full shadow-sm border border-slate-100 text-slate-500">
                                    Limit: {event.maxParticipants}
                                </span>
                            )}
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {event.attendees && event.attendees.map(attendee => {
                                if (!attendee || typeof attendee !== 'object') return null;
                                return (
                                    <div key={attendee._id} className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-slate-100 transition-all hover:shadow-md">
                                        <div className="w-10 h-10 bg-primary-100 text-primary-600 font-bold rounded-full flex items-center justify-center">
                                            {attendee.name ? attendee.name.charAt(0) : '?'}
                                        </div>
                                        <span className="font-semibold text-slate-800">{attendee.name || 'Anonymous User'}</span>
                                    </div>
                                );
                            })}
                            {(!event.attendees || event.attendees.length === 0) && (
                                <div className="col-span-2 text-center py-8 text-slate-400 font-medium italic">
                                    Be the first one to RSVP!
                                </div>
                            )}
                        </div>
                    </section>
                </div>

                {/* Right Column: Event Info Card */}
                <div className="space-y-8">
                    <div className="glass p-8 rounded-[2.5rem] border-white/60 sticky top-8 shadow-2xl">
                        <div className="space-y-8 mb-10">
                            <div className="flex gap-4">
                                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-md shrink-0">
                                    <Calendar className="text-primary-500" size={24} />
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Date</p>
                                    <p className="text-lg font-bold text-slate-800">
                                        {event?.date ? (() => {
                                            try {
                                                return format(new Date(event.date), 'EEEE, MMMM do, yyyy');
                                            } catch (e) {
                                                return 'Date tbd';
                                            }
                                        })() : 'No date set'}
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-md shrink-0">
                                    <Clock className="text-primary-500" size={24} />
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Time</p>
                                    <p className="text-lg font-bold text-slate-800">{event.time}</p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-md shrink-0">
                                    <MapPin className="text-primary-500" size={24} />
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Location</p>
                                    <p className="text-lg font-bold text-slate-800">{event.location}</p>
                                </div>
                            </div>
                        </div>

                        {isOrganizer ? (
                            <div className="space-y-4">
                                <Link
                                    to={`/events/edit/${id}`}
                                    className="flex items-center justify-center gap-2 w-full py-4 bg-slate-800 text-white rounded-2xl font-bold hover:bg-slate-700 transition-all shadow-lg active:scale-95"
                                >
                                    <Edit size={20} /> Edit Event
                                </Link>
                                <button
                                    onClick={handleDelete}
                                    className="flex items-center justify-center gap-2 w-full py-4 bg-rose-50 text-rose-600 border border-rose-100 rounded-2xl font-bold hover:bg-rose-100 transition-all active:scale-95"
                                >
                                    <Trash2 size={20} /> Delete Event
                                </button>
                            </div>
                        ) : (
                            <button
                                onClick={handleRSVP}
                                disabled={rsvpLoading || (!isAttending && isFull)}
                                className={`w-full py-5 rounded-2xl font-bold text-lg shadow-xl shadow-primary-500/20 transition-all active:scale-95 flex items-center justify-center gap-3 ${isAttending
                                    ? 'bg-rose-500 text-white hover:bg-rose-600'
                                    : isFull
                                        ? 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'
                                        : 'bg-primary-600 text-white hover:bg-primary-500'
                                    }`}
                            >
                                {rsvpLoading ? (
                                    <Loader2 className="animate-spin" size={24} />
                                ) : isAttending ? (
                                    'Cancel RSVP'
                                ) : isFull ? (
                                    'Event Full'
                                ) : (
                                    'RSVP Now'
                                )}
                            </button>
                        )}

                        <p className="mt-6 text-center text-slate-400 text-sm font-medium">
                            {isAttending
                                ? "You're scheduled to attend this event!"
                                : isFull
                                    ? "This event has reached its capacity."
                                    : "Join the community and make an impact!"}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EventDetails;
