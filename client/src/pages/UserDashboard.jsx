
import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/axios';
import { Link, useNavigate } from 'react-router-dom';

import {
  FaTicketAlt,
  FaCompass,
  FaCalendarAlt,
  FaUserCircle,
  FaSignOutAlt,
  FaMoon,
  FaSun,
  FaMapMarkerAlt,
  FaArrowRight,
  FaTimesCircle,
  FaSearch,
  FaChartLine,
  FaBars,
  FaTimes
} from 'react-icons/fa';

const categoryColors = [
  'bg-[#F5D9B5]',
  'bg-[#DDE6CE]',
  'bg-[#EBCFD5]',
  'bg-[#DCD7EB]',
  'bg-[#D4E5E9]'
];

const UserDashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem('eventora-theme') === 'dark'
  );
  const [search, setSearch] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    fetchDashboardData();
  }, [user, navigate]);

  const fetchDashboardData = async () => {
    setLoading(true);

    try {
      const [bookingResponse, eventResponse] = await Promise.all([
        api.get('/bookings/my'),
        api.get('/events')
      ]);

      setBookings(bookingResponse.data);
      setEvents(eventResponse.data);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const cancelBooking = async (id) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      try {
        await api.delete(`/bookings/${id}`);
        await fetchDashboardData();
      } catch (error) {
        alert(error.response?.data?.message || 'Error cancelling booking');
      }
    }
  };

  const toggleTheme = () => {
    setDarkMode(prev => {
      const next = !prev;
      localStorage.setItem('eventora-theme', next ? 'dark' : 'light');
      return next;
    });
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const categories = [...new Set(
    events.map(event => event.category).filter(Boolean)
  )];

  const filteredEvents = events.filter(event =>
    event.title?.toLowerCase().includes(search.toLowerCase())
  );

  const confirmedBookings = bookings.filter(
    booking => booking.status === 'confirmed'
  ).length;

  const upcomingBookings = bookings.filter(
    booking =>
      booking.eventId &&
      new Date(booking.eventId.date) >= new Date() &&
      booking.status !== 'cancelled'
  );

  const bg = darkMode ? 'bg-[#171916] text-white' : 'bg-[#F5F6F0] text-[#292C29]';
  const surface = darkMode ? 'bg-[#232720] border-white/10' : 'bg-white border-[#E8E9E2]';
  const muted = darkMode ? 'text-gray-400' : 'text-[#858980]';
  const heading = darkMode ? 'text-white' : 'text-[#292C29]';

  if (loading) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${bg}`}>
        <div className="text-center">
          <FaTicketAlt className="text-4xl text-[#A0AC82] mx-auto mb-4" />
          <p className="font-semibold">Preparing your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${bg} transition-colors duration-300`}>

      <div className="flex min-h-screen">

        {/* SIDEBAR */}
        <aside className={`w-64 shrink-0 border-r min-h-screen hidden lg:flex flex-col p-6 ${
          darkMode ? 'bg-[#20231E] border-white/10' : 'bg-[#FBFCF8] border-[#E8E9E2]'
        }`}>

          <Link to="/" className="flex items-center gap-3 mb-12">
            <div className="w-10 h-10 rounded-xl bg-[#DCE6CC] text-[#49583B] flex items-center justify-center">
              <FaTicketAlt size={19} />
            </div>
            <span className={`text-2xl font-black ${heading}`}>
              eventora<span className="text-[#A1AD83]">.</span>
            </span>
          </Link>

          <p className={`text-[10px] tracking-[2px] font-bold mb-4 ${muted}`}>
            DISCOVER
          </p>

          <nav className="space-y-2">
            <Link
  to="/"
  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold ${
    muted
  } hover:bg-[#E5EBD9] hover:text-[#4C5B3F] transition`}
>
  <FaCompass /> Home
</Link>
            <Link
  to="/#explore"
  className="text-gray-200 hover:text-white transition"
>
  Events
</Link>

            <a href="#bookings" className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium hover:bg-[#E5EBD9] hover:text-[#4C5B3F] ${muted}`}>
              <FaTicketAlt /> My Tickets
            </a>
          </nav>

          <div className="mt-10">
            <p className={`text-[10px] tracking-[2px] font-bold mb-4 ${muted}`}>
              ACCOUNT
            </p>

            <div className={`flex items-center gap-3 px-3 py-3 rounded-xl ${darkMode ? 'bg-white/5' : 'bg-[#F0F2EB]'}`}>
              <div className="w-10 h-10 rounded-full bg-[#DCE6CC] text-[#49583B] flex items-center justify-center font-bold uppercase">
                {user?.name?.charAt(0)}
              </div>
              <div className="min-w-0">
                <p className={`font-bold text-sm truncate ${heading}`}>
                  {user?.name}
                </p>
                <p className={`text-xs ${muted}`}>Member</p>
              </div>
            </div>
          </div>

          <div className="mt-auto space-y-3">
            <button
              onClick={toggleTheme}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium ${muted} hover:bg-[#E5EBD9] hover:text-[#4C5B3F]`}
            >
              {darkMode ? <FaSun /> : <FaMoon />}
              {darkMode ? 'Light Mode' : 'Dark Mode'}
            </button>

            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-[#BC6868] hover:bg-red-50"
            >
              <FaSignOutAlt /> Logout
            </button>

            <p className={`text-[10px] px-4 pt-4 ${muted}`}>
              © {new Date().getFullYear()} Eventora
            </p>
          </div>

        </aside>

        {/* MAIN CONTENT */}
        <main id="top" className="flex-1 min-w-0 px-5 md:px-8 lg:px-10 py-7">

          {/* TOP HEADER */}
          <header className="flex items-center justify-between gap-4 mb-10">

            <div className="lg:hidden">
              <Link to="/" className={`text-xl font-black ${heading}`}>
                eventora<span className="text-[#A1AD83]">.</span>
              </Link>
            </div>

            <div className="hidden lg:block">
              <p className={`text-sm ${muted}`}>
                Welcome back,
              </p>
              <h1 className={`text-2xl font-bold ${heading}`}>
                Hello, {user?.name?.split(' ')[0]}!
              </h1>
            </div>

            <div className="flex items-center gap-3 ml-auto">

              <button
                onClick={toggleTheme}
                className={`w-10 h-10 rounded-full border flex items-center justify-center ${surface}`}
              >
                {darkMode ? <FaSun className="text-yellow-400" /> : <FaMoon />}
              </button>

              <div className="w-10 h-10 rounded-full bg-[#DCE6CC] text-[#49583B] flex items-center justify-center font-bold uppercase">
                {user?.name?.charAt(0)}
              </div>

              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="lg:hidden w-10 h-10 rounded-xl border flex items-center justify-center"
              >
                {menuOpen ? <FaTimes /> : <FaBars />}
              </button>
            </div>
          </header>

          {menuOpen && (
            <div className={`lg:hidden p-4 rounded-2xl border mb-6 ${surface}`}>
              <div className="flex flex-col gap-4 text-sm font-semibold">
                <a href="#top" onClick={() => setMenuOpen(false)}>Home</a>
                <a href="#discover" onClick={() => setMenuOpen(false)}>Explore Events</a>
                <a href="#bookings" onClick={() => setMenuOpen(false)}>My Tickets</a>
                <button onClick={handleLogout} className="text-left text-red-500">Logout</button>
              </div>
            </div>
          )}

          {/* WELCOME */}
          <section className="mb-9">
            <p className="text-xs tracking-[2px] font-bold text-[#99A77A] mb-2">
              YOUR EVENT SPACE
            </p>
            <h2 className={`text-3xl md:text-4xl font-black ${heading}`}>
              Discover something wonderful.
            </h2>
            <p className={`mt-2 text-sm ${muted}`}>
              Find experiences, collect memories and enjoy your next event.
            </p>
          </section>

          {/* STATS */}
          <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">

            <div className="rounded-2xl p-5 bg-[#F3DDBD] text-[#51432F]">
              <FaTicketAlt className="text-xl mb-4" />
              <p className="text-3xl font-black">{bookings.length}</p>
              <p className="text-sm font-medium mt-1">Total Bookings</p>
            </div>

            <div className="rounded-2xl p-5 bg-[#DDE7CF] text-[#46553B]">
              <FaCalendarAlt className="text-xl mb-4" />
              <p className="text-3xl font-black">{upcomingBookings.length}</p>
              <p className="text-sm font-medium mt-1">Upcoming Events</p>
            </div>

            <div className="rounded-2xl p-5 bg-[#EBCFD7] text-[#69434F]">
              <FaChartLine className="text-xl mb-4" />
              <p className="text-3xl font-black">{confirmedBookings}</p>
              <p className="text-sm font-medium mt-1">Confirmed Bookings</p>
            </div>

          </section>

          {/* CATEGORIES */}
          <section className="mb-12">

            <div className="flex justify-between items-center mb-5">
              <div>
                <h2 className={`text-xl font-bold ${heading}`}>Explore Categories</h2>
                <p className={`text-sm mt-1 ${muted}`}>Find events that match your interests.</p>
              </div>
            </div>

            {categories.length === 0 ? (
              <p className={`text-sm ${muted}`}>Categories will appear when events are available.</p>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                {categories.map((category, index) => {
                  const count = events.filter(
                    event => event.category === category
                  ).length;

                  return (
                    <a
                      key={category}
                      href="#discover"
                      className={`${categoryColors[index % categoryColors.length]} text-[#3F443B] rounded-2xl p-5 hover:-translate-y-1 transition duration-300`}
                    >
                      <div className="flex justify-between items-start">
                        <FaTicketAlt className="text-xl" />
                        <FaArrowRight className="text-sm" />
                      </div>
                      <h3 className="font-bold mt-7">{category}</h3>
                      <p className="text-xs mt-1 opacity-70">
                        {count} {count === 1 ? 'event' : 'events'}
                      </p>
                    </a>
                  );
                })}
              </div>
            )}

          </section>

          {/* DISCOVER EVENTS */}
          <section id="discover" className="mb-12">

            <div className="flex flex-wrap justify-between items-end gap-4 mb-6">
              <div>
                <h2 className={`text-2xl font-bold ${heading}`}>Discover Events</h2>
                <p className={`text-sm mt-1 ${muted}`}>
                  Handpicked experiences waiting for you.
                </p>
              </div>

              <div className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border ${surface}`}>
                <FaSearch className={muted} />
                <input
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Search events..."
                  className={`bg-transparent outline-none text-sm w-36 ${heading}`}
                />
              </div>
            </div>

            {filteredEvents.length === 0 ? (
              <div className={`p-10 text-center rounded-2xl border ${surface}`}>
                <FaTicketAlt className="text-3xl text-[#A0AC82] mx-auto mb-3" />
                <p className={`font-semibold ${heading}`}>No events found</p>
                <p className={`text-sm mt-1 ${muted}`}>Try another search.</p>
              </div>
            ) : (

              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">

                {filteredEvents.map((event, index) => (
                  <article
                    key={event._id}
                    className={`rounded-2xl overflow-hidden border group hover:-translate-y-1 hover:shadow-lg transition-all ${surface}`}
                  >

                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={event.image || 'https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=900&auto=format&fit=crop'}
                        alt={event.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      />

                      <span className={`absolute top-3 left-3 px-3 py-1.5 rounded-full text-xs font-bold text-[#3F443B] ${categoryColors[index % categoryColors.length]}`}>
                        {event.category || 'Event'}
                      </span>
                    </div>

                    <div className="p-5">
                      <div className="flex justify-between items-start gap-3">
                        <h3 className={`font-bold text-lg ${heading}`}>
                          {event.title}
                        </h3>
                        <span className="text-sm font-bold text-[#87966D] shrink-0">
                          {event.ticketPrice === 0 ? 'FREE' : `₹${event.ticketPrice}`}
                        </span>
                      </div>

                      <div className={`mt-4 space-y-2 text-xs ${muted}`}>
                        <p className="flex items-center gap-2">
                          <FaCalendarAlt className="text-[#A0AC82]" />
                          {event.date ? new Date(event.date).toLocaleDateString() : 'Date TBA'}
                        </p>
                        <p className="flex items-center gap-2">
                          <FaMapMarkerAlt className="text-[#A0AC82]" />
                          {event.location}
                        </p>
                      </div>

                      <Link
                        to={`/events/${event._id}`}
                        className="mt-5 flex justify-between items-center bg-[#E5EBD9] text-[#4B5A3E] px-4 py-3 rounded-xl font-bold text-sm hover:bg-[#D9E3C9] transition"
                      >
                        View Event <FaArrowRight />
                      </Link>
                    </div>

                  </article>
                ))}

              </div>
            )}

          </section>

          {/* BOOKINGS */}
          <section id="bookings" className="mb-10">

            <div className="mb-6">
              <h2 className={`text-2xl font-bold ${heading}`}>Your Upcoming Bookings</h2>
              <p className={`text-sm mt-1 ${muted}`}>
                Keep track of your event reservations.
              </p>
            </div>

            {bookings.length === 0 ? (
              <div className={`rounded-2xl border p-9 text-center ${surface}`}>
                <FaTicketAlt className="text-3xl text-[#A0AC82] mx-auto mb-3" />
                <h3 className={`font-bold ${heading}`}>No bookings yet</h3>
                <p className={`text-sm mt-2 ${muted}`}>
                  Your booked events will appear here.
                </p>
                <a href="#discover" className="inline-block mt-5 bg-[#DDE7CF] text-[#46553B] px-6 py-3 rounded-xl text-sm font-bold">
                  Explore Events
                </a>
              </div>
            ) : (
              <div className="space-y-3">

                {bookings.slice(0, 5).map(booking => (
                  <div
                    key={booking._id}
                    className={`p-5 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${surface}`}
                  >
                    <div>
                      <h3 className={`font-bold ${heading}`}>
                        {booking.eventId?.title || 'Event unavailable'}
                      </h3>
                      <p className={`text-xs mt-2 ${muted}`}>
                        {booking.eventId?.date
                          ? new Date(booking.eventId.date).toLocaleDateString()
                          : 'Date unavailable'}
                        {' · '}
                        {booking.amount === 0 ? 'Free' : `₹${booking.amount}`}
                      </p>
                      <div className="flex gap-2 mt-3 flex-wrap">
                        <span className={`text-[10px] font-bold uppercase px-3 py-1 rounded-full ${
                          booking.status === 'confirmed'
                            ? 'bg-green-100 text-green-700'
                            : booking.status === 'cancelled'
                            ? 'bg-red-100 text-red-700'
                            : 'bg-yellow-100 text-yellow-700'
                        }`}>
                          {booking.status}
                        </span>
                        {booking.status !== 'cancelled' && (
                          <span className="text-[10px] font-bold uppercase px-3 py-1 rounded-full bg-blue-100 text-blue-700">
                            {booking.paymentStatus?.replace('_', ' ')}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      {booking.eventId && (
                        <Link
                          to={`/events/${booking.eventId._id}`}
                          className="text-sm font-bold text-[#82936A] hover:underline"
                        >
                          View Event
                        </Link>
                      )}

                      {booking.status !== 'cancelled' && booking.eventId && (
                        <button
                          onClick={() => cancelBooking(booking._id)}
                          className="text-sm font-semibold text-red-500 flex items-center gap-1"
                        >
                          <FaTimesCircle /> Cancel
                        </button>
                      )}
                    </div>
                  </div>
                ))}

              </div>
            )}

          </section>

        </main>
      </div>
    </div>
  );
};

export default UserDashboard;
