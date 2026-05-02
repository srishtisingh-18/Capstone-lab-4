import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Activity, Coffee, Moon, Flame, Target, CheckCircle2, Clock } from 'lucide-react';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [prakriti, setPrakriti] = useState('Pitta');

  useEffect(() => {
    const saved = localStorage.getItem('auraScanPrakriti');
    if (saved) {
      setPrakriti(saved.charAt(0).toUpperCase() + saved.slice(1));
    }
  }, []);

  const renderOverview = () => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="dashboard-content"
    >
      <div className="dashboard-cards">
        <div className="stat-card glass-panel">
          <div className="stat-header">
            <span>Daily Energy</span>
            <Flame size={20} className="text-accent" />
          </div>
          <div className="stat-value">1,850</div>
          <div className="stat-label text-green">On track • 400 remaining</div>
          <div className="progress-bar" style={{ marginTop: '10px', marginBottom: '0', height: '4px' }}>
            <div className="progress-fill" style={{ width: '75%', background: 'var(--accent)' }}></div>
          </div>
        </div>
        
        <div className="stat-card glass-panel">
          <div className="stat-header">
            <span>Water Intake</span>
            <Activity size={20} className="text-green" />
          </div>
          <div className="stat-value">1.5 L</div>
          <div className="stat-label text-muted">Target: 2.5 L</div>
          <div className="progress-bar" style={{ marginTop: '10px', marginBottom: '0', height: '4px' }}>
            <div className="progress-fill" style={{ width: '60%', background: 'var(--primary-light)' }}></div>
          </div>
        </div>

        <div className="stat-card glass-panel">
          <div className="stat-header">
            <span>Dosha Balance</span>
            <User size={20} className="text-gold" />
          </div>
          <div className="stat-value">85%</div>
          <div className="stat-label text-gold">Optimal for {prakriti}</div>
          <div className="progress-bar" style={{ marginTop: '10px', marginBottom: '0', height: '4px' }}>
            <div className="progress-fill" style={{ width: '85%', background: 'var(--secondary)' }}></div>
          </div>
        </div>
      </div>
      
      <div className="glass-panel" style={{ padding: '30px', marginTop: '30px' }}>
        <h3 style={{ marginBottom: '20px', fontFamily: 'var(--font-serif)', fontSize: '1.5rem' }}>How it's going</h3>
        <p style={{ color: 'var(--text-muted)' }}>You're doing pretty well today! Just remember to grab a glass of water and maybe try something warm and grounding for dinner.</p>
      </div>
    </motion.div>
  );

  const renderDietPlan = () => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="glass-panel meal-plan"
    >
      <h3 style={{ marginBottom: '20px', fontFamily: 'var(--font-serif)', fontSize: '1.5rem' }}>What to eat right now ({prakriti})</h3>
      
      <div className="meal-section">
        <div className="meal-header">
          <Coffee className="text-gold" size={24} />
          <h4>Breakfast</h4>
        </div>
        <div className="meal-items">
          <div className="meal-item">
            <img src="https://images.unsplash.com/photo-1517673132405-a56a62b18caf?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80" alt="Oatmeal" className="meal-img" />
            <div className="meal-info">
              <h4>Warm Oatmeal</h4>
              <p>With milk, raisins, and mild spices (cardamom).</p>
            </div>
          </div>
          <div className="meal-item">
            <img src="https://images.unsplash.com/photo-1519996529931-28324d5a630e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80" alt="Fresh Fruit" className="meal-img" />
            <div className="meal-info">
              <h4>Fresh Fruits</h4>
              <p>Apples, berries, and melons to start the day.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="meal-section">
        <div className="meal-header">
          <Activity className="text-green" size={24} />
          <h4>Lunch</h4>
        </div>
        <div className="meal-items">
          <div className="meal-item">
            <img src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80" alt="Salad" className="meal-img" />
            <div className="meal-info">
              <h4>Fresh Green Salad</h4>
              <p>Bitter greens, cucumber, and olive oil dressing.</p>
            </div>
          </div>
          <div className="meal-item">
            <img src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80" alt="Lentils" className="meal-img" />
            <div className="meal-info">
              <h4>Mung Bean Dal</h4>
              <p>Lightly spiced, served with basmati rice.</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );

  const renderSleepRoutine = () => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="glass-panel" 
      style={{ padding: '30px' }}
    >
      <h3 style={{ marginBottom: '20px', fontFamily: 'var(--font-serif)', fontSize: '1.5rem' }}>Rest & Reset</h3>
      
      <div className="dashboard-cards" style={{ gridTemplateColumns: '1fr 1fr', marginBottom: '30px' }}>
        <div className="stat-card" style={{ background: 'rgba(255,255,255,0.02)', borderRadius: '12px', padding: '20px' }}>
          <div className="stat-header">
            <span>Sleep Duration</span>
            <Moon size={20} className="text-muted" />
          </div>
          <div className="stat-value">7h 15m</div>
          <div className="stat-label text-green">Good quality sleep</div>
        </div>
        <div className="stat-card" style={{ background: 'rgba(255,255,255,0.02)', borderRadius: '12px', padding: '20px' }}>
          <div className="stat-header">
            <span>Bedtime Consistency</span>
            <Clock size={20} className="text-gold" />
          </div>
          <div className="stat-value">92%</div>
          <div className="stat-label text-green">+5% from last week</div>
        </div>
      </div>

      <h4 style={{ marginBottom: '15px' }}>Evening Routine for {prakriti} Balance</h4>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <div className="meal-item" style={{ background: 'rgba(255,255,255,0.02)' }}>
          <Clock className="text-muted" size={24} style={{ marginRight: '15px' }} />
          <div>
            <h5 style={{ fontSize: '1.1rem' }}>8:00 PM - Digital Sunset</h5>
            <p className="text-muted" style={{ fontSize: '0.9rem' }}>Turn off all screens and dim the lights to signal your body it's time to rest.</p>
          </div>
        </div>
        <div className="meal-item" style={{ background: 'rgba(255,255,255,0.02)' }}>
          <Coffee className="text-muted" size={24} style={{ marginRight: '15px' }} />
          <div>
            <h5 style={{ fontSize: '1.1rem' }}>9:00 PM - Herbal Tea</h5>
            <p className="text-muted" style={{ fontSize: '0.9rem' }}>Drink a warm cup of chamomile or ashwagandha tea to calm the nervous system.</p>
          </div>
        </div>
      </div>
    </motion.div>
  );

  const renderGoals = () => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="glass-panel" 
      style={{ padding: '30px' }}
    >
      <h3 style={{ marginBottom: '20px', fontFamily: 'var(--font-serif)', fontSize: '1.5rem' }}>Your Habits</h3>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div style={{ background: 'rgba(255,255,255,0.02)', padding: '20px', borderRadius: '12px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
            <h4 style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <CheckCircle2 className="text-green" size={20} /> Mindful Eating
            </h4>
            <span className="text-green">80%</span>
          </div>
          <p className="text-muted" style={{ fontSize: '0.9rem', marginBottom: '10px' }}>Eat without distractions and chew food thoroughly.</p>
          <div className="progress-bar" style={{ marginBottom: '0', height: '6px' }}>
            <div className="progress-fill" style={{ width: '80%', background: 'var(--primary-light)' }}></div>
          </div>
        </div>

        <div style={{ background: 'rgba(255,255,255,0.02)', padding: '20px', borderRadius: '12px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
            <h4 style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Activity className="text-gold" size={20} /> Daily Yoga Practice
            </h4>
            <span className="text-gold">4/7 Days</span>
          </div>
          <p className="text-muted" style={{ fontSize: '0.9rem', marginBottom: '10px' }}>Complete at least 20 minutes of morning yoga.</p>
          <div className="progress-bar" style={{ marginBottom: '0', height: '6px' }}>
            <div className="progress-fill" style={{ width: '57%', background: 'var(--secondary)' }}></div>
          </div>
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="dashboard">
      <aside className="sidebar glass-panel">
        <div className="user-profile">
          <div className="avatar">U</div>
          <div className="user-info">
            <h3>User</h3>
            <p>{prakriti} Type</p>
          </div>
        </div>
        
        <div className="nav-menu">
          <div 
            className={`menu-item ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            <Activity size={20} />
            <span>Overview</span>
          </div>
          <div 
            className={`menu-item ${activeTab === 'diet' ? 'active' : ''}`}
            onClick={() => setActiveTab('diet')}
          >
            <Coffee size={20} />
            <span>Diet Plan</span>
          </div>
          <div 
            className={`menu-item ${activeTab === 'sleep' ? 'active' : ''}`}
            onClick={() => setActiveTab('sleep')}
          >
            <Moon size={20} />
            <span>Sleep & Routine</span>
          </div>
          <div 
            className={`menu-item ${activeTab === 'goals' ? 'active' : ''}`}
            onClick={() => setActiveTab('goals')}
          >
            <Target size={20} />
            <span>Goals</span>
          </div>
        </div>
      </aside>

      <div className="dashboard-content">
        <div className="dashboard-header" style={{ marginBottom: '20px' }}>
          <h2>Your <span className="text-gradient">
            {activeTab === 'overview' && 'Overview'}
            {activeTab === 'diet' && 'Food'}
            {activeTab === 'sleep' && 'Routine'}
            {activeTab === 'goals' && 'Habits'}
          </span></h2>
          <span style={{ color: 'var(--text-muted)' }}>Today</span>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'overview' && <motion.div key="overview">{renderOverview()}</motion.div>}
          {activeTab === 'diet' && <motion.div key="diet">{renderDietPlan()}</motion.div>}
          {activeTab === 'sleep' && <motion.div key="sleep">{renderSleepRoutine()}</motion.div>}
          {activeTab === 'goals' && <motion.div key="goals">{renderGoals()}</motion.div>}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Dashboard;