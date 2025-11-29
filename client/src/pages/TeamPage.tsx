import Layout from '../components/Layout';
// Icons removed as they are not currently used in the mock data display

const TeamPage = () => {
    // Mock data for now, ideally fetch from API
    const mentors = [
        { name: 'Mentor One', role: 'Technical Mentor', image: 'https://ui-avatars.com/api/?name=Mentor+One&background=2A9D8F&color=fff' },
        { name: 'Mentor Two', role: 'Design Mentor', image: 'https://ui-avatars.com/api/?name=Mentor+Two&background=2A9D8F&color=fff' },
    ];

    const members = [
        { name: 'Member 1', role: 'President', image: 'https://ui-avatars.com/api/?name=Member+1&background=random' },
        { name: 'Member 2', role: 'Vice President', image: 'https://ui-avatars.com/api/?name=Member+2&background=random' },
        { name: 'Member 3', role: 'Secretary', image: 'https://ui-avatars.com/api/?name=Member+3&background=random' },
        { name: 'Member 4', role: 'Treasurer', image: 'https://ui-avatars.com/api/?name=Member+4&background=random' },
    ];

    return (
        <Layout>
            <div className="bg-white dark:bg-transparent py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl">Meet Our Team</h2>
                    <p className="mt-4 text-lg text-gray-500 dark:text-gray-400">The dedicated individuals behind CITC.</p>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 border-b dark:border-gray-700 pb-2">Mentors</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                        {mentors.map((person, index) => (
                            <div key={index} className="text-center">
                                <img className="mx-auto h-32 w-32 rounded-full object-cover border-4 border-white dark:border-gray-700 shadow-lg" src={person.image} alt={person.name} />
                                <h3 className="mt-4 text-lg font-medium text-gray-900 dark:text-white">{person.name}</h3>
                                <p className="text-primary">{person.role}</p>
                            </div>
                        ))}
                    </div>

                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mt-16 mb-8 border-b dark:border-gray-700 pb-2">Executive Committee</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                        {members.map((person, index) => (
                            <div key={index} className="text-center">
                                <img className="mx-auto h-32 w-32 rounded-full object-cover border-4 border-white dark:border-gray-700 shadow-lg" src={person.image} alt={person.name} />
                                <h3 className="mt-4 text-lg font-medium text-gray-900 dark:text-white">{person.name}</h3>
                                <p className="text-gray-500 dark:text-gray-400">{person.role}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default TeamPage;
