import { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import api from '../lib/axios';
import { format } from 'date-fns';
import { FaCalendar, FaMapMarkerAlt, FaUsers } from 'react-icons/fa';

interface Event {
    _id: string;
    title: string;
    description: string;
    startAt: string;
    location: string;
    capacity: number;
    attendees: string[];
}

const EventsPage = () => {
    const [events, setEvents] = useState<Event[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const { data } = await api.get('/events');
                setEvents(data);
            } catch (error) {
                console.error('Failed to fetch events', error);
            } finally {
                setLoading(false);
            }
        };

        fetchEvents();
    }, []);

    return (
        <Layout>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="text-center">
                    <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl">Upcoming Events</h2>
                    <p className="mt-4 text-lg text-gray-500 dark:text-gray-400">Join us for workshops, hackathons, and tech talks.</p>
                </div>

                {loading ? (
                    <div className="text-center mt-12 text-gray-500 dark:text-gray-400">Loading events...</div>
                ) : (
                    <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {events.map((event) => (
                            <div key={event._id} className="bg-white dark:bg-dark-card overflow-hidden shadow rounded-lg hover:shadow-md transition-shadow border border-gray-100 dark:border-gray-700">
                                <div className="px-4 py-5 sm:p-6">
                                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{event.title}</h3>
                                    <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">{event.description}</p>

                                    <div className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
                                        <div className="flex items-center">
                                            <FaCalendar className="mr-2 text-primary" />
                                            <span>{format(new Date(event.startAt), 'PPP p')}</span>
                                        </div>
                                        <div className="flex items-center">
                                            <FaMapMarkerAlt className="mr-2 text-primary" />
                                            <span>{event.location}</span>
                                        </div>
                                        <div className="flex items-center">
                                            <FaUsers className="mr-2 text-primary" />
                                            <span>{event.attendees.length} / {event.capacity} Attendees</span>
                                        </div>
                                    </div>

                                    <div className="mt-6">
                                        <button className="w-full bg-teal-50 dark:bg-gray-800 text-primary font-medium py-2 px-4 rounded-md hover:bg-teal-100 dark:hover:bg-gray-700 transition-colors">
                                            View Details
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </Layout>
    );
};

export default EventsPage;
