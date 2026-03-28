import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Code, Share2, MessageCircle, Sparkles, Plus, Send, Trash2 } from 'lucide-react';

interface TeamMember {
  id: number;
  name: string;
  role: string;
  bio: string;
  color: string;
  isCustom?: boolean;
}

const defaultMembers: TeamMember[] = [];

const Team = () => {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [activeId, setActiveId] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', role: '', bio: '' });

  useEffect(() => {
    const saved = localStorage.getItem('synapse_team');
    if (saved) {
      setMembers(JSON.parse(saved));
    } else {
      setMembers(defaultMembers);
    }
  }, []);

  const saveToLocalStorage = (newMembers: TeamMember[]) => {
    localStorage.setItem('synapse_team', JSON.stringify(newMembers));
  };

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.role) return;

    const colors = [
      'from-blue-500 to-indigo-600',
      'from-purple-500 to-pink-600',
      'from-cyan-500 to-blue-600',
      'from-emerald-500 to-teal-600',
      'from-orange-500 to-red-600'
    ];

    const newMember: TeamMember = {
      id: Date.now(),
      name: formData.name,
      role: formData.role,
      bio: formData.bio || "No bio provided.",
      color: colors[Math.floor(Math.random() * colors.length)],
      isCustom: true
    };

    const updatedMembers = [...members, newMember];
    setMembers(updatedMembers);
    saveToLocalStorage(updatedMembers);
    setFormData({ name: '', role: '', bio: '' });
    setShowForm(false);
  };

  const handleDeleteMember = (e: React.MouseEvent, id: number) => {
    e.stopPropagation(); // Prevent card from opening
    const updatedMembers = members.filter(m => m.id !== id);
    setMembers(updatedMembers);
    saveToLocalStorage(updatedMembers);
    if (activeId === id) setActiveId(null);
  };

  return (
    <section id="team" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10 text-center">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6 tracking-tight dark:text-white">
            The <span className="text-gradient">Innovators</span> Behind
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Meet the core team working around the clock to bring you the world's most futuristic hackathon experience.
          </p>
          <div className="flex items-center justify-center gap-4 mt-8">
            <p className="text-sm font-bold text-primary uppercase tracking-widest flex items-center gap-2">
              <Sparkles className="w-4 h-4" /> Tap on a member to reveal
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto px-4 mb-16">
          {members.map((member) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              onClick={() => setActiveId(activeId === member.id ? null : member.id)}
              className="cursor-pointer relative group"
            >
              <div className={`absolute -inset-1 bg-gradient-to-br ${member.color} rounded-[32px] blur-xl opacity-0 group-hover:opacity-20 transition-opacity ${activeId === member.id ? 'opacity-30' : ''}`}></div>
              <div className={`relative h-[350px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-[30px] p-8 overflow-hidden transition-all duration-500 glass hover:shadow-2xl ${activeId === member.id ? 'translate-y-[-8px]' : ''}`}>
                <div className="h-full flex flex-col items-center justify-center text-center relative">
                   {/* Delete Button */}
                   <button 
                     onClick={(e) => handleDeleteMember(e, member.id)}
                     className="absolute -top-4 -right-4 p-2 bg-red-500/10 text-red-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500 hover:text-white z-20"
                     title="Remove Member"
                   >
                     <Trash2 className="w-4 h-4" />
                   </button>

                   <div className={`w-24 h-24 rounded-full bg-gradient-to-br ${member.color} p-0.5 mb-8 shadow-xl transition-transform duration-500 ${activeId === member.id ? 'scale-90 rotate-[10deg]' : 'group-hover:scale-110'}`}>
                      <div className="w-full h-full rounded-full bg-white dark:bg-slate-900 flex items-center justify-center text-slate-400 dark:text-slate-600">
                        <User className="w-12 h-12" />
                      </div>
                   </div>

                   <AnimatePresence mode="wait">
                     {activeId === member.id ? (
                        <motion.div
                           key="info"
                           initial={{ opacity: 0, y: 10 }}
                           animate={{ opacity: 1, y: 0 }}
                           exit={{ opacity: 0, y: -10 }}
                           className="space-y-4"
                        >
                           <div>
                              <h3 className="text-2xl font-bold dark:text-white mb-1 tracking-tight">{member.name}</h3>
                              <p className="text-primary font-bold text-xs uppercase tracking-widest">{member.role}</p>
                           </div>
                           <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-medium line-clamp-3">
                              {member.bio}
                           </p>
                           <div className="flex justify-center gap-4 pt-4 border-t border-slate-100 dark:border-white/10">
                              <Code className="w-5 h-5 text-slate-400 hover:text-primary transition-all" />
                              <Share2 className="w-5 h-5 text-slate-400 hover:text-primary transition-all" />
                              <MessageCircle className="w-5 h-5 text-slate-400 hover:text-primary transition-all" />
                           </div>
                        </motion.div>
                     ) : (
                        <motion.div
                           key="mystery"
                           initial={{ opacity: 0, scale: 0.8 }}
                           animate={{ opacity: 1, scale: 1 }}
                           className="flex flex-col items-center gap-4"
                        >
                           <div className="px-6 py-2 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-500 dark:text-slate-400 text-xs font-bold tracking-widest uppercase">
                              Who am I?
                           </div>
                           <div className="w-10 h-1 h-px bg-slate-200 dark:bg-white/10"></div>
                        </motion.div>
                     )}
                   </AnimatePresence>
                </div>
              </div>
            </motion.div>
          ))}
          
          {/* Add Member Placeholder */}
          {!showForm && (
            <motion.div
              whileHover={{ scale: 1.02 }}
              onClick={() => setShowForm(true)}
              className="h-[350px] border-2 border-dashed border-slate-200 dark:border-white/10 rounded-[30px] flex flex-col items-center justify-center gap-4 group cursor-pointer hover:bg-primary/5 transition-all"
            >
              <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-white/5 flex items-center justify-center text-slate-400 group-hover:text-primary transition-colors">
                <Plus className="w-8 h-8" />
              </div>
              <p className="text-slate-500 dark:text-slate-400 font-bold uppercase tracking-widest text-xs">Add New Member</p>
            </motion.div>
          )}
        </div>

        {/* Dynamic Add Member Form */}
        <AnimatePresence>
          {showForm && (
            <motion.div
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               exit={{ opacity: 0, y: 20 }}
               className="max-w-2xl mx-auto bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 p-8 rounded-[30px] glass shadow-2xl relative"
            >
              <button 
                onClick={() => setShowForm(false)}
                className="absolute top-6 right-6 p-2 text-slate-400 hover:text-primary"
              >
                <Plus className="w-6 h-6 rotate-45" />
              </button>
              
              <h3 className="text-2xl font-bold dark:text-white mb-8">Register Team Member</h3>
              
              <form onSubmit={handleAddMember} className="space-y-6 text-left">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 mb-2 uppercase px-1">Full Name</label>
                    <input 
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl px-5 py-4 dark:text-white focus:ring-2 focus:ring-primary outline-none transition-all"
                      placeholder="e.g. John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 mb-2 uppercase px-1">Member Role</label>
                    <input 
                      required
                      value={formData.role}
                      onChange={(e) => setFormData({...formData, role: e.target.value})}
                      className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl px-5 py-4 dark:text-white focus:ring-2 focus:ring-primary outline-none transition-all"
                      placeholder="e.g. Chief Hacker"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-2 uppercase px-1">Short Bio</label>
                  <textarea 
                    value={formData.bio}
                    onChange={(e) => setFormData({...formData, bio: e.target.value})}
                    className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl px-5 py-4 dark:text-white focus:ring-2 focus:ring-primary outline-none transition-all h-24 resize-none"
                    placeholder="Tell us a bit about them..."
                  />
                </div>
                
                <button 
                  type="submit"
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-primary to-secondary text-white font-bold text-lg hover:shadow-xl transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2 group"
                >
                  Confirm Addition
                  <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Team;
