import { motion } from 'framer-motion';
import { Clock, Users, Trophy, Zap } from 'lucide-react';

const features = [
  {
    icon: <Clock className="w-8 h-8" />,
    title: '48 Hours',
    description: 'Relentless building, from initial brainstorm to final pitch. Sleep is optional; innovation is mandatory.',
    color: 'text-blue-500',
    bg: 'bg-blue-500/10'
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: 'Mentorship',
    description: 'Learn from industry experts, world-class engineers, and serial entrepreneurs who will guide your build.',
    color: 'text-purple-500',
    bg: 'bg-purple-500/10'
  },
  {
    icon: <Trophy className="w-8 h-8" />,
    title: 'Massive Prizes',
    description: 'Compete for a total pool of $50,000+ in cash, hardware, cloud credits, and exclusive internships.',
    color: 'text-pink-500',
    bg: 'bg-pink-500/10'
  },
  {
    icon: <Zap className="w-8 h-8" />,
    title: 'Networking',
    description: 'Connect with fellow hackers, sponsors, and companies. Find your next co-founder or high-growth job.',
    color: 'text-cyan-500',
    bg: 'bg-cyan-500/10'
  }
];

const About = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex-1"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-8 tracking-tight dark:text-white">
              What is <span className="text-gradient">SYNAPSE.HACK?</span>
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
              SYNAPSE is more than just a competition. It's a high-energy forge for developers, 
              designers, and visionaries. We provide the platform, the tools, and the network; 
              you bring the raw ambition to disrupt.
            </p>
            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-8">
              Whether you're building a decentralized future, scaling AI ecosystems, 
              or solving local challenges with global tech – SYNAPSE is where your journey accelerates.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="px-6 py-3 rounded-2xl bg-white/50 dark:bg-white/5 border border-slate-200 dark:border-white/10 glass shadow-sm flex items-center gap-3">
                <span className="text-2xl font-bold text-primary">1k+</span>
                <span className="text-sm text-slate-500 dark:text-slate-400">Hackers</span>
              </div>
              <div className="px-6 py-3 rounded-2xl bg-white/50 dark:bg-white/5 border border-slate-200 dark:border-white/10 glass shadow-sm flex items-center gap-3">
                <span className="text-2xl font-bold text-secondary">50+</span>
                <span className="text-sm text-slate-500 dark:text-slate-400">Mentors</span>
              </div>
              <div className="px-6 py-3 rounded-2xl bg-white/50 dark:bg-white/5 border border-slate-200 dark:border-white/10 glass shadow-sm flex items-center gap-3">
                <span className="text-2xl font-bold text-accent">$50k</span>
                <span className="text-sm text-slate-500 dark:text-slate-400">Prizes</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex-1 relative group"
          >
            <div className="absolute -inset-4 bg-gradient-to-r from-primary to-secondary rounded-3xl blur-2xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
            <div className="relative aspect-video rounded-3xl overflow-hidden glass border border-slate-200 dark:border-white/10 bg-white/40 dark:bg-black/20 backdrop-blur-3xl">
               <img 
                 src="/about-image.png" 
                 alt="Futuristic Hackathon" 
                 className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-8">
                  <h3 className="text-2xl font-bold text-white mb-2">Empowering Creators</h3>
                  <p className="text-slate-200 text-sm">Building the next breakthrough technologies.</p>
               </div>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="px-8 py-10 rounded-3xl glass bg-white/50 dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:-translate-y-2 transition-transform shadow-sm hover:shadow-xl group"
            >
              <div className={`p-4 rounded-2xl ${feature.bg} ${feature.color} w-fit mb-8 group-hover:scale-110 transition-transform`}>
                {feature.icon}
              </div>
              <h3 className="text-2xl font-bold dark:text-white mb-4 tracking-tight">{feature.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
