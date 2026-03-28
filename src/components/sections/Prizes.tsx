import { motion } from 'framer-motion';
import { Trophy, Award, Medal, Star } from 'lucide-react';

const prizes = [
  {
    rank: '2nd Place',
    amount: '$15,000',
    icon: <Medal className="w-12 h-12 text-slate-400" />,
    color: 'from-slate-300 to-slate-500',
    border: 'border-slate-300/50',
    shadow: 'shadow-slate-500/20',
    perks: ['Cash Prize', 'Hardware Kit', 'Cloud Credits', 'Interview Pass'],
    delay: 0.1
  },
  {
    rank: '1st Place',
    amount: '$25,000',
    icon: <Trophy className="w-16 h-16 text-yellow-400" />,
    color: 'from-yellow-400 to-amber-600',
    border: 'border-yellow-400/50',
    shadow: 'shadow-yellow-500/40',
    perks: ['Grand Trophy', 'Cash Prize', 'Full Swag Bag', 'Intership Offer'],
    featured: true,
    delay: 0
  },
  {
    rank: '3rd Place',
    amount: '$10,000',
    icon: <Award className="w-12 h-12 text-orange-400" />,
    color: 'from-orange-400 to-orange-700',
    border: 'border-orange-400/50',
    shadow: 'shadow-orange-500/20',
    perks: ['Cash Prize', 'Swag Kit', 'Cloud Credits', 'Certificate'],
    delay: 0.2
  }
];

const Prizes = () => {
  return (
    <section id="prizes" className="py-24 relative overflow-hidden bg-slate-50/50 dark:bg-transparent">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-heading font-bold mb-6 tracking-tight dark:text-white"
          >
            Big <span className="text-gradient">Rewards</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed max-w-2xl mx-auto"
          >
            Compete for a piece of our massive $50,000 prize pool and exclusive career-accelerating opportunities.
          </motion.p>
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-center gap-8 max-w-6xl mx-auto">
          {prizes.map((prize, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: prize.delay }}
              className={`relative group w-full ${prize.featured ? 'lg:scale-110 z-20' : 'lg:scale-95 z-10'}`}
            >
              <div className={`absolute -inset-1 bg-gradient-to-br ${prize.color} rounded-[32px] blur-xl opacity-20 group-hover:opacity-40 transition-opacity`}></div>
              
              <div className={`relative bg-white dark:bg-slate-900 border ${prize.border} dark:border-white/10 rounded-[30px] p-8 md:p-10 shadow-xl overflow-hidden glass`}>
                <div className="flex flex-col items-center text-center">
                  <div className={`w-24 h-24 rounded-full bg-gradient-to-br ${prize.color} p-0.5 mb-8 transform group-hover:rotate-12 transition-transform duration-500 shadow-xl`}>
                    <div className="w-full h-full rounded-full bg-white dark:bg-slate-900 flex items-center justify-center">
                      <div className="group-hover:scale-110 transition-transform duration-300">
                        {prize.icon}
                      </div>
                    </div>
                  </div>
                  
                  <span className="text-sm font-bold tracking-widest text-slate-500 dark:text-slate-400 uppercase mb-2">
                    {prize.rank}
                  </span>
                  
                  <div className={`text-5xl md:text-6xl font-bold dark:text-white mb-8 tracking-tighter ${prize.shadow}`}>
                    {prize.amount}
                  </div>
                  
                  <div className="w-full space-y-4 pt-8 border-t border-slate-100 dark:border-white/10">
                    <p className="text-sm font-bold uppercase tracking-widest text-primary dark:text-primary/80">Bonus Perks</p>
                    <ul className="space-y-3">
                      {prize.perks.map((perk, i) => (
                        <li key={i} className="flex items-center justify-center gap-2 text-slate-600 dark:text-slate-300 font-medium">
                          <Star className="w-4 h-4 text-primary fill-primary" />
                          {perk}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Prizes;
