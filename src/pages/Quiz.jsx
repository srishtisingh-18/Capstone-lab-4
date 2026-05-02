import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowLeft, RefreshCw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const questions = [
  {
    id: 1,
    text: "How would you describe your body frame?",
    options: [
      { text: "Thin, slender, prominent joints", dosha: "vata" },
      { text: "Medium, well-proportioned, muscular", dosha: "pitta" },
      { text: "Broad, solid, sturdy, heavy", dosha: "kapha" }
    ]
  },
  {
    id: 2,
    text: "What is your typical skin type?",
    options: [
      { text: "Dry, rough, thin, cool to touch", dosha: "vata" },
      { text: "Warm, oily, sensitive, prone to breakouts", dosha: "pitta" },
      { text: "Thick, moist, smooth, cool to touch", dosha: "kapha" }
    ]
  },
  {
    id: 3,
    text: "How is your digestion and appetite?",
    options: [
      { text: "Irregular, tendency towards gas/bloating", dosha: "vata" },
      { text: "Strong, sharp, cannot miss meals", dosha: "pitta" },
      { text: "Slow, steady, can easily skip meals", dosha: "kapha" }
    ]
  },
  {
    id: 4,
    text: "How do you typically react to stress?",
    options: [
      { text: "With anxiety, worry, or fear", dosha: "vata" },
      { text: "With frustration, irritability, or anger", dosha: "pitta" },
      { text: "By withdrawing, stubborness, or unbothered", dosha: "kapha" }
    ]
  },
  {
    id: 5,
    text: "What is your typical sleep pattern?",
    options: [
      { text: "Light, easily interrupted, difficulty falling asleep", dosha: "vata" },
      { text: "Moderate, sound, may wake up but falls back asleep", dosha: "pitta" },
      { text: "Deep, prolonged, difficult to wake up", dosha: "kapha" }
    ]
  }
];

const doshaDescriptions = {
  vata: {
    title: "Vata Predominant",
    desc: "You've got a Vata body type! This means you're naturally creative, quick on your feet, and full of energy. When you get stressed, you might feel a bit anxious or scattered. To keep feeling your best, try sticking to warm, grounding meals and a regular routine.",
    color: "#E36414"
  },
  pitta: {
    title: "Pitta Predominant",
    desc: "You're mostly Pitta! That makes you sharp, focused, and pretty driven. You probably digest food quickly and run a little warm. When you're out of balance, you might get irritable. Cooling foods and making time to relax will do wonders for you.",
    color: "#D4AF37"
  },
  kapha: {
    title: "Kapha Predominant",
    desc: "You lean towards Kapha! You're likely calm, steady, and the rock of your friend group. You probably have great stamina but might feel sluggish if you don't keep moving. Warm, light meals and breaking a sweat regularly are your best friends.",
    color: "#2C5530"
  }
};

const Quiz = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [scores, setScores] = useState({ vata: 0, pitta: 0, kapha: 0 });
  const [showResult, setShowResult] = useState(false);
  const navigate = useNavigate();

  const handleOptionSelect = (dosha) => {
    const newScores = { ...scores, [dosha]: scores[dosha] + 1 };
    setScores(newScores);

    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setShowResult(true);
      let max = 0;
      let predominant = 'vata';
      Object.keys(newScores).forEach(key => {
        if (newScores[key] > max) {
          max = newScores[key];
          predominant = key;
        }
      });
      localStorage.setItem('auraScanPrakriti', predominant);
      localStorage.setItem('auraScanScores', JSON.stringify(newScores));
    }
  };

  const getPredominantDosha = () => {
    let max = 0;
    let predominant = 'vata';
    Object.keys(scores).forEach(key => {
      if (scores[key] > max) {
        max = scores[key];
        predominant = key;
      }
    });
    return predominant;
  };

  const resetQuiz = () => {
    setCurrentStep(0);
    setScores({ vata: 0, pitta: 0, kapha: 0 });
    setShowResult(false);
  };

  if (showResult) {
    const predominant = getPredominantDosha();
    const resultInfo = doshaDescriptions[predominant];

    return (
      <div className="quiz-container glass-panel">
        <motion.div 
          className="quiz-result"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <h2>Your Prakriti Is</h2>
          <h1 className="dosha-title" style={{ color: resultInfo.color }}>{resultInfo.title}</h1>
          <p className="dosha-desc">{resultInfo.desc}</p>
          
          <div className="scores-display" style={{ display: 'flex', justifyContent: 'center', gap: '30px', margin: '30px 0' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#E36414' }}>{scores.vata}</div>
              <div style={{ color: 'var(--text-muted)' }}>Vata</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#D4AF37' }}>{scores.pitta}</div>
              <div style={{ color: 'var(--text-muted)' }}>Pitta</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2C5530' }}>{scores.kapha}</div>
              <div style={{ color: 'var(--text-muted)' }}>Kapha</div>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '40px' }}>
            <button className="btn-outline" onClick={resetQuiz}>
              <RefreshCw size={18} style={{ display: 'inline', marginRight: '8px', verticalAlign: 'middle' }} /> Retake Quiz
            </button>
            <button className="btn-primary" onClick={() => navigate('/dashboard')}>
              Go to Dashboard <ArrowRight size={18} style={{ display: 'inline', marginLeft: '8px', verticalAlign: 'middle' }} />
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  const question = questions[currentStep];
  const progress = ((currentStep) / questions.length) * 100;

  return (
    <div className="quiz-container glass-panel">
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }}></div>
      </div>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', color: 'var(--text-muted)' }}>
        <span>Question {currentStep + 1} of {questions.length}</span>
      </div>

      <motion.div
        key={currentStep}
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -50 }}
        transition={{ duration: 0.4 }}
      >
        <h2 className="question-text">{question.text}</h2>
        
        <div className="options-grid">
          {question.options.map((option, idx) => (
            <button 
              key={idx} 
              className="option-btn"
              onClick={() => handleOptionSelect(option.dosha)}
            >
              {option.text}
            </button>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Quiz;