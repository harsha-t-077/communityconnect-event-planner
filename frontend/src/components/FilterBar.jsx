import React, { useState } from 'react';
import { Search, Filter, Calendar } from 'lucide-react';

const FilterBar = ({ onFilter }) => {
    const [title, setTitle] = useState('');
    const [category, setCategory] = useState('');
    const [date, setDate] = useState('');

    const handleSearch = () => {
        onFilter({ title, category, date });
    };

    return (
        <div className="glass p-6 rounded-2xl mb-8 flex flex-wrap items-end gap-4">
            <div className="flex-1 min-w-[200px]">
                <label className="block text-sm font-medium text-slate-600 mb-1 ml-1">Search Events</label>
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search by title..."
                        className="input pl-10 h-11"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />
                </div>
            </div>

            <div className="w-full sm:w-48">
                <label className="block text-sm font-medium text-slate-600 mb-1 ml-1">Category</label>
                <div className="relative">
                    <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <select
                        className="input pl-10 h-11 appearance-none"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    >
                        <option value="">All Categories</option>
                        <option value="Blood Donation Camp">Blood Donation</option>
                        <option value="Tree Plantation Drive">Tree Plantation</option>
                        <option value="Cleanliness Campaign">Cleanliness</option>
                        <option value="Charity/Fundraising Event">Charity</option>
                        <option value="Health Checkup Camp">Health Checkup</option>
                        <option value="Community Festival Celebration">Festivals</option>
                        <option value="Sports Tournament (Cricket, Football, Volleyball)">Sports</option>
                        <option value="Educational Workshop or Seminar">Education</option>
                        <option value="Food Festival">Food Festival</option>
                        <option value="Awareness Program">Awareness</option>
                    </select>
                </div>
            </div>

            <div className="w-full sm:w-48">
                <label className="block text-sm font-medium text-slate-600 mb-1 ml-1">Date</label>
                <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                        type="date"
                        className="input pl-10 h-11"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                    />
                </div>
            </div>

            <button
                onClick={handleSearch}
                className="btn-primary h-11 px-8 flex items-center gap-2 group"
            >
                Search <Search size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
        </div>
    );
};

export default FilterBar;
