import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import axios from 'axios';
import FilterBar from '../components/FilterBar';
import EventCard from '../components/EventCard';
import { SearchX, Loader2 } from 'lucide-react';

// Dynamic API URL
const API_BASE_URL = `http://${window.location.hostname}:5000/api/events`;

const BrowseEvents = () => {
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const initialCategory = queryParams.get('category') || '';

    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({
        title: '',
        category: initialCategory,
        date: ''
    });

    useEffect(() => {
        fetchEvents();
    }, [filters]);

    const fetchEvents = async () => {
        setLoading(true);
        try {
            const { title, category, date } = filters;
            let url = `${API_BASE_URL}?sort=upcoming`;
            if (title) url += `&title=${title}`;
            if (category) url += `&category=${category}`;
            if (date) url += `&date=${date}`;

            const res = await axios.get(url);
            setEvents(res.data);
        } catch (err) {
            console.error('Error fetching events:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleFilter = (newFilters) => {
        setFilters(newFilters);
    };

    return (
        <div className="max-w-7xl mx-auto px-4 pt-10">
            <header className="mb-12">
                <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">Browse Events</h1>
                <p className="text-slate-500 text-lg">Find the perfect volunteering opportunity in your community.</p>
            </header>

            <FilterBar onFilter={handleFilter} />

            {loading ? (
                <div className="flex flex-col items-center justify-center py-24 gap-4">
                    <Loader2 className="animate-spin text-primary-500" size={48} />
                    <p className="text-slate-500 font-medium">Finding events for you...</p>
                </div>
            ) : events.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-20">
                    {events.map(event => (
                        <div key={event._id} className="animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both">
                            <EventCard event={event} />
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-24 bg-white/50 backdrop-blur-md rounded-[3rem] border border-slate-200 shadow-sm">
                    <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-400">
                        <SearchX size={40} />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-800 mb-2">No events found</h2>
                    <p className="text-slate-500 max-w-sm mx-auto">Try adjusting your filters or search terms to find what you're looking for.</p>
                    <button
                        onClick={() => setFilters({ title: '', category: '', date: '' })}
                        className="mt-8 text-primary-600 font-bold hover:underline"
                    >
                        Clear all filters
                    </button>
                </div>
            )}
        </div>
    );
};

export default BrowseEvents;
