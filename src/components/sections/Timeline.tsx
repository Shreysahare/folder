import { motion } from 'framer-motion';

const events = [
  {
    phase: 'Phase 1',
    title: 'Registration & Onboarding',
    date: 'Day 1 • 09:00 AM',
    description: 'Check-in, grab your swag bag, form teams, and get settled in the hackerspace.',
    color: 'bg-blue-500',
  },
  {
    phase: 'Phase 2',
    title: 'Opening Ceremony',
    date: 'Day 1 • 10:30 AM',
    description: 'Keynotes, reveal of themes, workshops, and rapid idea pitching.',
    color: 'bg-primary',
  },
  {
    phase: 'Phase 3',
    title: 'The Hack Begins',
    date: 'Day 1 • 12:00 PM',
    description: 'Head down, code up. Mentors will be walking around to assist with blockers.',
    color: 'bg-secondary',
  },
  {
    phase: 'Phase 4',
    title: 'Midnight Checkpoint',
    date: 'Day 1 • 11:59 PM',
    description: 'Time constraints tightening. Midnight fuel, gaming breaks, and progress checks.',
    color: 'bg-orange-500',
  },
  {
    phase: 'Phase 5',
    title: 'Submission Deadline',
    date: 'Day 2 • 12:00 PM',
    description: 'Pencils down! Finalize your repositories and submit your demo videos.',
    color: 'bg-red-500',
  },
  {
    phase: 'Phase 6',
    title: 'Judging Expo',
    date: 'Day 2 • 01:00 PM',
    description: 'Show off your creation to industry experts and fellow hackers.',
    color: 'bg-emerald-500',
  },
  {
    phase: 'Phase 7',
    title: 'Closing Ceremony',
    date: 'Day 2 • 04:30 PM',
    description: 'Winner announcements, prize distribution, and wrap-up party.',
    color: 'bg-yellow-500',
  },
];

const Timeline = () => {
  return (
    <section id="timeline" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 max-w-5xl relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-heading font-bold mb-6 tracking-tight dark:text-white"
          >
            The <span className="text-gradient">Timeline</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed"
          >
            48 hours of organized chaos. Here's how it all goes down.
          </motion.p>
        </div>

        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-slate-200 dark:bg-white/10 -translate-x-1/2 rounded-full hidden sm:block"></div>
          
          <div className="space-y-12">
            {events.map((event, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  idx % 2 !== 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                <div className="hidden sm:flex absolute left-4 md:left-1/2 top-6 w-8 h-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center z-10 bg-white dark:bg-slate-900 rounded-full border border-slate-200 dark:border-white/20 shadow-md">
                  <div className={`w-3 h-3 rounded-full ${event.color} shadow-[0_0_10px_currentColor] animate-pulse`}></div>
                </div>

                <div className={`flex-1 pl-12 sm:pl-16 md:pl-0 ${idx % 2 !== 0 ? 'md:pl-16 text-left' : 'md:pr-16 md:text-right text-left'}`}>
                  <div className={`glass p-6 md:p-8 rounded-3xl border-l-[6px] ${event.color.replace('bg-', 'border-')} md:border-l-[6px] transition-all duration-300 hover:scale-[1.02] bg-white/50 dark:bg-white/5 border border-slate-200 dark:border-white/10 shadow-sm relative overflow-hidden group`}>
                    <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-4 ${event.color} bg-opacity-20 text-slate-800 dark:text-white border border-slate-200 dark:border-white/10`}>
                      {event.phase}
                    </span>
                    <h3 className="text-2xl font-bold dark:text-white mb-2 tracking-tight">{event.title}</h3>
                    <div className="text-primary font-mono text-sm mb-4 bg-primary/10 inline-block px-3 py-1 rounded-md border border-primary/20">
                      {event.date}
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-medium">{event.description}</p>
                  </div>
                </div>
                
                <div className="hidden md:block flex-1"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
