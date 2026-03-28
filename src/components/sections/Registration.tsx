import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle2 } from 'lucide-react';

const Registration = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    institute: '',
    team: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormState({ name: '', email: '', institute: '', team: '' });
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="registration" className="py-24 relative overflow-hidden bg-slate-100/50 dark:bg-transparent">
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 text-center lg:text-left"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-8 tracking-tight dark:text-white">
              Ready to <span className="text-gradient">Apply?</span>
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-xl mx-auto lg:mx-0">
              Applications are reviewed on a rolling basis. Don’t wait – the most innovative spots fill up fast!
            </p>
            
            <div className="space-y-6 max-w-sm mx-auto lg:mx-0">
               <div className="flex items-center gap-4 text-slate-700 dark:text-slate-300">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
                     <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <span className="text-lg font-medium">Free participation</span>
               </div>
               <div className="flex items-center gap-4 text-slate-700 dark:text-slate-300">
                  <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary border border-secondary/20">
                     <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <span className="text-lg font-medium">Global hacker community</span>
               </div>
               <div className="flex items-center gap-4 text-slate-700 dark:text-slate-300">
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent border border-accent/20">
                     <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <span className="text-lg font-medium">Travel reimbursements</span>
               </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex-1 w-full max-w-lg"
          >
            <div className="bg-white dark:bg-slate-900 shadow-2xl rounded-3xl p-8 md:p-10 border border-slate-200 dark:border-white/10 glass">
               {isSubmitted ? (
                 <motion.div 
                   initial={{ opacity: 0, scale: 0.8 }}
                   animate={{ opacity: 1, scale: 1 }}
                   className="text-center py-12"
                 >
                   <div className="w-20 h-20 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center mx-auto mb-6">
                      <CheckCircle2 className="w-12 h-12" />
                   </div>
                   <h3 className="text-3xl font-bold dark:text-white mb-4">Application Received!</h3>
                   <p className="text-slate-500 dark:text-slate-400 mb-8">
                     We've sent a confirmation email. Sit tight – we'll be in touch soon!
                   </p>
                   <button 
                     onClick={() => setIsSubmitted(false)}
                     className="text-primary font-bold hover:underline"
                   >
                     Apply for another team member
                   </button>
                 </motion.div>
               ) : (
                 <form onSubmit={handleSubmit} className="space-y-6">
                   <div>
                     <label className="block text-sm font-bold text-slate-500 dark:text-slate-400 mb-2 px-1 uppercase tracking-widest">Full Name</label>
                     <input 
                       required
                       name="name"
                       value={formState.name}
                       onChange={handleChange}
                       className="w-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl px-5 py-4 dark:text-white focus:ring-2 focus:ring-primary outline-none transition-all placeholder:text-slate-400"
                       placeholder="Jane Doe"
                     />
                   </div>
                   <div>
                     <label className="block text-sm font-bold text-slate-500 dark:text-slate-400 mb-2 px-1 uppercase tracking-widest">Email Address</label>
                     <input 
                       required
                       type="email"
                       name="email"
                       value={formState.email}
                       onChange={handleChange}
                       className="w-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl px-5 py-4 dark:text-white focus:ring-2 focus:ring-primary outline-none transition-all placeholder:text-slate-400"
                       placeholder="jane@example.com"
                     />
                   </div>
                   <div>
                     <label className="block text-sm font-bold text-slate-500 dark:text-slate-400 mb-2 px-1 uppercase tracking-widest">Institute Name</label>
                     <input 
                       required
                       name="institute"
                       value={formState.institute}
                       onChange={handleChange}
                       className="w-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl px-5 py-4 dark:text-white focus:ring-2 focus:ring-primary outline-none transition-all placeholder:text-slate-400"
                       placeholder="University of Innovation"
                     />
                   </div>
                   <button 
                     type="submit"
                     disabled={isSubmitting}
                     className="w-full py-4 rounded-2xl bg-gradient-to-r from-primary to-secondary text-white font-bold text-lg hover:shadow-xl transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2 group disabled:opacity-70 disabled:hover:translate-y-0"
                   >
                     {isSubmitting ? 'Processing...' : (
                       <>
                         Submit Application
                         <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                       </>
                     )}
                   </button>
                 </form>
               )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Registration;
