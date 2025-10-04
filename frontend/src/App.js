import React, { useState, useEffect } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Navigation Component
const Navigation = ({ siteConfig }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md shadow-lg border-b-4 animate-slide-in-left" 
         style={{ 
           borderImage: `linear-gradient(90deg, ${siteConfig?.primary_color || '#3B82F6'}, ${siteConfig?.secondary_color || '#FCD34D'}, ${siteConfig?.primary_color || '#3B82F6'}) 1`
         }}>
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3 animate-bounce-in">
            <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold animate-float hover-glow"
                 style={{ backgroundColor: siteConfig?.primary_color || '#3B82F6' }}>
              FC
            </div>
            <div>
              <h1 className="text-xl font-bold hover-wiggle" style={{ color: siteConfig?.primary_color || '#3B82F6' }}>
                {siteConfig?.site_title || 'Ferraris Closer'}
              </h1>
              <p className="text-xs text-gray-600 hidden sm:block animate-fade-in-up animation-delay-300">
                {siteConfig?.site_subtitle || 'La nostra lista per il futuro'}
              </p>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#home" className="nav-link hover:scale-105 transition-transform animate-fade-in-up animation-delay-100 hover-shake">Home</a>
            <a href="#candidati" className="nav-link hover:scale-105 transition-transform animate-fade-in-up animation-delay-200 hover-shake">Candidati</a>
            <a href="#programma" className="nav-link hover:scale-105 transition-transform animate-fade-in-up animation-delay-300 hover-shake">Programma</a>
            <a href="#contest" className="nav-link hover:scale-105 transition-transform animate-fade-in-up animation-delay-400 hover-shake">Contest</a>
            <a href="#segnalazioni" className="nav-link hover:scale-105 transition-transform animate-fade-in-up animation-delay-500 hover-shake">Segnalazioni</a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 rounded-lg"
            style={{ backgroundColor: siteConfig?.primary_color || '#3B82F6' }}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <div className="w-6 h-6 flex flex-col justify-center items-center">
              <span className={`bg-white block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${isMenuOpen ? 'rotate-45 translate-y-1' : '-translate-y-0.5'}`}></span>
              <span className={`bg-white block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm my-0.5 ${isMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
              <span className={`bg-white block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${isMenuOpen ? '-rotate-45 -translate-y-1' : 'translate-y-0.5'}`}></span>
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden transition-all duration-300 ease-in-out ${isMenuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}>
          <div className="py-4 space-y-3">
            <a href="#home" className="block nav-link py-2 hover:pl-4 transition-all">Home</a>
            <a href="#candidati" className="block nav-link py-2 hover:pl-4 transition-all">Candidati</a>
            <a href="#programma" className="block nav-link py-2 hover:pl-4 transition-all">Programma</a>
            <a href="#contest" className="block nav-link py-2 hover:pl-4 transition-all">Contest</a>
            <a href="#segnalazioni" className="block nav-link py-2 hover:pl-4 transition-all">Segnalazioni</a>
          </div>
        </div>
      </div>
    </nav>
  );
};

// Hero Section Component
const HeroSection = ({ siteConfig }) => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      {/* Animated Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-0 w-72 h-72 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"
             style={{ backgroundColor: siteConfig?.primary_color || '#3B82F6' }}></div>
        <div className="absolute top-0 right-0 w-72 h-72 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"
             style={{ backgroundColor: siteConfig?.secondary_color || '#0EA5E9' }}></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"
             style={{ backgroundColor: '#8B5CF6' }}></div>
      </div>

      <div className="container mx-auto px-4 text-center">
        <div className="animate-bounce-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 hover-glow text-center relative"
              style={{ 
                color: siteConfig?.primary_color || '#3B82F6'
              }}>
            <span className="absolute inset-0 animate-rainbow"
                  style={{
                    background: `linear-gradient(135deg, ${siteConfig?.primary_color || '#3B82F6'}, ${siteConfig?.secondary_color || '#FCD34D'}, ${siteConfig?.primary_color || '#3B82F6'})`,
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    backgroundSize: '300% 300%'
                  }}>
              FERRARIS CLOSER
            </span>
            <span className="relative z-10 opacity-0">FERRARIS CLOSER</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 animate-fade-in-up animation-delay-500 animate-float">
            {siteConfig?.site_subtitle || 'La nostra lista per un futuro migliore'}
          </p>
          <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto mb-12 animate-slide-in-left animation-delay-800">
            Siamo una lista elettorale composta da studenti motivati e appassionati, 
            pronti a portare innovazione, sostenibilità e partecipazione attiva nella nostra scuola. 
            Insieme possiamo costruire un futuro migliore per tutti gli studenti del Ferraris. ✨
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-bounce-in animation-delay-1200">
            <a href="#candidati" 
               className="px-8 py-4 rounded-full text-white font-semibold transform hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-2xl hover-heartbeat animate-glow border-2"
               style={{ 
                 backgroundColor: siteConfig?.primary_color || '#3B82F6',
                 borderColor: siteConfig?.secondary_color || '#FCD34D'
               }}>
              🎓 Conosci i Candidati
            </a>
            <a href="#programma" 
               className="px-8 py-4 border-2 rounded-full font-semibold transform hover:scale-110 transition-all duration-300 hover:shadow-2xl hover-wiggle text-white"
               style={{ 
                 backgroundColor: siteConfig?.secondary_color || '#FCD34D',
                 borderColor: siteConfig?.secondary_color || '#FCD34D',
                 color: '#1F2937'
               }}>
              📋 Il Nostro Programma
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

// Candidates Section Component
const CandidatesSection = ({ candidates, siteConfig }) => {
  return (
    <section id="candidati" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 relative" 
              style={{ 
                background: `linear-gradient(45deg, ${siteConfig?.primary_color || '#3B82F6'}, ${siteConfig?.secondary_color || '#FCD34D'})`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>
            I Nostri Candidati
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Conosci il team che si impegnerà per rappresentarti e migliorare la vita scolastica
          </p>
          <div className="mt-4 flex justify-center">
            <div className="w-20 h-1 rounded-full animate-wiggle"
                 style={{ backgroundColor: siteConfig?.secondary_color || '#FCD34D' }}></div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {candidates.map((candidate, index) => (
            <div key={candidate.id} 
                 className={`bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 animate-bounce-in hover-glow hover:rotate-1`}
                 style={{ animationDelay: `${index * 200}ms` }}>
              <div className="p-6">
                <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden border-4 shadow-lg animate-float hover-wiggle"
                     style={{ borderColor: siteConfig?.secondary_color || '#0EA5E9' }}>
                  <img src={candidate.photo} alt={candidate.name} className="w-full h-full object-cover hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="text-xl font-bold text-center mb-2 hover-shake">{candidate.name}</h3>
                <p className="text-center text-sm font-medium mb-4 animate-wiggle animation-delay-500"
                   style={{ color: siteConfig?.primary_color || '#3B82F6' }}>
                  🎓 {candidate.class_name}
                </p>
                <p className="text-gray-600 text-center text-sm leading-relaxed hover:text-gray-800 transition-colors">
                  {candidate.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Program Section Component
const ProgramSection = ({ program, siteConfig }) => {
  return (
    <section id="programma" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6"
              style={{ 
                background: `linear-gradient(45deg, ${siteConfig?.secondary_color || '#FCD34D'}, ${siteConfig?.primary_color || '#3B82F6'})`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>
            Il Nostro Programma
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Le nostre proposte concrete per migliorare la scuola e la vita degli studenti
          </p>
          <div className="mt-4 flex justify-center space-x-2">
            <div className="w-8 h-1 rounded-full animate-wiggle"
                 style={{ backgroundColor: siteConfig?.secondary_color || '#FCD34D' }}></div>
            <div className="w-12 h-1 rounded-full animate-wiggle animation-delay-200"
                 style={{ backgroundColor: siteConfig?.primary_color || '#3B82F6' }}></div>
            <div className="w-8 h-1 rounded-full animate-wiggle animation-delay-400"
                 style={{ backgroundColor: siteConfig?.secondary_color || '#FCD34D' }}></div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {program.map((section, index) => (
            <div key={section.id} 
                 className={`bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 p-8 border-l-4 animate-slide-in-${index % 2 === 0 ? 'left' : 'right'} hover:-translate-y-2 hover:rotate-1 hover-glow`}
                 style={{ 
                   borderColor: siteConfig?.primary_color || '#3B82F6',
                   animationDelay: `${index * 300}ms`
                 }}>
              <h3 className="text-2xl font-bold mb-4 hover-wiggle animate-float"
                  style={{ color: siteConfig?.primary_color || '#3B82F6' }}>
                {getEmojiForSection(section.title)} {section.title}
              </h3>
              <p className="text-gray-700 leading-relaxed hover:text-gray-800 transition-colors">
                {section.content}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Helper function for section emojis
const getEmojiForSection = (title) => {
  if (title.includes('Tecnologic')) return '💻';
  if (title.includes('Sostenibil')) return '🌱';
  if (title.includes('Sport')) return '⚽';
  if (title.includes('Partecipazione')) return '🤝';
  return '✨';
};

// Contest Section Component  
const ContestSection = ({ siteConfig }) => {
  const [contestEntries, setContestEntries] = useState([]);
  const [showUploadForm, setShowUploadForm] = useState(false);
  const [newEntry, setNewEntry] = useState({
    title: '',
    description: '',
    author_name: '',
    image: ''
  });

  useEffect(() => {
    fetchContestEntries();
  }, []);

  const fetchContestEntries = async () => {
    try {
      const response = await axios.get(`${API}/contest`);
      setContestEntries(response.data);
    } catch (error) {
      console.error('Errore nel caricamento contest:', error);
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewEntry({ ...newEntry, image: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const submitEntry = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API}/contest`, newEntry);
      setNewEntry({ title: '', description: '', author_name: '', image: '' });
      setShowUploadForm(false);
      fetchContestEntries();
      alert('Grafica caricata con successo!');
    } catch (error) {
      console.error('Errore nell\'invio:', error);
      alert('Errore nel caricamento della grafica');
    }
  };

  const voteEntry = async (entryId) => {
    try {
      await axios.post(`${API}/contest/${entryId}/vote`);
      fetchContestEntries();
    } catch (error) {
      console.error('Errore nel voto:', error);
    }
  };

  return (
    <section id="contest" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6"
              style={{ 
                background: `linear-gradient(45deg, ${siteConfig?.primary_color || '#3B82F6'}, ${siteConfig?.secondary_color || '#FCD34D'})`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>
            🎨 Contest Grafiche Merch 🏆
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8 animate-fade-in-up animation-delay-300">
            🎨 Partecipa al contest per creare le grafiche del merchandise scolastico! <br/>
            <span className="text-lg font-medium animate-wiggle inline-block" style={{ color: siteConfig?.primary_color || '#3B82F6' }}>
              ⭐ Vota le grafiche già pubblicate dagli altri studenti! ⭐
            </span>
          </p>
          <button 
            onClick={() => setShowUploadForm(!showUploadForm)}
            className="px-8 py-4 rounded-full text-white font-semibold transform hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-2xl animate-bounce-in animation-delay-600 hover-heartbeat animate-glow"
            style={{ backgroundColor: siteConfig?.primary_color || '#3B82F6' }}>
            {showUploadForm ? '❌ Annulla' : '🎨 Carica la tua Grafica'}
          </button>
        </div>

        {/* Upload Form */}
        {showUploadForm && (
          <div className="max-w-2xl mx-auto mb-16 bg-white rounded-2xl shadow-lg p-8 animate-bounce-in border-4 border-dashed hover-glow" 
               style={{ borderColor: siteConfig?.primary_color || '#3B82F6' }}>
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold animate-wiggle" style={{ color: siteConfig?.primary_color || '#3B82F6' }}>
                🎨 Carica la Tua Creazione!
              </h3>
              <p className="text-gray-600 mt-2 animate-fade-in-up">
                Mostra la tua creatività e partecipa al contest! 🚀
              </p>
            </div>
            <form onSubmit={submitEntry} className="space-y-6">
              <div className="animate-slide-in-left">
                <label className="block text-sm font-medium text-gray-700 mb-2 hover-shake">🏷️ Titolo della Grafica</label>
                <input 
                  type="text"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:border-transparent transition-all hover:shadow-lg"
                  style={{ '--tw-ring-color': siteConfig?.primary_color || '#3B82F6' }}
                  value={newEntry.title}
                  onChange={(e) => setNewEntry({ ...newEntry, title: e.target.value })}
                  placeholder="Es: Logo Ferraris Closer 2024"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Descrizione</label>
                <textarea 
                  required
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:border-transparent transition-all"
                  style={{ '--tw-ring-color': siteConfig?.primary_color || '#3B82F6' }}
                  value={newEntry.description}
                  onChange={(e) => setNewEntry({ ...newEntry, description: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Il tuo Nome</label>
                <input 
                  type="text"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:border-transparent transition-all"
                  style={{ '--tw-ring-color': siteConfig?.primary_color || '#3B82F6' }}
                  value={newEntry.author_name}
                  onChange={(e) => setNewEntry({ ...newEntry, author_name: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Carica Immagine</label>
                <input 
                  type="file"
                  accept="image/*"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                  onChange={handleImageUpload}
                />
              </div>
              <button 
                type="submit"
                className="w-full py-4 rounded-lg text-white font-semibold transform hover:scale-105 transition-all duration-300"
                style={{ backgroundColor: siteConfig?.primary_color || '#3B82F6' }}>
                Carica Grafica
              </button>
            </form>
          </div>
        )}

        {/* Contest Entries */}
        <div className="mb-8 text-center">
          <h3 className="text-2xl font-bold mb-4 animate-wiggle px-6 py-3 rounded-full inline-block border-2" 
              style={{ 
                color: siteConfig?.primary_color || '#3B82F6',
                borderColor: siteConfig?.secondary_color || '#FCD34D',
                backgroundColor: `${siteConfig?.secondary_color || '#FCD34D'}20`
              }}>
            🏆 Grafiche in Competizione 🏆
          </h3>
          <p className="text-gray-600 animate-fade-in-up">
            Clicca sui cuoricini per votare le tue grafiche preferite! Ogni voto conta! 💫
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {contestEntries.map((entry, index) => (
            <div key={entry.id} 
                 className={`bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 animate-bounce-in hover:rotate-2 hover-glow`}
                 style={{ animationDelay: `${index * 150}ms` }}>
              <div className="aspect-square overflow-hidden rounded-t-2xl relative">
                <img src={entry.image} alt={entry.title} className="w-full h-full object-cover hover:scale-125 transition-transform duration-500" />
                <div className="absolute top-2 right-2 rounded-full px-3 py-1 animate-float border-2"
                     style={{ 
                       backgroundColor: siteConfig?.secondary_color || '#FCD34D',
                       borderColor: siteConfig?.primary_color || '#3B82F6'
                     }}>
                  <span className="text-sm font-bold animate-heartbeat" style={{ color: siteConfig?.primary_color || '#3B82F6' }}>
                    ⭐ {entry.votes}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 hover-wiggle">{entry.title}</h3>
                <p className="text-gray-600 text-sm mb-3 hover:text-gray-800 transition-colors">{entry.description}</p>
                <p className="text-sm font-medium mb-4 animate-fade-in-up"
                   style={{ color: siteConfig?.primary_color || '#3B82F6' }}>
                  🎨 di {entry.author_name}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold animate-wiggle">❤️ {entry.votes} voti</span>
                  <button 
                    onClick={() => voteEntry(entry.id)}
                    className="px-6 py-2 rounded-full font-medium transform hover:scale-110 transition-all duration-300 hover-heartbeat animate-glow hover:rotate-12 border-2"
                    style={{ 
                      backgroundColor: siteConfig?.secondary_color || '#FCD34D',
                      borderColor: siteConfig?.primary_color || '#3B82F6',
                      color: '#1F2937'
                    }}>
                    Vota ❤️✨
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {contestEntries.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4 animate-wiggle">🎨</div>
            <h3 className="text-2xl font-bold text-gray-500 mb-2 animate-fade-in-up">Nessuna grafica ancora!</h3>
            <p className="text-gray-400 animate-bounce-in animation-delay-300">
              Sii il primo a caricare la tua creazione! 🚀
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

// Reports Section Component
const ReportsSection = ({ siteConfig }) => {
  const [showReportForm, setShowReportForm] = useState(false);
  const [reportStats, setReportStats] = useState({});
  const [newReport, setNewReport] = useState({
    title: '',
    description: '',
    location: '',
    priority: 'medium',
    image: ''
  });

  useEffect(() => {
    fetchReportStats();
  }, []);

  const fetchReportStats = async () => {
    try {
      const response = await axios.get(`${API}/reports/stats`);
      setReportStats(response.data);
    } catch (error) {
      console.error('Errore nel caricamento statistiche:', error);
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewReport({ ...newReport, image: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const submitReport = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API}/reports`, newReport);
      setNewReport({ title: '', description: '', location: '', priority: 'medium', image: '' });
      setShowReportForm(false);
      fetchReportStats();
      alert('Segnalazione inviata con successo! Sarà esaminata dal nostro team.');
    } catch (error) {
      console.error('Errore nell\'invio:', error);
      alert('Errore nell\'invio della segnalazione');
    }
  };

  return (
    <section id="segnalazioni" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6"
              style={{ 
                background: `linear-gradient(45deg, ${siteConfig?.secondary_color || '#FCD34D'}, ${siteConfig?.primary_color || '#3B82F6'})`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>
            🚨 Segnalazioni Problemi 🔧
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Segnala problemi strutturali della scuola. Le tue segnalazioni ci aiutano a migliorare l'ambiente scolastico.
          </p>
          
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 max-w-3xl mx-auto">
            <div className="rounded-xl shadow-lg p-6 animate-bounce-in hover-glow transform hover:scale-105 transition-all duration-300 border-4"
                 style={{ 
                   backgroundColor: 'white',
                   borderColor: siteConfig?.secondary_color || '#FCD34D'
                 }}>
              <div className="text-3xl font-bold mb-2 animate-wiggle" style={{ color: siteConfig?.primary_color || '#3B82F6' }}>
                📊 {reportStats.total || 0}
              </div>
              <div className="text-gray-600 hover:text-gray-800 transition-colors">Segnalazioni Totali</div>
            </div>
            <div className="rounded-xl shadow-lg p-6 animate-bounce-in animation-delay-200 hover-glow transform hover:scale-105 transition-all duration-300"
                 style={{ backgroundColor: siteConfig?.secondary_color || '#FCD34D' }}>
              <div className="text-3xl font-bold mb-2 animate-wiggle animation-delay-300" 
                   style={{ color: siteConfig?.primary_color || '#3B82F6' }}>
                ⏳ {reportStats.pending || 0}
              </div>
              <div className="text-gray-800 font-medium">In Esame</div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 animate-bounce-in animation-delay-400 hover-glow transform hover:scale-105 transition-all duration-300 border-4"
                 style={{ borderColor: '#10B981' }}>
              <div className="text-3xl font-bold text-green-500 mb-2 animate-wiggle animation-delay-600">
                ✅ {reportStats.resolved || 0}
              </div>
              <div className="text-gray-600 hover:text-gray-800 transition-colors">Risolte</div>
            </div>
          </div>

          <button 
            onClick={() => setShowReportForm(!showReportForm)}
            className="px-8 py-4 rounded-full text-white font-semibold transform hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-2xl animate-bounce-in animation-delay-800 hover-heartbeat animate-glow"
            style={{ backgroundColor: siteConfig?.primary_color || '#3B82F6' }}>
            {showReportForm ? '❌ Annulla' : '🚨 Fai una Segnalazione'}
          </button>
        </div>

        {/* Report Form */}
        {showReportForm && (
          <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-lg p-8 animate-bounce-in border-4 border-dashed hover-glow" 
               style={{ borderColor: siteConfig?.primary_color || '#3B82F6' }}>
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold animate-wiggle" style={{ color: siteConfig?.primary_color || '#3B82F6' }}>
                🚨 Segnala un Problema
              </h3>
              <p className="text-gray-600 mt-2 animate-fade-in-up">
                La tua segnalazione ci aiuta a migliorare la scuola! 🏫✨
              </p>
            </div>
            <form onSubmit={submitReport} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Titolo del Problema</label>
                <input 
                  type="text"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:border-transparent transition-all"
                  style={{ '--tw-ring-color': siteConfig?.primary_color || '#3B82F6' }}
                  value={newReport.title}
                  onChange={(e) => setNewReport({ ...newReport, title: e.target.value })}
                  placeholder="Es: Perdita d'acqua nel bagno"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Descrizione Dettagliata</label>
                <textarea 
                  required
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:border-transparent transition-all"
                  style={{ '--tw-ring-color': siteConfig?.primary_color || '#3B82F6' }}
                  value={newReport.description}
                  onChange={(e) => setNewReport({ ...newReport, description: e.target.value })}
                  placeholder="Descrivi il problema in dettaglio..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Posizione</label>
                <input 
                  type="text"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:border-transparent transition-all"
                  style={{ '--tw-ring-color': siteConfig?.primary_color || '#3B82F6' }}
                  value={newReport.location}
                  onChange={(e) => setNewReport({ ...newReport, location: e.target.value })}
                  placeholder="Es: Piano 2, Aula 203"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Priorità</label>
                <select 
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:border-transparent transition-all"
                  style={{ '--tw-ring-color': siteConfig?.primary_color || '#3B82F6' }}
                  value={newReport.priority}
                  onChange={(e) => setNewReport({ ...newReport, priority: e.target.value })}>
                  <option value="low">Bassa</option>
                  <option value="medium">Media</option>
                  <option value="high">Alta</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Foto (Opzionale)</label>
                <input 
                  type="file"
                  accept="image/*"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                  onChange={handleImageUpload}
                />
                <p className="text-sm text-gray-500 mt-2">Aggiungi una foto per aiutarci a comprendere meglio il problema</p>
              </div>
              <button 
                type="submit"
                className="w-full py-4 rounded-lg text-white font-semibold transform hover:scale-105 transition-all duration-300"
                style={{ backgroundColor: siteConfig?.primary_color || '#3B82F6' }}>
                Invia Segnalazione
              </button>
            </form>
          </div>
        )}
      </div>
    </section>
  );
};

// Footer Component
const Footer = ({ siteConfig }) => {
  return (
    <footer className="py-12 text-white"
            style={{ backgroundColor: siteConfig?.primary_color || '#3B82F6' }}>
      <div className="container mx-auto px-4 text-center">
        <div className="flex items-center justify-center space-x-3 mb-6 animate-bounce-in">
          <div className="w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold animate-float hover-wiggle border-2"
               style={{ 
                 backgroundColor: siteConfig?.secondary_color || '#FCD34D',
                 color: siteConfig?.primary_color || '#3B82F6',
                 borderColor: 'white'
               }}>
            FC
          </div>
          <div className="text-left">
            <h3 className="text-2xl font-bold animate-wiggle">Ferraris Closer</h3>
            <p className="text-sm opacity-90 animate-fade-in-up animation-delay-300">Lista Elettorale Studentesca ⭐</p>
          </div>
        </div>
        <div className="mb-4">
          <div className="flex justify-center space-x-2 mb-2">
            <div className="w-8 h-2 rounded-full animate-wiggle"
                 style={{ backgroundColor: siteConfig?.secondary_color || '#FCD34D' }}></div>
            <div className="w-12 h-2 rounded-full animate-wiggle animation-delay-200" 
                 style={{ backgroundColor: 'white' }}></div>
            <div className="w-8 h-2 rounded-full animate-wiggle animation-delay-400"
                 style={{ backgroundColor: siteConfig?.secondary_color || '#FCD34D' }}></div>
          </div>
          <p className="text-lg animate-fade-in-up animation-delay-500">Insieme per un futuro migliore 🚀✨</p>
        </div>
        <p className="opacity-75 animate-fade-in-up animation-delay-800">© 2024 Ferraris Closer - Tutti i diritti riservati 💛💙</p>
      </div>
    </footer>
  );
};

// Main App Component
const App = () => {
  const [siteConfig, setSiteConfig] = useState(null);
  const [candidates, setCandidates] = useState([]);
  const [program, setProgram] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initializeData = async () => {
      try {
        // Initialize sample data first
        await axios.post(`${API}/init-data`);
        
        // Fetch site configuration
        const configResponse = await axios.get(`${API}/config`);
        setSiteConfig(configResponse.data);

        // Fetch candidates
        const candidatesResponse = await axios.get(`${API}/candidates`);
        setCandidates(candidatesResponse.data);

        // Fetch program
        const programResponse = await axios.get(`${API}/program`);
        setProgram(programResponse.data);
        
      } catch (error) {
        console.error('Errore nell\'inizializzazione:', error);
      } finally {
        setLoading(false);
      }
    };

    initializeData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={
            <>
              <Navigation siteConfig={siteConfig} />
              <HeroSection siteConfig={siteConfig} />
              <CandidatesSection candidates={candidates} siteConfig={siteConfig} />
              <ProgramSection program={program} siteConfig={siteConfig} />
              <ContestSection siteConfig={siteConfig} />
              <ReportsSection siteConfig={siteConfig} />
              <Footer siteConfig={siteConfig} />
            </>
          }>
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;