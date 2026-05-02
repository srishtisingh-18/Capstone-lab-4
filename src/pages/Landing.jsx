import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Leaf, Activity, Sparkles, Brain, Heart, ArrowRight } from 'lucide-react';

const Landing = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <Brain size={40} />,
      title: "Find Your Body Type",
      desc: "Take a quick quiz to figure out your Ayurvedic dosha (Vata, Pitta, or Kapha) and understand how your body actually works."
    },
    {
      icon: <Activity size={40} />,
      title: "Real-world Nutrition",
      desc: "We take ancient health advice and translate it into macros and practical meal ideas you can actually use."
    },
    {
      icon: <Heart size={40} />,
      title: "Made Just For You",
      desc: "Get simple, actionable tips on what to eat, how to sleep, and ways to build habits that fit your specific type."
    }
  ];

  return (
    <div>
      <section className="hero">
        <div className="hero-content">
          <motion.h1 
            className="hero-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Find your natural<br />
            <span className="text-gradient-primary">balance.</span>
          </motion.h1>
          <motion.p 
            className="hero-subtitle"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Aura-Scan helps you figure out what your body actually needs by blending Ayurveda with everyday nutrition. No more generic diets.
          </motion.p>
          <motion.div 
            className="hero-actions"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <button className="btn-primary" onClick={() => navigate('/quiz')}>
              Find Your Type <ArrowRight size={18} style={{ display: 'inline', marginLeft: '8px', verticalAlign: 'middle' }} />
            </button>
            <button className="btn-outline" onClick={() => navigate('/dashboard')}>
              Go to Dashboard
            </button>
          </motion.div>
        </div>
        
        <motion.div 
          className="hero-image-container"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <img 
            src="/hero_ayurveda.png" 
            alt="Ayurvedic Spices and Herbs" 
            className="hero-image"
          />
        </motion.div>
      </section>

      <section className="features">
        <div className="section-header">
          <h2 className="section-title">Why use <span className="text-gradient">Aura-Scan?</span></h2>
          <p className="section-subtitle">Because one-size-fits-all diets don't work. Learn what makes you tick.</p>
        </div>
        
        <div className="features-grid">
          {features.map((feature, idx) => (
            <motion.div 
              className="feature-card glass-panel"
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
            >
              <div className="feature-icon-wrapper">
                {feature.icon}
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-desc">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Landing;