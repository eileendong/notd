import React, { useState, useEffect } from 'react';
import { Heart, Sun, Flower2, Sparkles, Moon, Coffee, Apple, Zap, Droplets, Brain, Shield, Flame } from 'lucide-react';

function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isDecoding, setIsDecoding] = useState(false);
  const [decodingProgress, setDecodingProgress] = useState(0);

  const questions = [
    {
      id: 'goals',
      question: "What's your main wellness goal right now? 🎯",
      options: [
        { value: 'energy', label: 'More energy & less fatigue ⚡', icon: <Zap className="w-5 h-5" /> },
        { value: 'digestion', label: 'Happy tummy & better digestion 🌿', icon: <Flower2 className="w-5 h-5" /> },
        { value: 'immunity', label: 'Stronger immunity & resilience 💪', icon: <Heart className="w-5 h-5" /> },
        { value: 'skin', label: 'Glowing skin & beauty from within ✨', icon: <Sparkles className="w-5 h-5" /> }
      ]
    },
    {
      id: 'lifestyle',
      question: "Which vibe matches your daily life? 🌈",
      options: [
        { value: 'student', label: 'Student life — studying, socializing, late nights 📚', icon: <Coffee className="w-5 h-5" /> },
        { value: 'active', label: 'Active & on-the-go — workouts, adventures 🏃‍♀️', icon: <Zap className="w-5 h-5" /> },
        { value: 'busy', label: 'Busy bee — work, errands, always moving 🐝', icon: <Sparkles className="w-5 h-5" /> },
        { value: 'lowenergy', label: 'Taking it slow — rest days, self-care mode 🌙', icon: <Moon className="w-5 h-5" /> }
      ]
    },
    {
      id: 'diet',
      question: "How would you describe your eating habits? 🍎",
      options: [
        { value: 'balanced', label: 'Pretty balanced — I eat a bit of everything', icon: <Apple className="w-5 h-5" /> },
        { value: 'plantbased', label: 'Plant-based — vegetarian or vegan 🌱', icon: <Flower2 className="w-5 h-5" /> },
        { value: 'protein', label: 'High protein — focused on gains 💪', icon: <Zap className="w-5 h-5" /> },
        { value: 'inconsistent', label: 'Honestly? Pretty inconsistent 🤷‍♀️', icon: <Heart className="w-5 h-5" /> }
      ]
    },
    {
      id: 'stress',
      question: "What's your stress level lately? 😌",
      options: [
        { value: 'chill', label: 'Pretty chill & relaxed 🌊', icon: <Moon className="w-5 h-5" /> },
        { value: 'moderate', label: 'Some stress, but managing ✌️', icon: <Heart className="w-5 h-5" /> },
        { value: 'high', label: 'High stress — life is a lot rn 😰', icon: <Sparkles className="w-5 h-5" /> },
        { value: 'varies', label: 'It varies day to day 🎢', icon: <Sun className="w-5 h-5" /> }
      ]
    },
    {
      id: 'sunexposure',
      question: "How much sun do you get daily? ☀️",
      options: [
        { value: 'lots', label: "Lots! I'm outside often 🌞", icon: <Sun className="w-5 h-5" /> },
        { value: 'some', label: 'Some — quick walks, errands 🚶‍♀️', icon: <Sparkles className="w-5 h-5" /> },
        { value: 'little', label: 'Not much — mostly indoors 🏠', icon: <Moon className="w-5 h-5" /> },
        { value: 'none', label: 'Basically none (hello darkness) 🌙', icon: <Moon className="w-5 h-5" /> }
      ]
    },
    {
      id: 'vitamins',
      question: "Do you currently take vitamins? 💊",
      options: [
        { value: 'daily', label: 'Yes, every day like clockwork! ✅', icon: <Heart className="w-5 h-5" /> },
        { value: 'sometimes', label: 'Sometimes... when I remember 😅', icon: <Sparkles className="w-5 h-5" /> },
        { value: 'rarely', label: 'Rarely or only when sick 🤧', icon: <Flower2 className="w-5 h-5" /> },
        { value: 'never', label: 'Nope, total beginner here! 🌱', icon: <Sun className="w-5 h-5" /> }
      ]
    },
    {
      id: 'flavors',
      question: "What flavors make you happy? 🍹",
      options: [
        { value: 'citrus', label: 'Citrusy & zesty — orange, lemon, lime 🍊', icon: <Sun className="w-5 h-5" /> },
        { value: 'berry', label: 'Berry delicious — strawberry, raspberry 🍓', icon: <Heart className="w-5 h-5" /> },
        { value: 'tropical', label: 'Tropical vibes — mango, peach, passionfruit 🥭', icon: <Flower2 className="w-5 h-5" /> },
        { value: 'fresh', label: 'Fresh & clean — cucumber, mint, melon 🌿', icon: <Sparkles className="w-5 h-5" /> }
      ]
    },
    {
      id: 'sleep',
      question: "How's your sleep these days? 😴",
      options: [
        { value: 'great', label: '8+ hours, waking up refreshed! 😇', icon: <Moon className="w-5 h-5" /> },
        { value: 'okay', label: '6-7 hours, could be better 🥱', icon: <Sparkles className="w-5 h-5" /> },
        { value: 'poor', label: 'Inconsistent & not enough 😵', icon: <Coffee className="w-5 h-5" /> },
        { value: 'terrible', label: 'What even is sleep? 🫠', icon: <Zap className="w-5 h-5" /> }
      ]
    },
    {
      id: 'vibe',
      question: "Pick your wellness personality! 🌟",
      options: [
        { value: 'grounded', label: 'Calm & grounded — yoga, meditation, peace 🧘‍♀️', icon: <Flower2 className="w-5 h-5" /> },
        { value: 'energetic', label: 'Girlboss energy — hustle, goals, winning ⚡', icon: <Zap className="w-5 h-5" /> },
        { value: 'trying', label: 'Trying my best — one day at a time 💛', icon: <Heart className="w-5 h-5" /> },
        { value: 'balanced', label: 'Balanced queen — work hard, rest harder 👑', icon: <Sparkles className="w-5 h-5" /> }
      ]
    }
  ];

  const getResults = () => {
    let vitaminPack = '';
    let packDescription = '';
    let vitamins = [];
    let sodaFlavor = '';
    let sodaDescription = '';
    let probioticBenefits = [];

    const goal = answers.goals;
    const vibe = answers.vibe;
    const stress = answers.stress;
    const sunExposure = answers.sunexposure;
    const sleep = answers.sleep;

    // Determine vitamin pack and its ingredients
    if (goal === 'energy' || answers.lifestyle === 'active') {
      vitaminPack = 'Focus & Flow Formula 💛';
      packDescription = 'You need sustained energy without the crash! This blend supports mental clarity, physical stamina, and keeps you powered through busy days.';
      vitamins = [
        {
          name: 'Vitamin B12',
          title: 'The Energy Powerhouse!',
          icon: <Zap className="w-6 h-6" />,
          color: 'from-yellow-400 to-orange-400',
          benefits: [
            { label: 'Energy Boost', text: 'Vitamin B12 is essential for converting food into energy, helping you stay energized throughout the day without the afternoon crash.' },
            { label: 'Brain Function', text: 'Supports cognitive health and mental clarity, keeping your mind sharp and focused on your goals.' }
          ]
        },
        {
          name: 'Omega-3',
          title: 'Enhance focus and support brain health',
          icon: <Brain className="w-6 h-6" />,
          color: 'from-blue-400 to-teal-400',
          benefits: [
            { label: 'Focus Boost', text: 'Omega-3 fatty acids are essential for enhancing cognitive function and improving memory. Incorporating them promotes brain clarity and focus.' },
            { label: 'Heart Health', text: 'In addition to brain benefits, Omega-3 supports cardiovascular health by reducing inflammation and improving cholesterol levels.' }
          ]
        },
        {
          name: 'Iron',
          title: 'Combat fatigue naturally',
          icon: <Flame className="w-6 h-6" />,
          color: 'from-red-400 to-pink-400',
          benefits: [
            { label: 'Fight Fatigue', text: 'Iron helps transport oxygen throughout your body, combating tiredness and boosting your overall energy levels.' },
            { label: 'Stamina Support', text: 'Essential for maintaining physical endurance, especially during workouts and busy days.' }
          ]
        }
      ];
    } else if (goal === 'skin' || vibe === 'grounded') {
      vitaminPack = 'Glow Getter Pack ✨';
      packDescription = 'Beauty starts from within! This blend promotes radiant skin, healthy hair, and that lit-from-within glow you deserve.';
      vitamins = [
        {
          name: 'Vitamin C',
          title: 'The Glow Booster You Need!',
          icon: <Sun className="w-6 h-6" />,
          color: 'from-orange-400 to-yellow-400',
          benefits: [
            { label: 'Radiant Skin', text: 'Vitamin C promotes collagen production, keeping your skin firm, bright, and youthful. Say hello to that natural glow!' },
            { label: 'Antioxidant Power', text: 'Protects your skin from environmental damage and free radicals, helping you maintain a healthy, vibrant complexion.' }
          ]
        },
        {
          name: 'Biotin',
          title: 'For luscious hair & strong nails',
          icon: <Sparkles className="w-6 h-6" />,
          color: 'from-pink-400 to-purple-400',
          benefits: [
            { label: 'Hair Health', text: 'Biotin strengthens hair follicles and promotes healthy growth, giving you those thick, shiny locks you\'ve been dreaming of.' },
            { label: 'Nail Strength', text: 'Say goodbye to brittle nails! Biotin supports nail health, making them stronger and less prone to breaking.' }
          ]
        },
        {
          name: 'Vitamin E',
          title: 'Nourish and protect your skin',
          icon: <Heart className="w-6 h-6" />,
          color: 'from-rose-400 to-pink-400',
          benefits: [
            { label: 'Skin Protection', text: 'Vitamin E acts as a powerful antioxidant, protecting your skin from damage and keeping it soft and supple.' },
            { label: 'Deep Hydration', text: 'Helps lock in moisture, ensuring your skin stays hydrated and plump throughout the day.' }
          ]
        }
      ];
    } else if (goal === 'digestion' || answers.diet === 'inconsistent') {
      vitaminPack = 'Daily Harmony Blend 🌿';
      packDescription = 'Your gut is your second brain! This blend supports digestive health, reduces bloating, and keeps everything running smoothly.';
      vitamins = [
        {
          name: 'Probiotics',
          title: 'Balance your gut microbiome',
          icon: <Flower2 className="w-6 h-6" />,
          color: 'from-green-400 to-teal-400',
          benefits: [
            { label: 'Digestive Support', text: 'Probiotics introduce beneficial bacteria to your gut, improving digestion and reducing uncomfortable bloating.' },
            { label: 'Immunity Boost', text: 'A healthy gut means a stronger immune system! Probiotics help your body fight off illness naturally.' }
          ]
        },
        {
          name: 'Fiber',
          title: 'Keep things moving smoothly',
          icon: <Droplets className="w-6 h-6" />,
          color: 'from-lime-400 to-green-400',
          benefits: [
            { label: 'Digestive Health', text: 'Fiber promotes regular bowel movements and helps prevent constipation, keeping your digestive system happy.' },
            { label: 'Feel Fuller', text: 'Helps you feel satisfied after meals, supporting healthy eating habits and weight management.' }
          ]
        },
        {
          name: 'Ginger Extract',
          title: 'Soothe and calm your tummy',
          icon: <Heart className="w-6 h-6" />,
          color: 'from-amber-400 to-orange-400',
          benefits: [
            { label: 'Reduce Nausea', text: 'Ginger is a natural remedy for nausea and upset stomach, helping you feel comfortable after meals.' },
            { label: 'Anti-Inflammatory', text: 'Helps reduce inflammation in your gut, promoting overall digestive wellness.' }
          ]
        }
      ];
    } else if (goal === 'immunity' || stress === 'high') {
      vitaminPack = 'Resilience & Restore Pack 💚';
      packDescription = 'Build your inner strength! This blend boosts immunity, reduces stress, and helps your body bounce back faster.';
      vitamins = [
        {
          name: 'Vitamin C',
          title: 'The Immunity Booster You Need!',
          icon: <Shield className="w-6 h-6" />,
          color: 'from-orange-400 to-red-400',
          benefits: [
            { label: 'Immunity Support', text: 'Boost your immune system with Vitamin C! It\'s essential for fighting off colds and keeping your body healthy and vibrant.' },
            { label: 'Daily Sunshine', text: 'Incorporate Vitamin C into your daily routine for a refreshing boost! Enjoy citrus fruits for a delicious way to enhance wellness.' }
          ]
        },
        {
          name: 'Zinc',
          title: 'Your immune system\'s best friend',
          icon: <Shield className="w-6 h-6" />,
          color: 'from-slate-400 to-gray-400',
          benefits: [
            { label: 'Immune Defense', text: 'Zinc is crucial for immune cell function, helping your body fight off viruses and infections more effectively.' },
            { label: 'Faster Recovery', text: 'Speeds up wound healing and helps you recover from illness more quickly.' }
          ]
        },
        {
          name: 'Magnesium',
          title: 'Calm your mind and body today!',
          icon: <Moon className="w-6 h-6" />,
          color: 'from-purple-400 to-indigo-400',
          benefits: [
            { label: 'Unwind Effectively', text: 'Magnesium plays a crucial role in promoting relaxation and reducing anxiety, ensuring you feel calm and at peace throughout your day.' },
            { label: 'Sleep Support', text: 'This essential mineral helps regulate sleep patterns, making it easier for you to enjoy restful, rejuvenating nights and wake up refreshed.' }
          ]
        }
      ];
    } else {
      vitaminPack = 'Rise & Thrive Essentials ⚡';
      packDescription = 'Maximize every moment! This blend supports energy production, mental focus, and helps you show up as your best self.';
      vitamins = [
        {
          name: 'B-Complex',
          title: 'The complete energy solution',
          icon: <Zap className="w-6 h-6" />,
          color: 'from-yellow-400 to-amber-400',
          benefits: [
            { label: 'All-Day Energy', text: 'B vitamins work together to convert food into fuel, providing sustained energy from morning to night.' },
            { label: 'Mood Support', text: 'Helps regulate mood and reduce stress, keeping you feeling positive and motivated.' }
          ]
        },
        {
          name: 'Vitamin D',
          title: 'Sunshine in a pill',
          icon: <Sun className="w-6 h-6" />,
          color: 'from-yellow-300 to-orange-300',
          benefits: [
            { label: 'Mood Boost', text: 'Vitamin D supports serotonin production, helping to improve mood and combat seasonal blues.' },
            { label: 'Bone Health', text: 'Essential for calcium absorption, keeping your bones strong and healthy.' }
          ]
        },
        {
          name: 'Ashwagandha',
          title: 'Ancient wisdom for modern stress',
          icon: <Flower2 className="w-6 h-6" />,
          color: 'from-emerald-400 to-teal-400',
          benefits: [
            { label: 'Stress Relief', text: 'This adaptogenic herb helps your body manage stress more effectively, promoting a sense of calm and balance.' },
            { label: 'Energy Balance', text: 'Supports healthy cortisol levels, helping you maintain steady energy without burnout.' }
          ]
        }
      ];
    }

    // Determine soda flavor and probiotic benefits
    const flavor = answers.flavors;
    
    if (flavor === 'citrus') {
      sodaFlavor = 'Citrus Clarity Soda 🍊';
      sodaDescription = 'Zesty and refreshing with a bright burst of orange and lemon!';
      probioticBenefits = [
        { label: 'Gut Health', text: 'Packed with 5 billion CFU of probiotics to support your digestive system and promote a healthy gut microbiome.' },
        { label: 'Immune Boost', text: 'Probiotics help strengthen your immune system, keeping you feeling your best year-round.' },
        { label: 'Mood & Mind', text: 'A happy gut means a happy mind! Probiotics support the gut-brain connection for better mood and mental clarity.' }
      ];
    } else if (flavor === 'berry') {
      sodaFlavor = 'Berry Balance Fizz 🍓';
      sodaDescription = 'Sweet and tangy with notes of strawberry and raspberry!';
      probioticBenefits = [
        { label: 'Digestive Harmony', text: 'Contains beneficial bacteria strains that help reduce bloating and support smooth digestion.' },
        { label: 'Antioxidant Power', text: 'Berry flavors plus probiotics create a powerhouse combo for overall wellness and vitality.' },
        { label: 'Natural Energy', text: 'A healthy gut absorbs nutrients better, giving you more natural energy throughout the day.' }
      ];
    } else if (flavor === 'tropical') {
      sodaFlavor = 'Peach Calm Pop 🍑';
      sodaDescription = 'Smooth and sweet with tropical peach and mango vibes!';
      probioticBenefits = [
        { label: 'Calm & Balance', text: 'Probiotics help regulate stress hormones through the gut-brain axis, promoting a sense of calm.' },
        { label: 'Hydration Helper', text: 'Stay refreshed and hydrated while supporting your gut health with every delicious sip.' },
        { label: 'Skin Glow', text: 'A balanced gut microbiome can lead to clearer, more radiant skin from the inside out.' }
      ];
    } else {
      sodaFlavor = 'Cucumber Mint Refresh 🌿';
      sodaDescription = 'Cool and crisp with refreshing cucumber and mint!';
      probioticBenefits = [
        { label: 'Gentle Digestion', text: 'Perfect for sensitive stomachs, these probiotics work gently to support digestive comfort.' },
        { label: 'Detox Support', text: 'Helps your body naturally eliminate toxins while maintaining a healthy gut environment.' },
        { label: 'Fresh Boost', text: 'Light and refreshing, perfect for staying hydrated while nourishing your gut health.' }
      ];
    }

    return { vitaminPack, packDescription, vitamins, sodaFlavor, sodaDescription, probioticBenefits };
  };

  const handleAnswer = (value) => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    setAnswers({ ...answers, [questions[currentQuestion].id]: value });
    
    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        // Start decoding animation
        setIsDecoding(true);
      }
      setIsAnimating(false);
    }, 300);
  };

  // Decoding animation effect
  useEffect(() => {
    if (isDecoding) {
      let progress = 0;
      const interval = setInterval(() => {
        progress += 2;
        setDecodingProgress(progress);
        if (progress >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsDecoding(false);
            setShowResults(true);
          }, 500);
        }
      }, 30);
      return () => clearInterval(interval);
    }
  }, [isDecoding]);

  const handleRestart = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setShowResults(false);
    setIsAnimating(false);
    setIsDecoding(false);
    setDecodingProgress(0);
  };

  const results = showResults ? getResults() : null;
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  if (isDecoding) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-blue-50 to-purple-50 flex items-center justify-center">
        <div className="text-center animate-fadeIn">
          <div className="mb-8">
            <Sparkles className="w-20 h-20 text-pink-400 mx-auto animate-bounce-gentle" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-fredoka bg-gradient-to-r from-pink-500 to-teal-500 bg-clip-text text-transparent">
            Decoding Your Results...
          </h2>
          <p className="text-lg text-gray-600 mb-8 font-nunito">
            Analyzing your wellness profile ✨
          </p>
          <div className="max-w-md mx-auto">
            <div className="h-3 bg-white/60 rounded-full overflow-hidden backdrop-blur-sm border border-pink-100">
              <div 
                className="h-full rounded-full transition-all duration-300 ease-out bg-gradient-to-r from-pink-400 via-purple-400 to-teal-400"
                style={{ width: `${decodingProgress}%` }}
              />
            </div>
            <p className="mt-3 text-sm font-medium text-pink-500 font-nunito">
              {decodingProgress}%
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-pink-50 via-blue-50 to-purple-50">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-32 h-32 rounded-full opacity-30 bg-gradient-radial from-pink-300 to-transparent" />
        <div className="absolute top-40 right-20 w-40 h-40 rounded-full opacity-20 bg-gradient-radial from-green-200 to-transparent" />
        <div className="absolute bottom-20 left-1/4 w-48 h-48 rounded-full opacity-25 bg-gradient-radial from-blue-200 to-transparent" />
        <div className="absolute bottom-40 right-10 w-36 h-36 rounded-full opacity-20 bg-gradient-radial from-orange-200 to-transparent" />
        
        {/* Floating decorative elements */}
        <div className="absolute top-1/4 right-1/3 animate-float">
          <Heart className="w-8 h-8 text-pink-300 opacity-40" />
        </div>
        <div className="absolute top-2/3 left-1/4 animate-float-delayed">
          <Sparkles className="w-6 h-6 text-teal-300 opacity-40" />
        </div>
        <div className="absolute top-1/2 right-1/4 animate-float-slow">
          <Sun className="w-10 h-10 text-orange-300 opacity-30" />
        </div>
        <div className="absolute bottom-1/3 left-1/3 animate-float">
          <Flower2 className="w-7 h-7 text-green-300 opacity-35" />
        </div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 py-12">
        {!showResults ? (
          <>
            {/* Header */}
            <div className="text-center mb-12 animate-fadeIn">
              <div className="flex justify-center items-center gap-2 mb-4">
                <Sparkles className="w-8 h-8 text-pink-400" />
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight font-fredoka bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
                  Find Your #NOTD Wellness Blend
                </h1>
                <Sparkles className="w-8 h-8 text-teal-400" />
              </div>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed font-nunito">
                A quick and fun quiz to match you with the perfect vitamin pack and probiotic soda — 
                created just for your goals, lifestyle, and routine. Answer honestly and we'll do the rest! 🌿💫
              </p>
            </div>

            {/* Progress bar */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-500 font-nunito">
                  Question {currentQuestion + 1} of {questions.length}
                </span>
                <span className="text-sm font-medium text-pink-500">
                  {Math.round(progress)}%
                </span>
              </div>
              <div className="h-3 bg-white/60 rounded-full overflow-hidden backdrop-blur-sm border border-pink-100">
                <div 
                  className="h-full rounded-full transition-all duration-500 ease-out bg-gradient-to-r from-pink-300 via-green-200 to-blue-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Question card */}
            <div className={`bg-white/80 backdrop-blur-md rounded-3xl p-8 md:p-12 shadow-xl border-2 border-pink-200 transition-all duration-300 ${
              isAnimating ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
            }`}>
              <h2 className="text-2xl md:text-3xl font-bold mb-8 text-gray-800 font-fredoka">
                {questions[currentQuestion].question}
              </h2>

              <div className="space-y-4">
                {questions[currentQuestion].options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswer(option.value)}
                    className="w-full group relative overflow-hidden"
                    style={{ 
                      animation: `slideInUp 0.4s ease-out ${index * 0.1}s both`
                    }}
                  >
                    <div className="flex items-center gap-4 p-5 rounded-2xl border-2 transition-all duration-300 bg-white/50 backdrop-blur-sm hover:bg-gradient-to-r hover:from-pink-50 hover:via-teal-50 hover:to-blue-50 hover:border-pink-300 hover:shadow-lg hover:scale-[1.02] hover:-translate-y-1 border-gray-200 active:scale-[0.98] font-nunito">
                      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-pink-100 to-teal-100 flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12">
                        <div className="text-pink-500 group-hover:text-teal-600 transition-colors">
                          {option.icon}
                        </div>
                      </div>
                      <span className="text-left text-base md:text-lg font-medium text-gray-700 group-hover:text-gray-900 flex-1">
                        {option.label}
                      </span>
                      <div className="w-6 h-6 rounded-full border-2 border-gray-300 group-hover:border-pink-400 group-hover:bg-pink-50 transition-all duration-300" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </>
        ) : (
          /* Results Page */
          <div className="animate-fadeIn">
            <div className="text-center mb-8">
              <div className="inline-block p-4 bg-gradient-to-br from-pink-400 to-teal-400 rounded-full mb-6 animate-bounce-gentle">
                <Sparkles className="w-16 h-16 text-white" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4 font-fredoka bg-gradient-to-r from-pink-500 to-teal-500 bg-clip-text text-transparent">
                Your Perfect Match! ✨
              </h1>
              <p className="text-lg text-gray-600 font-nunito mb-2">
                Based on your answers, here's your personalized #NOTD combo:
              </p>
            </div>

            {/* Vitamin Pack Header */}
            <div className="bg-white/80 backdrop-blur-md rounded-3xl p-6 md:p-8 mb-6 shadow-xl border-2 border-pink-200 animate-slideInUp">
              <div className="flex items-start gap-4 mb-3">
                <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-pink-400 to-pink-300 rounded-2xl flex items-center justify-center transform rotate-3 shadow-lg">
                  <Heart className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-sm font-semibold text-pink-500 mb-1 uppercase tracking-wide font-nunito">
                    Your Vitamin Pack
                  </h3>
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-800 font-fredoka">
                    {results.vitaminPack}
                  </h2>
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed text-base font-nunito">
                {results.packDescription}
              </p>
            </div>

            {/* Individual Vitamins */}
            <div className="space-y-4 mb-8">
              {results.vitamins.map((vitamin, index) => (
                <div 
                  key={index}
                  className="bg-white/80 backdrop-blur-md rounded-2xl p-6 shadow-lg border-2 border-gray-100 animate-slideInUp"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${vitamin.color} flex items-center justify-center text-white shadow-md`}>
                      {vitamin.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-800 font-fredoka">{vitamin.name}</h3>
                      <p className="text-sm text-gray-600 font-nunito">{vitamin.title}</p>
                    </div>
                  </div>
                  
                  {vitamin.benefits.map((benefit, bidx) => (
                    <div key={bidx} className="mb-3 last:mb-0">
                      <h4 className="font-bold text-gray-800 mb-1 font-nunito">{benefit.label}</h4>
                      <p className="text-gray-600 text-sm leading-relaxed font-nunito">{benefit.text}</p>
                    </div>
                  ))}
                </div>
              ))}
            </div>

            {/* Soda Flavor Header */}
            <div className="bg-white/80 backdrop-blur-md rounded-3xl p-6 md:p-8 mb-6 shadow-xl border-2 border-teal-200 animate-slideInUp" 
                 style={{ animationDelay: '0.3s' }}>
              <div className="flex items-start gap-4 mb-3">
                <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-teal-400 to-teal-300 rounded-2xl flex items-center justify-center transform -rotate-3 shadow-lg">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-sm font-semibold text-teal-600 mb-1 uppercase tracking-wide font-nunito">
                    Your Probiotic Soda
                  </h3>
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-800 font-fredoka">
                    {results.sodaFlavor}
                  </h2>
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed text-base font-nunito">
                {results.sodaDescription}
              </p>
            </div>

            {/* Probiotic Benefits */}
            <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 shadow-lg border-2 border-teal-100 mb-8 animate-slideInUp"
                 style={{ animationDelay: '0.4s' }}>
              <h3 className="text-lg font-bold text-gray-800 mb-4 font-fredoka">Why Probiotics? 🌟</h3>
              <div className="space-y-3">
                {results.probioticBenefits.map((benefit, index) => (
                  <div key={index}>
                    <h4 className="font-bold text-teal-600 mb-1 font-nunito">{benefit.label}</h4>
                    <p className="text-gray-600 text-sm leading-relaxed font-nunito">{benefit.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slideInUp" 
                 style={{ animationDelay: '0.5s' }}>
              <button
                onClick={handleRestart}
                className="px-8 py-4 rounded-full font-bold text-base transition-all duration-300 bg-white border-2 border-gray-300 text-gray-700 hover:border-gray-400 hover:shadow-lg hover:scale-105 active:scale-95 font-nunito"
              >
                Retake Quiz 🔄
              </button>
              <button
                className="px-8 py-4 rounded-full font-bold text-base text-white transition-all duration-300 hover:shadow-xl hover:scale-105 active:scale-95 bg-gradient-to-r from-pink-500 to-teal-500 font-nunito"
              >
                Shop My Blend ✨
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
