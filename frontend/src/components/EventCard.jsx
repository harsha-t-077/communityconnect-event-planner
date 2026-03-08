import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Calendar, MapPin, Users, ArrowRight, Heart, TreePine, Recycle, HandHelping, Edit, Trash2, Activity, PartyPopper, Trophy, GraduationCap, Utensils, Megaphone } from 'lucide-react';
import { format } from 'date-fns';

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

const EventCard = ({ event, onEdit, onDelete }) => {
    const { _id, title, category, date, location, attendees, maxParticipants, organizerName } = event;
    const { user } = useAuth();

    return (
        <div className="glass group rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 flex flex-col h-full border border-white/40">
            <div className="relative h-48 bg-slate-200 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
                <div className="absolute top-4 right-4 z-20 flex gap-2">
                    {onDelete && (
                        <button
                            onClick={(e) => { e.preventDefault(); onDelete(_id); }}
                            className="p-2 bg-white/90 backdrop-blur-md rounded-xl text-rose-500 hover:bg-rose-500 hover:text-white transition-all shadow-sm border border-white"
                        >
                            <Trash2 size={16} />
                        </button>
                    )}
                    {onEdit && (
                        <button
                            onClick={(e) => { e.preventDefault(); onEdit(_id); }}
                            className="p-2 bg-white/90 backdrop-blur-md rounded-xl text-slate-700 hover:bg-slate-800 hover:text-white transition-all shadow-sm border border-white"
                        >
                            <Edit size={16} />
                        </button>
                    )}
                    <div className="bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-slate-700 border border-white">
                        {category}
                    </div>
                </div>
                <div className="absolute inset-0 flex items-center justify-center bg-primary-100 group-hover:scale-110 transition-transform duration-500">
                    {categoryIcons[category] ? React.cloneElement(categoryIcons[category], { size: 64, strokeWidth: 1.5, className: 'opacity-40 animate-pulse' }) : null}
                </div>
                <div className="absolute bottom-4 left-4 z-20">
                    <p className="text-white text-xs font-medium uppercase tracking-wider mb-1 opacity-80">{organizerName}</p>
                    <h3 className="text-white text-xl font-bold leading-tight group-hover:text-primary-200 transition-colors">{title}</h3>
                </div>
            </div>

            <div className="p-6 flex-1 flex flex-col">
                <div className="space-y-3 mb-6 flex-1">
                    <div className="flex items-center gap-3 text-slate-600">
                        <Calendar size={18} className="text-primary-500" />
                        <span className="text-sm font-medium">{format(new Date(date), 'PPP')}</span>
                    </div>
                    <div className="flex items-center gap-3 text-slate-600">
                        <MapPin size={18} className="text-primary-500" />
                        <span className="text-sm font-medium truncate">{location}</span>
                    </div>
                    <div className="flex items-center gap-3 text-slate-600">
                        <Users size={18} className="text-primary-500" />
                        <span className="text-sm font-medium">
                            {attendees?.length || 0} {maxParticipants ? `/ ${maxParticipants}` : ''} Participants
                        </span>
                    </div>
                </div>

                <Link
                    to={`/events/${_id}`}
                    className="flex items-center justify-center gap-2 w-full py-3 bg-slate-800 text-white rounded-xl font-semibold hover:bg-primary-600 transition-colors group-hover:translate-y-[-2px] active:translate-y-0 shadow-lg"
                >
                    View Details <ArrowRight size={18} />
                </Link>
            </div>
        </div>
    );
};

export default EventCard;
