const { useState, useEffect } = React;

// API base URL
const API_BASE = 'http://localhost:8081/api';

// Authentication credentials (from application.properties)
const AUTH_CREDENTIALS = {
    username: 'user',
    password: 'pass'
};

// Navigation component
function Navigation({ currentPage, setCurrentPage, isAuthenticated, onSignOut }) {
    return (
        <nav className="bg-gradient-to-r from-blue-600 to-indigo-700 shadow-lg">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center">
                        <h1 className="text-white text-2xl font-bold cursor-pointer" onClick={() => setCurrentPage('home')}>
                            ⚽ League Table
                        </h1>
                    </div>
                    <div className="flex space-x-4">
                        <button
                            onClick={() => setCurrentPage('home')}
                            className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                                currentPage === 'home' 
                                    ? 'bg-white text-blue-600' 
                                    : 'text-white hover:bg-white/20'
                            }`}
                        >
                            Home
                        </button>
                        <button
                            onClick={() => setCurrentPage('leagues')}
                            className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                                currentPage === 'leagues' 
                                    ? 'bg-white text-blue-600' 
                                    : 'text-white hover:bg-white/20'
                            }`}
                        >
                            Leagues
                        </button>
                        {isAuthenticated ? (
                            <button
                                onClick={() => setCurrentPage('admin')}
                                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                                    currentPage === 'admin' 
                                        ? 'bg-white text-blue-600' 
                                        : 'text-white hover:bg-white/20'
                                }`}
                            >
                                Admin
                            </button>
                        ) : (
                            <button
                                onClick={() => setCurrentPage('signin')}
                                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                                    currentPage === 'signin' 
                                        ? 'bg-white text-blue-600' 
                                        : 'text-white hover:bg-white/20'
                                }`}
                            >
                                Sign In
                            </button>
                        )}
                        {isAuthenticated && (
                            <button
                                onClick={onSignOut}
                                className="px-4 py-2 rounded-lg font-medium text-white hover:bg-white/20 transition-all duration-200"
                            >
                                Sign Out
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}

// Homepage component
function Homepage({ setCurrentPage }) {
    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
            <Navigation currentPage="home" setCurrentPage={setCurrentPage} isAuthenticated={false} onSignOut={() => {}} />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="text-center">
                    <h2 className="text-5xl font-bold text-gray-900 mb-6">
                        Welcome to League Table
                    </h2>
                    <p className="text-xl text-gray-600 mb-12">
                        View and manage sports league standings with ease
                    </p>
                    <div className="flex justify-center">
                        <button
                            onClick={() => setCurrentPage('leagues')}
                            className="px-8 py-4 bg-blue-600 text-white rounded-xl font-semibold text-lg hover:bg-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl"
                        >
                            View Leagues
                        </button>
                    </div>
                </div>
                
                <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-200">
                        <div className="text-4xl mb-4">📊</div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">View Standings</h3>
                        <p className="text-gray-600">Check real-time league standings and team statistics</p>
                    </div>
                    <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-200">
                        <div className="text-4xl mb-4">🏆</div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">Multiple Leagues</h3>
                        <p className="text-gray-600">Support for multiple sports leagues and competitions</p>
                    </div>
                    <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-200">
                        <div className="text-4xl mb-4">⚙️</div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">Easy Management</h3>
                        <p className="text-gray-600">Simple admin interface to manage teams and stats</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Leagues list component
function LeaguesList({ setCurrentPage, setSelectedLeague, isAuthenticated, onSignOut }) {
    const [leagues, setLeagues] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`${API_BASE}/leagues`)
            .then(res => res.json())
            .then(data => {
                setLeagues(data);
                setLoading(false);
            })
            .catch(err => {
                console.error('Error fetching leagues:', err);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
                <Navigation currentPage="leagues" setCurrentPage={setCurrentPage} isAuthenticated={isAuthenticated} onSignOut={onSignOut} />
                <div className="flex items-center justify-center h-96">
                    <div className="text-2xl text-gray-600">Loading...</div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
            <Navigation currentPage="leagues" setCurrentPage={setCurrentPage} isAuthenticated={isAuthenticated} onSignOut={onSignOut} />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <h2 className="text-4xl font-bold text-gray-900 mb-8">All Leagues</h2>
                {leagues.length === 0 ? (
                    <div className="bg-white rounded-2xl p-12 shadow-lg text-center">
                        <p className="text-xl text-gray-600">No leagues available yet.</p>
                        {isAuthenticated && (
                            <button
                                onClick={() => setCurrentPage('admin')}
                                className="mt-4 px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-all duration-200"
                            >
                                Create a League
                            </button>
                        )}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {leagues.map(league => (
                            <div
                                key={league.leagueName}
                                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-200 cursor-pointer border-2 border-transparent hover:border-blue-500"
                                onClick={() => {
                                    setSelectedLeague(league.leagueName);
                                    setCurrentPage('standings');
                                }}
                            >
                                <div className="text-5xl mb-4">🏆</div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                                    {league.leagueName}
                                </h3>
                                <p className="text-gray-600">Click to view standings</p>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

// Standings table component
function StandingsTable({ leagueName, setCurrentPage, isAuthenticated, onSignOut }) {
    const [standings, setStandings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (leagueName) {
            fetch(`${API_BASE}/tables/${leagueName}`)
                .then(res => res.json())
                .then(data => {
                    setStandings(data);
                    setLoading(false);
                })
                .catch(err => {
                    console.error('Error fetching standings:', err);
                    setLoading(false);
                });
        }
    }, [leagueName]);

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
                <Navigation currentPage="standings" setCurrentPage={setCurrentPage} isAuthenticated={isAuthenticated} onSignOut={onSignOut} />
                <div className="flex items-center justify-center h-96">
                    <div className="text-2xl text-gray-600">Loading...</div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
            <Navigation currentPage="standings" setCurrentPage={setCurrentPage} isAuthenticated={isAuthenticated} onSignOut={onSignOut} />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <button
                    onClick={() => setCurrentPage('leagues')}
                    className="mb-6 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300 transition-all duration-200"
                >
                    ← Back to Leagues
                </button>
                <h2 className="text-4xl font-bold text-gray-900 mb-8">
                    {leagueName} Standings
                </h2>
                {standings.length === 0 ? (
                    <div className="bg-white rounded-2xl p-12 shadow-lg text-center">
                        <p className="text-xl text-gray-600">No teams in this league yet.</p>
                    </div>
                ) : (
                    <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                        <table className="w-full">
                            <thead className="bg-gradient-to-r from-blue-600 to-indigo-700">
                                <tr>
                                    <th className="px-6 py-4 text-left text-sm font-semibold text-white uppercase tracking-wider">Position</th>
                                    <th className="px-6 py-4 text-left text-sm font-semibold text-white uppercase tracking-wider">Team</th>
                                    <th className="px-6 py-4 text-center text-sm font-semibold text-white uppercase tracking-wider">Points</th>
                                    <th className="px-6 py-4 text-center text-sm font-semibold text-white uppercase tracking-wider">Played</th>
                                    <th className="px-6 py-4 text-center text-sm font-semibold text-white uppercase tracking-wider">Won</th>
                                    <th className="px-6 py-4 text-center text-sm font-semibold text-white uppercase tracking-wider">Lost</th>
                                    <th className="px-6 py-4 text-center text-sm font-semibold text-white uppercase tracking-wider">Drawn</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {standings.map((team, index) => (
                                    <tr key={team.id} className="hover:bg-gray-50 transition-colors duration-150">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full font-bold ${
                                                index === 0 ? 'bg-yellow-400 text-yellow-900' :
                                                index === 1 ? 'bg-gray-300 text-gray-700' :
                                                index === 2 ? 'bg-amber-600 text-white' :
                                                'bg-gray-100 text-gray-700'
                                            }`}>
                                                {index + 1}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm font-medium text-gray-900">{team.teamName}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-center">
                                            <span className="inline-flex px-3 py-1 text-sm font-semibold rounded-full bg-blue-100 text-blue-800">
                                                {team.points}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-center text-sm text-gray-700">{team.gamesPlayed}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-center text-sm text-green-600 font-medium">{team.wins}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-center text-sm text-red-600 font-medium">{team.losses}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-center text-sm text-gray-600 font-medium">{team.draws}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}

// Sign In component
function SignIn({ setCurrentPage, onSignIn }) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        if (username === AUTH_CREDENTIALS.username && password === AUTH_CREDENTIALS.password) {
            onSignIn();
            setCurrentPage('admin');
        } else {
            setError('Invalid credentials');
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
            <Navigation currentPage="signin" setCurrentPage={setCurrentPage} isAuthenticated={false} onSignOut={() => {}} />
            <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="bg-white rounded-2xl shadow-lg p-8">
                    <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Sign In</h2>
                    {error && (
                        <div className="mb-4 p-4 bg-red-100 text-red-700 rounded-lg text-center">
                            {error}
                        </div>
                    )}
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                placeholder="Enter username"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                placeholder="Enter password"
                            />
                        </div>
                        <button
                            type="submit"
                            className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-all duration-200"
                        >
                            Sign In
                        </button>
                    </form>
                    <div className="mt-6 text-center text-sm text-gray-600">
                        <p>Use the following credentials:</p>
                        <p className="font-medium mt-1">Username: <span className="text-blue-600">{AUTH_CREDENTIALS.username}</span></p>
                        <p className="font-medium">Password: <span className="text-blue-600">{AUTH_CREDENTIALS.password}</span></p>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Admin dashboard component
function AdminDashboard({ setCurrentPage, onSignOut }) {
    const [activeTab, setActiveTab] = useState('overview');
    const [refreshKey, setRefreshKey] = useState(0);

    const handleLeagueCreated = () => {
        setRefreshKey(prev => prev + 1);
    };

    const handleTeamAdded = () => {
        setRefreshKey(prev => prev + 1);
    };

    const handleTeamUpdated = () => {
        setRefreshKey(prev => prev + 1);
    };

    const handleFixtureUpdated = () => {
        setRefreshKey(prev => prev + 1);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
            <Navigation currentPage="admin" setCurrentPage={setCurrentPage} isAuthenticated={true} onSignOut={onSignOut} />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <h2 className="text-4xl font-bold text-gray-900 mb-8">Admin Dashboard</h2>
                
                <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                    <div className="flex border-b border-gray-200 flex-wrap">
                        <button
                            onClick={() => setActiveTab('overview')}
                            className={`flex-1 px-4 py-4 text-sm font-medium transition-colors duration-200 ${
                                activeTab === 'overview' 
                                    ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600' 
                                    : 'text-gray-600 hover:bg-gray-50'
                            }`}
                        >
                            Overview
                        </button>
                        <button
                            onClick={() => setActiveTab('create-league')}
                            className={`flex-1 px-4 py-4 text-sm font-medium transition-colors duration-200 ${
                                activeTab === 'create-league' 
                                    ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600' 
                                    : 'text-gray-600 hover:bg-gray-50'
                            }`}
                        >
                            Create League
                        </button>
                        <button
                            onClick={() => setActiveTab('add-team')}
                            className={`flex-1 px-4 py-4 text-sm font-medium transition-colors duration-200 ${
                                activeTab === 'add-team' 
                                    ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600' 
                                    : 'text-gray-600 hover:bg-gray-50'
                            }`}
                        >
                            Add Team
                        </button>
                        <button
                            onClick={() => setActiveTab('fixtures')}
                            className={`flex-1 px-4 py-4 text-sm font-medium transition-colors duration-200 ${
                                activeTab === 'fixtures' 
                                    ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600' 
                                    : 'text-gray-600 hover:bg-gray-50'
                            }`}
                        >
                            Fixtures
                        </button>
                        <button
                            onClick={() => setActiveTab('update-team')}
                            className={`flex-1 px-4 py-4 text-sm font-medium transition-colors duration-200 ${
                                activeTab === 'update-team' 
                                    ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600' 
                                    : 'text-gray-600 hover:bg-gray-50'
                            }`}
                        >
                            Update Team
                        </button>
                    </div>
                    
                    <div className="p-6">
                        {activeTab === 'overview' && <AdminOverview setCurrentPage={setCurrentPage} refreshKey={refreshKey} />}
                        {activeTab === 'create-league' && <CreateLeagueForm onLeagueCreated={handleLeagueCreated} />}
                        {activeTab === 'add-team' && <AddTeamForm refreshKey={refreshKey} onTeamAdded={handleTeamAdded} />}
                        {activeTab === 'fixtures' && <FixturesManagement refreshKey={refreshKey} onFixtureUpdated={handleFixtureUpdated} />}
                        {activeTab === 'update-team' && <UpdateTeamForm setCurrentPage={setCurrentPage} refreshKey={refreshKey} onTeamUpdated={handleTeamUpdated} />}
                    </div>
                </div>
            </div>
        </div>
    );
}

// Admin overview component
function AdminOverview({ setCurrentPage, refreshKey }) {
    const [leagues, setLeagues] = useState([]);
    const [teams, setTeams] = useState([]);

    useEffect(() => {
        Promise.all([
            fetch(`${API_BASE}/admin/leagues`).then(res => res.json()),
            fetch(`${API_BASE}/admin/teams`).then(res => res.json())
        ]).then(([leaguesData, teamsData]) => {
            setLeagues(leaguesData);
            setTeams(teamsData);
        }).catch(err => console.error('Error fetching data:', err));
    }, [refreshKey]);

    const handleDeleteLeague = async (leagueName) => {
        if (!confirm(`Are you sure you want to delete league "${leagueName}"? This will also delete all teams and fixtures in this league.`)) {
            return;
        }

        try {
            const response = await fetch(`${API_BASE}/admin/league/${leagueName}`, {
                method: 'DELETE'
            });

            if (response.ok) {
                // Refresh data
                Promise.all([
                    fetch(`${API_BASE}/admin/leagues`).then(res => res.json()),
                    fetch(`${API_BASE}/admin/teams`).then(res => res.json())
                ]).then(([leaguesData, teamsData]) => {
                    setLeagues(leaguesData);
                    setTeams(teamsData);
                });
            } else {
                alert('Failed to delete league');
            }
        } catch (err) {
            alert('Error deleting league: ' + err.message);
        }
    };

    const handleDeleteTeam = async (teamId) => {
        if (!confirm('Are you sure you want to delete this team?')) {
            return;
        }

        try {
            const response = await fetch(`${API_BASE}/admin/team/${teamId}`, {
                method: 'DELETE'
            });

            if (response.ok) {
                // Refresh data
                Promise.all([
                    fetch(`${API_BASE}/admin/leagues`).then(res => res.json()),
                    fetch(`${API_BASE}/admin/teams`).then(res => res.json())
                ]).then(([leaguesData, teamsData]) => {
                    setLeagues(leaguesData);
                    setTeams(teamsData);
                });
            } else {
                alert('Failed to delete team');
            }
        } catch (err) {
            alert('Error deleting team: ' + err.message);
        }
    };

    return (
        <div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white">
                    <div className="text-4xl font-bold mb-2">{leagues.length}</div>
                    <div className="text-blue-100">Total Leagues</div>
                </div>
                <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-2xl p-6 text-white">
                    <div className="text-4xl font-bold mb-2">{teams.length}</div>
                    <div className="text-indigo-100">Total Teams</div>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white rounded-2xl shadow-lg p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">Leagues</h3>
                    {leagues.length === 0 ? (
                        <p className="text-gray-500">No leagues yet.</p>
                    ) : (
                        <ul className="space-y-2">
                            {leagues.map(league => (
                                <li key={league.leagueName} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                                    <span className="font-medium">{league.leagueName}</span>
                                    <div className="flex space-x-2">
                                        <button
                                            onClick={() => {
                                                setSelectedLeague(league.leagueName);
                                                setCurrentPage('standings');
                                            }}
                                            className="text-blue-600 hover:text-blue-800 font-medium"
                                        >
                                            View
                                        </button>
                                        <button
                                            onClick={() => handleDeleteLeague(league.leagueName)}
                                            className="text-red-600 hover:text-red-800 font-medium"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
                <div className="bg-white rounded-2xl shadow-lg p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">Teams</h3>
                    {teams.length === 0 ? (
                        <p className="text-gray-500">No teams yet.</p>
                    ) : (
                        <ul className="space-y-2">
                            {teams.map(team => (
                                <li key={team.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                                    <div>
                                        <div className="font-medium">{team.teamName}</div>
                                        <div className="text-sm text-gray-600">{team.league?.leagueName || 'No league'} - {team.points} pts</div>
                                    </div>
                                    <button
                                        onClick={() => handleDeleteTeam(team.id)}
                                        className="text-red-600 hover:text-red-800 font-medium"
                                    >
                                        Delete
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
            <div className="space-y-4 mt-8">
                <h3 className="text-xl font-semibold text-gray-900">Quick Actions</h3>
                <div className="flex space-x-4">
                    <button
                        onClick={() => setCurrentPage('leagues')}
                        className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-all duration-200"
                    >
                        View All Leagues
                    </button>
                </div>
            </div>
        </div>
    );
}

// Create league form component
function CreateLeagueForm({ onLeagueCreated }) {
    const [leagueName, setLeagueName] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setError('');

        try {
            const response = await fetch(`${API_BASE}/admin/create-league`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ leagueName })
            });

            if (response.ok) {
                setMessage('League created successfully!');
                setLeagueName('');
                if (onLeagueCreated) {
                    onLeagueCreated();
                }
            } else {
                const data = await response.text();
                setError(data || 'Failed to create league');
            }
        } catch (err) {
            setError('Error creating league: ' + err.message);
        }
    };

    return (
        <div className="max-w-md">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Create New League</h3>
            {message && (
                <div className="mb-4 p-4 bg-green-100 text-green-700 rounded-lg">
                    {message}
                </div>
            )}
            {error && (
                <div className="mb-4 p-4 bg-red-100 text-red-700 rounded-lg">
                    {error}
                </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">League Name</label>
                    <input
                        type="text"
                        value={leagueName}
                        onChange={(e) => setLeagueName(e.target.value)}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                        placeholder="Enter league name"
                    />
                </div>
                <button
                    type="submit"
                    className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-all duration-200"
                >
                    Create League
                </button>
            </form>
        </div>
    );
}

// Add team form component
function AddTeamForm({ refreshKey, onTeamAdded }) {
    const [leagues, setLeagues] = useState([]);
    const [formData, setFormData] = useState({
        leagueName: '',
        teamName: ''
    });
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        fetch(`${API_BASE}/admin/leagues`)
            .then(res => res.json())
            .then(data => setLeagues(data))
            .catch(err => console.error('Error fetching leagues:', err));
    }, [refreshKey]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setError('');

        try {
            const response = await fetch(`${API_BASE}/admin/add-team`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    leagueName: formData.leagueName,
                    team: {
                        teamName: formData.teamName,
                        points: 0,
                        gamesPlayed: 0,
                        wins: 0,
                        losses: 0,
                        draws: 0
                    }
                })
            });

            if (response.ok) {
                setMessage('Team added successfully!');
                setFormData({
                    leagueName: '',
                    teamName: ''
                });
                if (onTeamAdded) {
                    onTeamAdded();
                }
            } else {
                const data = await response.text();
                setError(data || 'Failed to add team');
            }
        } catch (err) {
            setError('Error adding team: ' + err.message);
        }
    };

    return (
        <div className="max-w-md">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Add Team to League</h3>
            {message && (
                <div className="mb-4 p-4 bg-green-100 text-green-700 rounded-lg">
                    {message}
                </div>
            )}
            {error && (
                <div className="mb-4 p-4 bg-red-100 text-red-700 rounded-lg">
                    {error}
                </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Select League</label>
                    <select
                        value={formData.leagueName}
                        onChange={(e) => setFormData({...formData, leagueName: e.target.value})}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    >
                        <option value="">Choose a league</option>
                        {leagues.map(league => (
                            <option key={league.leagueName} value={league.leagueName}>
                                {league.leagueName}
                            </option>
                        ))}
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Team Name</label>
                    <input
                        type="text"
                        value={formData.teamName}
                        onChange={(e) => setFormData({...formData, teamName: e.target.value})}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                        placeholder="Enter team name"
                    />
                </div>
                <button
                    type="submit"
                    className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-all duration-200"
                >
                    Add Team
                </button>
            </form>
        </div>
    );
}

// Update team form component
function UpdateTeamForm({ setCurrentPage, refreshKey, onTeamUpdated }) {
    const [teams, setTeams] = useState([]);
    const [selectedTeam, setSelectedTeam] = useState(null);
    const [formData, setFormData] = useState({
        points: 0,
        gamesPlayed: 0,
        wins: 0,
        losses: 0,
        draws: 0
    });
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        fetch(`${API_BASE}/admin/teams`)
            .then(res => res.json())
            .then(data => setTeams(data))
            .catch(err => console.error('Error fetching teams:', err));
    }, [refreshKey]);

    const handleTeamSelect = (team) => {
        setSelectedTeam(team);
        setFormData({
            points: team.points,
            gamesPlayed: team.gamesPlayed,
            wins: team.wins,
            losses: team.losses,
            draws: team.draws
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!selectedTeam) return;

        setMessage('');
        setError('');

        try {
            const response = await fetch(`${API_BASE}/admin/update-team/${selectedTeam.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    points: parseInt(formData.points),
                    gamesPlayed: parseInt(formData.gamesPlayed),
                    wins: parseInt(formData.wins),
                    losses: parseInt(formData.losses),
                    draws: parseInt(formData.draws)
                })
            });

            if (response.ok) {
                setMessage('Team updated successfully!');
                // Refresh teams list
                fetch(`${API_BASE}/admin/teams`)
                    .then(res => res.json())
                    .then(data => setTeams(data));
                if (onTeamUpdated) {
                    onTeamUpdated();
                }
            } else {
                const data = await response.text();
                setError(data || 'Failed to update team');
            }
        } catch (err) {
            setError('Error updating team: ' + err.message);
        }
    };

    return (
        <div className="max-w-2xl">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Update Team Statistics</h3>
            {message && (
                <div className="mb-4 p-4 bg-green-100 text-green-700 rounded-lg">
                    {message}
                </div>
            )}
            {error && (
                <div className="mb-4 p-4 bg-red-100 text-red-700 rounded-lg">
                    {error}
                </div>
            )}
            
            {!selectedTeam ? (
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Select Team to Update</label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {teams.map(team => (
                            <button
                                key={team.id}
                                onClick={() => handleTeamSelect(team)}
                                className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200 text-left border-2 border-transparent hover:border-blue-500"
                            >
                                <div className="font-medium text-gray-900">{team.teamName}</div>
                                <div className="text-sm text-gray-600">
                                    {team.league?.leagueName || 'No league'} - {team.points} pts
                                </div>
                            </button>
                        ))}
                    </div>
                </div>
            ) : (
                <div>
                    <button
                        onClick={() => setSelectedTeam(null)}
                        className="mb-4 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300 transition-all duration-200"
                    >
                        ← Back to team selection
                    </button>
                    <div className="mb-4 p-4 bg-blue-50 rounded-lg">
                        <div className="font-medium text-gray-900">{selectedTeam.teamName}</div>
                        <div className="text-sm text-gray-600">{selectedTeam.league?.leagueName || 'No league'}</div>
                    </div>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Points</label>
                                <input
                                    type="number"
                                    value={formData.points}
                                    onChange={(e) => setFormData({...formData, points: e.target.value})}
                                    min="0"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Games Played</label>
                                <input
                                    type="number"
                                    value={formData.gamesPlayed}
                                    onChange={(e) => setFormData({...formData, gamesPlayed: e.target.value})}
                                    min="0"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Wins</label>
                                <input
                                    type="number"
                                    value={formData.wins}
                                    onChange={(e) => setFormData({...formData, wins: e.target.value})}
                                    min="0"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Losses</label>
                                <input
                                    type="number"
                                    value={formData.losses}
                                    onChange={(e) => setFormData({...formData, losses: e.target.value})}
                                    min="0"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Draws</label>
                                <input
                                    type="number"
                                    value={formData.draws}
                                    onChange={(e) => setFormData({...formData, draws: e.target.value})}
                                    min="0"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                />
                            </div>
                        </div>
                        <button
                            type="submit"
                            className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-all duration-200"
                        >
                            Update Team
                        </button>
                    </form>
                </div>
            )}
        </div>
    );
}

// Fixtures management component
function FixturesManagement({ refreshKey, onFixtureUpdated }) {
    const [leagues, setLeagues] = useState([]);
    const [selectedLeague, setSelectedLeague] = useState('');
    const [fixtures, setFixtures] = useState([]);
    const [showCreateForm, setShowCreateForm] = useState(false);
    const [formData, setFormData] = useState({
        homeTeam: '',
        awayTeam: ''
    });
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        fetch(`${API_BASE}/admin/leagues`)
            .then(res => res.json())
            .then(data => setLeagues(data))
            .catch(err => console.error('Error fetching leagues:', err));
    }, [refreshKey]);

    useEffect(() => {
        if (selectedLeague) {
            fetch(`${API_BASE}/fixtures/league/${selectedLeague}`)
                .then(res => res.json())
                .then(data => setFixtures(data))
                .catch(err => console.error('Error fetching fixtures:', err));
        }
    }, [selectedLeague, refreshKey]);

    const handleCreateFixture = async (e) => {
        e.preventDefault();
        setMessage('');
        setError('');

        try {
            const response = await fetch(`${API_BASE}/fixtures/create`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    leagueName: selectedLeague,
                    homeTeam: formData.homeTeam,
                    awayTeam: formData.awayTeam
                })
            });

            if (response.ok) {
                setMessage('Fixture created successfully!');
                setFormData({ homeTeam: '', awayTeam: '' });
                setShowCreateForm(false);
                // Refresh fixtures
                fetch(`${API_BASE}/fixtures/league/${selectedLeague}`)
                    .then(res => res.json())
                    .then(data => setFixtures(data));
                if (onFixtureUpdated) {
                    onFixtureUpdated();
                }
            } else {
                const data = await response.text();
                setError(data || 'Failed to create fixture');
            }
        } catch (err) {
            setError('Error creating fixture: ' + err.message);
        }
    };

    const handleGenerateFixtures = async () => {
        try {
            const response = await fetch(`${API_BASE}/fixtures/generate/${selectedLeague}`, {
                method: 'POST'
            });

            if (response.ok) {
                setMessage('Fixtures generated successfully!');
                // Refresh fixtures
                fetch(`${API_BASE}/fixtures/league/${selectedLeague}`)
                    .then(res => res.json())
                    .then(data => setFixtures(data));
                if (onFixtureUpdated) {
                    onFixtureUpdated();
                }
            } else {
                const data = await response.text();
                setError(data || 'Failed to generate fixtures');
            }
        } catch (err) {
            setError('Error generating fixtures: ' + err.message);
        }
    };

    const handleUpdateScore = async (fixtureId, homeScore, awayScore) => {
        try {
            const response = await fetch(`${API_BASE}/fixtures/update/${fixtureId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ homeScore, awayScore })
            });

            if (response.ok) {
                setMessage('Score updated successfully! Points recalculated.');
                // Refresh fixtures and standings
                fetch(`${API_BASE}/fixtures/league/${selectedLeague}`)
                    .then(res => res.json())
                    .then(data => setFixtures(data));
                if (onFixtureUpdated) {
                    onFixtureUpdated();
                }
            } else {
                const data = await response.text();
                setError(data || 'Failed to update score');
            }
        } catch (err) {
            setError('Error updating score: ' + err.message);
        }
    };

    const handleDeleteFixture = async (fixtureId) => {
        try {
            const response = await fetch(`${API_BASE}/fixtures/${fixtureId}`, {
                method: 'DELETE'
            });

            if (response.ok) {
                setMessage('Fixture deleted successfully!');
                // Refresh fixtures
                fetch(`${API_BASE}/fixtures/league/${selectedLeague}`)
                    .then(res => res.json())
                    .then(data => setFixtures(data));
                if (onFixtureUpdated) {
                    onFixtureUpdated();
                }
            } else {
                const data = await response.text();
                setError(data || 'Failed to delete fixture');
            }
        } catch (err) {
            setError('Error deleting fixture: ' + err.message);
        }
    };

    return (
        <div className="max-w-4xl">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Fixtures Management</h3>
            {message && (
                <div className="mb-4 p-4 bg-green-100 text-green-700 rounded-lg">
                    {message}
                </div>
            )}
            {error && (
                <div className="mb-4 p-4 bg-red-100 text-red-700 rounded-lg">
                    {error}
                </div>
            )}

            <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Select League</label>
                <select
                    value={selectedLeague}
                    onChange={(e) => setSelectedLeague(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                >
                    <option value="">Choose a league</option>
                    {leagues.map(league => (
                        <option key={league.leagueName} value={league.leagueName}>
                            {league.leagueName}
                        </option>
                    ))}
                </select>
            </div>

            {selectedLeague && (
                <div className="space-y-4">
                    <div className="flex space-x-4">
                        <button
                            onClick={() => setShowCreateForm(!showCreateForm)}
                            className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-all duration-200"
                        >
                            {showCreateForm ? 'Cancel' : 'Create Fixture'}
                        </button>
                        <button
                            onClick={handleGenerateFixtures}
                            className="px-6 py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-all duration-200"
                        >
                            Generate All Fixtures
                        </button>
                    </div>

                    {showCreateForm && (
                        <div className="bg-gray-50 rounded-lg p-6">
                            <h4 className="text-lg font-medium text-gray-900 mb-4">Create New Fixture</h4>
                            <form onSubmit={handleCreateFixture} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Home Team</label>
                                    <input
                                        type="text"
                                        value={formData.homeTeam}
                                        onChange={(e) => setFormData({...formData, homeTeam: e.target.value})}
                                        required
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                        placeholder="Enter home team name"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Away Team</label>
                                    <input
                                        type="text"
                                        value={formData.awayTeam}
                                        onChange={(e) => setFormData({...formData, awayTeam: e.target.value})}
                                        required
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                        placeholder="Enter away team name"
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-all duration-200"
                                >
                                    Create Fixture
                                </button>
                            </form>
                        </div>
                    )}

                    <div className="bg-white rounded-lg shadow overflow-hidden">
                        <table className="w-full">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Home Team</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Away Team</th>
                                    <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Score</th>
                                    <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {fixtures.map(fixture => (
                                    <tr key={fixture.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{fixture.homeTeam}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{fixture.awayTeam}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                            {fixture.played ? (
                                                <span className="font-medium">{fixture.homeScore} - {fixture.awayScore}</span>
                                            ) : (
                                                <div className="flex items-center justify-center space-x-2">
                                                    <input
                                                        type="number"
                                                        min="0"
                                                        className="w-16 px-2 py-1 border border-gray-300 rounded text-center"
                                                        placeholder="Home"
                                                        onChange={(e) => {
                                                            const input = e.target;
                                                            const awayInput = input.nextElementSibling;
                                                            if (awayInput.value) {
                                                                handleUpdateScore(fixture.id, parseInt(input.value), parseInt(awayInput.value));
                                                            }
                                                        }}
                                                    />
                                                    <span>-</span>
                                                    <input
                                                        type="number"
                                                        min="0"
                                                        className="w-16 px-2 py-1 border border-gray-300 rounded text-center"
                                                        placeholder="Away"
                                                        onChange={(e) => {
                                                            const input = e.target;
                                                            const homeInput = input.previousElementSibling;
                                                            if (homeInput.value) {
                                                                handleUpdateScore(fixture.id, parseInt(homeInput.value), parseInt(input.value));
                                                            }
                                                        }}
                                                    />
                                                </div>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-center">
                                            {fixture.played ? (
                                                <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">Played</span>
                                            ) : (
                                                <span className="px-2 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-800">Pending</span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-center text-sm">
                                            <button
                                                onClick={() => handleDeleteFixture(fixture.id)}
                                                className="text-red-600 hover:text-red-900 font-medium"
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        {fixtures.length === 0 && (
                            <div className="text-center py-8 text-gray-500">
                                No fixtures yet. Create one or generate all fixtures.
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}

// Main App component
function App() {
    const [currentPage, setCurrentPage] = useState('home');
    const [selectedLeague, setSelectedLeague] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    const handleSignIn = () => {
        setIsAuthenticated(true);
    };

    const handleSignOut = () => {
        setIsAuthenticated(false);
        setCurrentPage('home');
    };

    const renderPage = () => {
        switch (currentPage) {
            case 'home':
                return <Homepage setCurrentPage={setCurrentPage} />;
            case 'leagues':
                return <LeaguesList setCurrentPage={setCurrentPage} setSelectedLeague={setSelectedLeague} isAuthenticated={isAuthenticated} onSignOut={handleSignOut} />;
            case 'standings':
                return <StandingsTable leagueName={selectedLeague} setCurrentPage={setCurrentPage} isAuthenticated={isAuthenticated} onSignOut={handleSignOut} />;
            case 'signin':
                return <SignIn setCurrentPage={setCurrentPage} onSignIn={handleSignIn} />;
            case 'admin':
                if (!isAuthenticated) {
                    setCurrentPage('signin');
                    return <SignIn setCurrentPage={setCurrentPage} onSignIn={handleSignIn} />;
                }
                return <AdminDashboard setCurrentPage={setCurrentPage} onSignOut={handleSignOut} />;
            default:
                return <Homepage setCurrentPage={setCurrentPage} />;
        }
    };

    return renderPage();
}

// Render the app
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
