import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import LoadingScreen from './components/ui/LoadingScreen';
import Chatbot from './components/ui/Chatbot';
import GalaxyBackground from './components/ui/GalaxyBackground';
import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Team from './components/sections/Team';
import Tracks from './components/sections/Tracks';
import Timeline from './components/sections/Timeline';
import Prizes from './components/sections/Prizes';
import FAQ from './components/sections/FAQ';
import Registration from './components/sections/Registration';
import { Code, MessageCircle, Briefcase, Mail, MapPin, Globe } from 'lucide-react';

function App() {
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    // Initial theme setup: Force dark mode as default
    setTheme('dark');
    document.documentElement.classList.add('dark');
    localStorage.setItem('theme', 'dark');

    const timer = setTimeout(() => setLoading(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-darker transition-colors duration-300">
      <AnimatePresence>
        {loading && (
          <motion.div
            key="loading"
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <LoadingScreen onComplete={() => setLoading(false)} />
          </motion.div>
        )}
      </AnimatePresence>
      
      {!loading && (
        <>
          <GalaxyBackground theme={theme} />
          <Navbar theme={theme} toggleTheme={toggleTheme} />
          
          <main className="relative z-10">
            <Hero />
            <About />
            <Team />
            <Tracks />
            <Timeline />
            <Prizes />
            <FAQ />
            <Registration />
          </main>

          <footer className="py-12 border-t border-slate-200 dark:border-white/10 bg-white/50 dark:bg-black/20 backdrop-blur-md relative z-10">
            <div className="container mx-auto px-4">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                <div className="col-span-1 md:col-span-2">
                  <div className="flex items-center gap-2 mb-6">
                    <Code className="w-8 h-8 text-primary" />
                    <span className="text-2xl font-heading font-bold dark:text-white">
                      SYNAPSE<span className="text-primary">.HACK</span>
                    </span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 max-w-md text-lg leading-relaxed">
                    Join the world's most innovative minds for 48 hours of collaborative building, 
                    learning, and creating the future of technology.
                  </p>
                </div>
                
                <div>
                  <h4 className="text-lg font-bold dark:text-white mb-6 uppercase tracking-wider">Quick Links</h4>
                  <ul className="space-y-4">
                    {['About', 'Team', 'Tracks', 'Timeline', 'Prizes', 'Registration'].map((item) => (
                      <li key={item}>
                        <a href={`#${item.toLowerCase()}`} className="text-slate-600 dark:text-slate-400 hover:text-primary transition-colors">
                          {item}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h4 className="text-lg font-bold dark:text-white mb-6 uppercase tracking-wider">Connect</h4>
                  <div className="flex gap-4 mb-6">
                    {[MessageCircle, Briefcase, Mail].map((Icon, i) => (
                      <a key={i} href="#" className="w-10 h-10 rounded-full border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-primary/10 hover:text-primary transition-all">
                        <Icon className="w-5 h-5" />
                      </a>
                    ))}
                  </div>
                  <div className="space-y-2 text-slate-600 dark:text-slate-400">
                    <p className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Silicon Valley, CA</p>
                    <p className="flex items-center gap-2"><Globe className="w-4 h-4" /> synapsehack.io</p>
                  </div>
                </div>
              </div>
              
              <div className="pt-8 border-t border-slate-200 dark:border-white/10 text-center text-slate-500 text-sm">
                <p>&copy; {new Date().getFullYear()} SYNAPSE.HACK. All rights reserved.</p>
              </div>
            </div>
          </footer>
          
          <Chatbot />
        </>
      )}
    </div>
  );
}

export default App;
