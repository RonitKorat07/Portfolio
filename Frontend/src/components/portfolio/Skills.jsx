import React, { useState, useEffect } from 'react';
import { Section } from '../layout/Section';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Monitor, Server, Database, AlertCircle, Layout, ArrowRight } from 'lucide-react';
import api, { getImageUrl } from '../../services/api';

const ICONS_MAP = {
  'Frontend': Monitor,
  'Backend': Server,
  'Database': Database,
  'Database & Cloud': Database,
  'Cloud': Database,
};

export function Skills() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        const response = await api.post('/skills/select');
        if (response.data?.success) {
          const skillsRaw = response.data.data || [];

          // Group by skillLevel
          const grouped = skillsRaw.reduce((acc, skill) => {
            const level = skill.category || 'Other';
            if (!acc[level]) {
              acc[level] = [];
            }
            acc[level].push(skill);
            return acc;
          }, {});

          const formattedCategories = Object.keys(grouped).map(level => {
            const Icon = ICONS_MAP[level] || Monitor;
            return {
              title: level,
              icon: Icon,
              skills: grouped[level]
            };
          });

          setCategories(formattedCategories);
        } else {
          setError('Failed to load skills.');
        }
      } catch (err) {
        setError(err.message || 'An error occurred while fetching skills.');
      } finally {
        setLoading(false);
      }
    };

    fetchSkills();
  }, []);

  if (loading) {
    return (
      <Section id="skills" className="bg-background">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-text sm:text-4xl mb-4">My Skills</h2>
          <div className="h-8 w-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mt-8"></div>
        </div>
      </Section>
    );
  }

  if (error) {
    return (
      <Section id="skills" className="bg-background">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-text sm:text-4xl mb-4">My Skills</h2>
          <div className="flex items-center justify-center gap-2 text-red-500 mt-8">
            <AlertCircle className="w-5 h-5" />
            <p>{error}</p>
          </div>
        </div>
      </Section>
    );
  }

  return (
    <Section id="skills" className="py-16 md:py-20 bg-background/50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] -z-10 translate-x-1/2 -translate-y-1/2" />
      
      <div className="relative z-10 text-center mb-12">
        <div>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-text mb-4">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Skills</span>
          </h2>
          <p className="text-base text-text/60 max-w-xl mx-auto">
            Technologies and tools I use to build modern web applications.
          </p>
        </div>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto relative z-10">
        {categories && categories.length > 0 ? categories.map((category) => (
          <div key={category.title} className="group relative h-full bg-card p-8 rounded-[15px] flex flex-col overflow-hidden border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-500">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10 flex flex-col h-full">
                <div className="flex items-center gap-4 mb-8">
                  <div className="p-3.5 bg-background border border-border/50 rounded-xl text-text/80 group-hover:bg-primary group-hover:text-card group-hover:shadow-[0_0_20px_var(--color-primary)] group-hover:border-transparent transition-all duration-300">
                    <category.icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-bold text-text group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-accent transition-all">
                    {category.title}
                  </h3>
                </div>
                <div className="flex flex-col gap-6 flex-1 justify-center">
                  {category.skills && category.skills.map((skill) => (
                    <div key={skill._id || skill.id || skill.skill_name} className="flex flex-col gap-1.5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3 group/item">
                          {skill.icon ? (
                            <img 
                              src={getImageUrl(skill.icon)} 
                              alt={skill.skill_name} 
                              className="w-5 h-5 object-contain transition-transform group-hover/item:scale-110" 
                            />
                          ) : skill.skill_name.toLowerCase().includes('express') ? (
                            <Server className="w-5 h-5 text-primary" />
                          ) : (
                            <Layout className="w-5 h-5 text-text/50" />
                          )}
                          <span className="text-sm font-medium text-text/80 group-hover/item:text-primary transition-colors">{skill.skill_name}</span>
                        </div>
                        <span className="text-[10px] font-semibold text-text/40">{skill.level || 80}%</span>
                      </div>
                      {/* Progress Bar Container */}
                      <div className="w-full h-1 bg-background rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-primary to-accent rounded-full relative transition-all duration-1000"
                          style={{ width: `${skill.level || 80}%` }}
                        >
                          <div className="absolute inset-0 bg-card/10 w-full animate-[shimmer_2s_infinite] -skew-x-12 translate-x-[-100%]" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )) : (
            <div className="col-span-full text-center py-20 text-text/60">
              No skills found. Let's add some!
            </div>
          )}
      </div>
    </Section>
  );
}
