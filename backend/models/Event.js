const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    category: {
        type: String,
        required: true,
        enum: [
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
        ]
    },
    description: {
        type: String,
        required: true
    },
    date: {
        type: Date,
        required: true
    },
    time: {
        type: String,
        required: true
    },
    location: {
        type: String,
        required: true
    },
    maxParticipants: {
        type: Number,
        default: null
    },
    organizerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    organizerName: {
        type: String,
        required: true
    },
    attendees: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }]
}, {
    timestamps: true
});

module.exports = mongoose.model('Event', eventSchema);
