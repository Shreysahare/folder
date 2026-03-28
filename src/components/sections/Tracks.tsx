import { motion } from 'framer-motion';
import { Brain, Globe2, Activity, Coins, Sparkles } from 'lucide-react';

const tracks = [
  {
    icon: <Brain className="w-10 h-10" />,
    title: 'Artificial Intelligence',
    description: 'Build the next generation of LLM apps, computer vision models, or autonomous agents.',
    color: 'from-purple-500 to-indigo-600',
    glow: 'group-hover:shadow-[0_0_30px_rgba(139,92,246,0.5)]',
  },
  {
    icon: <Globe2 className="w-10 h-10" />,
    title: 'Web3 & Blockchain',
    description: 'Develop decentralized applications, smart contracts, or innovative DeFi protocols.',
    color: 'from-cyan-500 to-blue-600',
    glow: 'group-hover:shadow-[0_0_30px_rgba(6,182,212,0.5)]',
  },
  {
    icon: <Activity className="w-10 h-10" />,
    title: 'HealthTech',
    description: 'Create solutions that improve patient care, medical data analysis, or personal wellness.',
    color: 'from-emerald-500 to-teal-600',
    glow: 'group-hover:shadow-[0_0_30px_rgba(16,185,129,0.5)]',
  },
  {
    icon: <Coins className="w-10 h-10" />,
    title: 'FinTech',
    description: 'Disrupt traditional finance with new payment solutions, trading bots, or banking APIs.',
    color: 'from-amber-500 to-orange-600',
    glow: 'group-hover:shadow-[0_0_30px_rgba(245,158,11,0.5)]',
  },
  {
    icon: <Sparkles className="w-10 h-10" />,
    title: 'Open Innovation',
    description: 'Have a wild idea that doesn\'t fit anywhere else? The open track is your sandbox.',
    color: 'from-pink-500 to-rose-600',
    glow: 'group-hover:shadow-[0_0_30px_rgba(236,72,153,0.5)]',
  },
];

const Tracks = () => {
  return (
    <section id="tracks" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-heading font-bold mb-6 tracking-tight dark:text-white"
          >
            Hackathon <span className="text-gradient">Tracks</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed"
          >
            Choose your battleground. We've curated tracks that represent the forefront of technological advancement.
          </motion.p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 max-w-6xl mx-auto">
          {tracks.map((track, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.4 }}
              className={`glass p-8 w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] rounded-3xl group relative overflow-hidden transition-all duration-300 ${track.glow} bg-white/50 dark:bg-white/5 border-slate-200 dark:border-white/10`}
            >
              <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${track.color}`}></div>
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${track.color} p-0.5 mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                <div className="w-full h-full bg-slate-100 dark:bg-slate-900 rounded-[14px] flex items-center justify-center text-slate-800 dark:text-white">
                  {track.icon}
                </div>
              </div>
              <h3 className="text-2xl font-bold dark:text-white mb-4 tracking-tight">{track.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                {track.description}
              </p>
              
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-br from-white/10 to-transparent rounded-full blur-xl group-hover:bg-white/20 transition-colors pointer-events-none"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Tracks;
