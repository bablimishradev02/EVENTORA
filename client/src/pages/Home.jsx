
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import api from '../utils/axios';

import {
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaSearch,
  FaMoon,
  FaSun,
  FaTicketAlt,
  FaArrowRight,
  FaRegClock,
  FaShieldAlt,
  FaStar
} from 'react-icons/fa';

const Home = () => {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem('eventora-theme') === 'dark'
  );
  const location = useLocation();

useEffect(() => {
  if (location.hash === '#explore') {
    const timer = setTimeout(() => {
      document.getElementById('explore')?.scrollIntoView({
        behavior: 'smooth'
      });
    }, 300);

    return () => clearTimeout(timer);
  }
}, [location.hash]);

  const toggleTheme = () => {
    setDarkMode(prev => {
      const next = !prev;
      localStorage.setItem('eventora-theme', next ? 'dark' : 'light');
      return next;
    });
  };

  useEffect(() => {
    const timeoutId = setTimeout(fetchEvents, 400);
    return () => clearTimeout(timeoutId);
  }, [search]);

  const fetchEvents = async () => {
    setLoading(true);

    try {
      const { data } = await api.get(
        `/events?search=${encodeURIComponent(search)}`
      );
      setEvents(data);
    } catch (error) {
      console.error('Error fetching events:', error);
    } finally {
      setLoading(false);
    }
  };

  const featuredEvent = events[0];

  const bg = darkMode
    ? 'bg-[#171820] text-white'
    : 'bg-[#F5F6F0] text-[#30352E]';

  const surface = darkMode
    ? 'bg-[#22242D] border-white/10'
    : 'bg-white border-[#E9E9DF]';

  const muted = darkMode ? 'text-gray-400' : 'text-[#85877E]';

  const heading = darkMode ? 'text-white' : 'text-[#30352E]';

  const formatDate = (date) => {
    if (!date) return 'Date TBA';

    return new Date(date).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  const benefits = [
    {
      icon: <FaRegClock />,
      title: 'Quick & Easy',
      desc: 'Find and book your favourite events effortlessly.',
      color: 'bg-[#DDE6CE] text-[#59694D]'
    },
    {
      icon: <FaTicketAlt />,
      title: 'Instant Tickets',
      desc: 'Access your event tickets whenever you need them.',
      color: 'bg-[#F3DDBD] text-[#967348]'
    },
    {
      icon: <FaShieldAlt />,
      title: 'Safe & Secure',
      desc: 'Enjoy a reliable and secure booking experience.',
      color: 'bg-[#DCD7EB] text-[#71658F]'
    }
  ];

  const pastelCards = [
    'bg-[#DDE6CE]',
    'bg-[#F3DDBD]',
    'bg-[#EBCFD7]',
    'bg-[#DCD7EB]'
  ];

  return (
    <div className={`${bg} min-h-screen transition-colors duration-300`}>

      <main className="max-w-7xl mx-auto px-5 md:px-8">

        {/* THEME CONTROL */}
        <div className="flex justify-end pt-5">
          <button
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className={`w-11 h-11 rounded-full border flex items-center justify-center transition ${
              darkMode
                ? 'bg-[#292B35] border-white/10 text-yellow-300'
                : 'bg-white border-[#E8E8DE] text-[#777D6B]'
            }`}
          >
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>
        </div>

        {/* HERO */}
        <section id="home" className="pt-8 md:pt-14 pb-20">

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

            <div>
              <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold mb-7 ${
                darkMode
                  ? 'bg-[#343447] text-[#DCD7EB]'
                  : 'bg-[#DCD7EB] text-[#71658F]'
              }`}>
                <FaStar />
                DISCOVER. EXPERIENCE. REPEAT.
              </div>

              <h1 className={`text-5xl md:text-6xl lg:text-[68px] font-black leading-[1.08] tracking-tight ${heading}`}>
                Make your
                <br />
                moments
                <br />
                <span className="text-[#9B8BB9]">
                  unforgettable.
                </span>
              </h1>

              <p className={`mt-7 text-base md:text-lg leading-8 max-w-lg ${muted}`}>
                From live music to inspiring conferences, find the
                experiences that bring people together.
              </p>

              {/* SEARCH */}
              <div className={`mt-9 flex items-center gap-3 p-2 rounded-2xl border shadow-sm ${
                darkMode
                  ? 'bg-[#22242D] border-white/10'
                  : 'bg-white border-[#E9E9DF]'
              }`}>
                <FaSearch className="ml-4 text-[#9B8BB9]" />

                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search events..."
                  className={`flex-1 min-w-0 py-3 bg-transparent outline-none text-sm ${
                    darkMode
                      ? 'text-white placeholder:text-gray-500'
                      : 'text-[#30352E] placeholder:text-gray-400'
                  }`}
                />

                <a
                  href="#explore"
                  className="bg-[#A99BC5] hover:bg-[#9384B1] text-white px-5 md:px-7 py-3 rounded-xl text-sm font-bold transition"
                >
                  Explore
                </a>
              </div>

              <div className={`flex flex-wrap gap-6 mt-8 text-sm ${muted}`}>
                <span className="flex items-center gap-2">
                  <FaShieldAlt className="text-[#A99BC5]" />
                  Secure booking
                </span>
                <span className="flex items-center gap-2">
                  <FaTicketAlt className="text-[#A99BC5]" />
                  Easy tickets
                </span>
              </div>
            </div>

            {/* HERO IMAGE */}
            <div className="relative">

              <div className="rounded-[32px] overflow-hidden h-[360px] md:h-[490px] shadow-xl">
                <img
                  src={
                    featuredEvent?.image ||
                    'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?q=85&w=1200&auto=format&fit=crop'
                  }
                  alt="Live event experience"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="absolute inset-0 rounded-[32px] bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />

              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-white">
                <div>
                  <p className="text-xs uppercase tracking-widest font-bold text-white/80">
                    Your next experience
                  </p>
                  <h3 className="text-2xl font-bold mt-2">
                    Find something amazing.
                  </h3>
                </div>

                <div className="w-12 h-12 rounded-full bg-[#DCD7EB] text-[#71658F] flex items-center justify-center shadow-lg">
                  <FaArrowRight />
                </div>
              </div>

              <div className={`absolute -left-5 top-10 p-4 rounded-2xl shadow-lg border hidden md:block ${surface}`}>
                <FaCalendarAlt className="text-[#849875] text-2xl mb-2" />
                <p className={`font-bold text-sm ${heading}`}>Great events</p>
                <p className={`text-xs ${muted}`}>One place to discover</p>
              </div>

            </div>

          </div>
        </section>

        {/* BENEFITS */}
        <section id="why-eventora" className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-24">

          {benefits.map((item, index) => (
            <div
              key={index}
              className={`p-6 rounded-3xl border flex gap-4 items-start transition hover:-translate-y-1 ${surface}`}
            >
              <div className={`w-12 h-12 shrink-0 rounded-2xl flex items-center justify-center text-xl ${item.color}`}>
                {item.icon}
              </div>

              <div>
                <h3 className={`font-bold text-base ${heading}`}>
                  {item.title}
                </h3>
                <p className={`text-sm mt-2 leading-6 ${muted}`}>
                  {item.desc}
                </p>
              </div>
            </div>
          ))}

        </section>

        {/* EVENTS */}
        <section id="explore" className="pb-24">

          <div className="flex flex-wrap justify-between items-end gap-4 mb-9">
            <div>
              <p className="text-[#9B8BB9] font-bold text-sm mb-2 uppercase tracking-wider">
                Find your next experience
              </p>

              <h2 className={`text-3xl md:text-4xl font-black ${heading}`}>
                Explore Events
              </h2>

              <p className={`mt-3 ${muted}`}>
                Experiences worth remembering, all in one place.
              </p>
            </div>

            <span className={`px-4 py-2 rounded-full text-sm font-bold ${
              darkMode
                ? 'bg-[#343447] text-[#DCD7EB]'
                : 'bg-[#DCD7EB] text-[#71658F]'
            }`}>
              {events.length} Events
            </span>
          </div>

          {loading ? (
            <div className={`text-center py-20 ${muted}`}>
              Loading amazing events...
            </div>
          ) : events.length === 0 ? (
            <div className={`text-center py-20 rounded-3xl border ${surface}`}>
              <FaTicketAlt className="text-5xl text-[#A99BC5] mx-auto mb-5" />

              <h3 className={`text-xl font-bold ${heading}`}>
                No events found
              </h3>

              <p className={`mt-2 ${muted}`}>
                Try searching with another event name.
              </p>
            </div>
          ) : (

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">

              {events.map((event, index) => (

                <article
                  key={event._id}
                  className={`group rounded-3xl overflow-hidden border hover:-translate-y-2 hover:shadow-xl transition-all duration-300 ${surface}`}
                >

                  <div className="relative h-56 overflow-hidden bg-[#DCD7EB]">

                    <img
                      src={
                        event.image ||
                        'https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=900&auto=format&fit=crop'
                      }
                      alt={event.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                    <span className={`absolute top-4 left-4 px-4 py-2 rounded-full text-xs font-bold shadow-sm ${pastelCards[index % pastelCards.length]} text-[#4F5549]`}>
                      {event.category || 'Event'}
                    </span>

                    <span className="absolute top-4 right-4 bg-white text-[#44483F] px-4 py-2 rounded-full text-sm font-bold shadow-sm">
                      {event.ticketPrice === 0
                        ? 'FREE'
                        : `₹${event.ticketPrice}`}
                    </span>

                  </div>

                  <div className="p-6">

                    <h3 className={`text-xl font-bold mb-5 ${heading}`}>
                      {event.title}
                    </h3>

                    <div className={`space-y-3 text-sm ${muted}`}>
                      <div className="flex items-center gap-3">
                        <FaCalendarAlt className="text-[#A99BC5]" />
                        {formatDate(event.date)}
                      </div>

                      <div className="flex items-center gap-3">
                        <FaMapMarkerAlt className="text-[#C69D85]" />
                        <span className="truncate">{event.location}</span>
                      </div>
                    </div>

                    <div className={`mt-6 pt-5 border-t ${
                      darkMode ? 'border-white/10' : 'border-[#E9E9DF]'
                    }`}>

                      <div className="flex justify-between text-xs mb-3">
                        <span className={muted}>Available seats</span>

                        <span className="font-bold text-[#849875]">
                          {event.availableSeats} / {event.totalSeats}
                        </span>
                      </div>

                      <div className={`h-2 rounded-full overflow-hidden ${
                        darkMode ? 'bg-white/10' : 'bg-[#E9EDE3]'
                      }`}>
                        <div
                          className="h-full bg-[#A4B494] rounded-full"
                          style={{
                            width: `${
                              event.totalSeats > 0
                                ? Math.min(100, Math.max(0, (event.availableSeats / event.totalSeats) * 100))
                                : 0
                            }%`
                          }}
                        />
                      </div>

                      <Link
                        to={`/events/${event._id}`}
                        className="mt-5 flex justify-center items-center gap-2 w-full py-3.5 rounded-xl bg-[#A99BC5] hover:bg-[#9384B1] text-white font-bold text-sm transition"
                      >
                        View Details <FaArrowRight />
                      </Link>

                    </div>
                  </div>
                </article>

              ))}

            </div>
          )}

        </section>

        {/* CTA */}
        <section className={`mb-20 rounded-[32px] p-9 md:p-14 text-center ${
          darkMode ? 'bg-[#343447]' : 'bg-[#DDE6CE]'
        }`}>
          <h2 className={`text-3xl md:text-4xl font-black ${
            darkMode ? 'text-white' : 'text-[#46523E]'
          }`}>
            Your next great memory starts here.
          </h2>

          <p className={`mt-4 ${
            darkMode ? 'text-gray-300' : 'text-[#68745E]'
          }`}>
            Discover experiences. Meet people. Make memories.
          </p>

          <a
            href="#explore"
            className="inline-flex items-center gap-3 mt-8 bg-white text-[#69775D] px-8 py-4 rounded-xl font-bold hover:bg-[#F5F6F0] transition"
          >
            Discover Events <FaArrowRight />
          </a>
        </section>

      </main>

      {/* FOOTER */}
      <footer className={`border-t py-10 ${
        darkMode ? 'border-white/10' : 'border-[#E5E6DC]'
      }`}>
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col md:flex-row justify-between items-center gap-5">

          <Link to="/" className={`text-2xl font-black ${heading}`}>
            eventora<span className="text-[#A99BC5]">.</span>
          </Link>

          <p className={`text-sm ${muted}`}>
            Discover, book and experience amazing events.
          </p>

          <p className={`text-xs ${muted}`}>
            © {new Date().getFullYear()} Eventora. All rights reserved.
          </p>

        </div>
      </footer>

    </div>
  );
};

export default Home;
