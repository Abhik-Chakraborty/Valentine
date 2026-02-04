import { useState, useEffect, useRef } from 'react';
import { Heart, Sparkles, Music } from 'lucide-react';
import Confetti from './components/Confetti';
import RosePetals from './components/RosePetals';

function App() {
  const [noButtonPosition, setNoButtonPosition] = useState({ top: 0, left: 0 });
  const [accepted, setAccepted] = useState(false);
  const [noHoverCount, setNoHoverCount] = useState(0);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [yesButtonScale, setYesButtonScale] = useState(1);
  const cardContainerRef = useRef<HTMLDivElement>(null);
  const buttonContainerRef = useRef<HTMLDivElement>(null);

  // Keep button within card bounds on window resize
  useEffect(() => {
    const keepButtonInBounds = () => {
      if (!cardContainerRef.current || !buttonContainerRef.current) return;
      
      setNoButtonPosition(prev => {
        if (prev.top > 0 || prev.left > 0) {
          const cardRect = cardContainerRef.current!.getBoundingClientRect();
          const buttonContainerRect = buttonContainerRef.current!.getBoundingClientRect();
          
          // Calculate offset of button container within card
          const offsetY = buttonContainerRect.top - cardRect.top;
          
          const buttonWidth = 200;
          const buttonHeight = 60;
          const padding = 10;
          
          // Calculate bounds - use card width for X, constrained by card height for Y
          const cardPadding = 32; // Account for card padding (p-8 = 32px)
          const maxX = cardRect.width - buttonWidth - cardPadding;
          const maxY = cardRect.height - offsetY - buttonHeight - padding;
          const minX = padding;
          const minY = padding;

          const clampedX = Math.max(minX, Math.min(maxX, prev.left));
          const clampedY = Math.max(minY, Math.min(maxY, prev.top));

          if (clampedX !== prev.left || clampedY !== prev.top) {
            return { top: clampedY, left: clampedX };
          }
        }
        return prev;
      });
    };

    window.addEventListener('resize', keepButtonInBounds);
    return () => window.removeEventListener('resize', keepButtonInBounds);
  }, []);

  const handleNoHover = () => {
    if (!cardContainerRef.current || !buttonContainerRef.current) return;
    
    const cardRect = cardContainerRef.current.getBoundingClientRect();
    const buttonContainerRect = buttonContainerRef.current.getBoundingClientRect();
    
    // Button dimensions (approximate, accounting for padding and text)
    const buttonWidth = 200; // Account for longer text messages
    const buttonHeight = 60;
    const padding = 10; // Extra padding from container edges
    
    // Calculate bounds - use card width for X, button container constraints for Y
    const cardPadding = 32; // Account for card padding (p-8 = 32px)
    const maxX = cardRect.width - buttonWidth - cardPadding;
    const maxY = cardRect.height - (buttonContainerRect.top - cardRect.top) - buttonHeight - padding;
    const minX = padding;
    const minY = padding;

    // Ensure we have valid bounds
    const validMaxX = Math.max(minX, maxX);
    const validMaxY = Math.max(minY, maxY);

    const newX = Math.max(minX, Math.min(validMaxX, Math.random() * validMaxX));
    const newY = Math.max(minY, Math.min(validMaxY, Math.random() * validMaxY));

    setNoButtonPosition({ top: newY, left: newX });
    setNoHoverCount(prev => prev + 1);
    setYesButtonScale(1 + (noHoverCount + 1) * 0.08);
  };

  const handleYesClick = () => {
    setAccepted(true);
    setMusicPlaying(true);
  };

  // Automatically start music when accepted page loads
  useEffect(() => {
    if (accepted) {
      // Ensure music starts playing when page loads
      setMusicPlaying(true);
    }
  }, [accepted]);

  const noButtonMessages = [
    "No",
    "Are you sure?",
    "Really?",
    "Think again!",
    "Please?",
    "Don't do this!",
    "Last chance!",
    "Noooo!",
    "Yes! (Just click Yes already!)"
  ];

  const noButtonText = noButtonMessages[Math.min(noHoverCount, noButtonMessages.length - 1)];

  if (accepted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-600 via-pink-500 to-rose-600 flex items-center justify-center p-4 overflow-hidden relative">
        <Confetti />
        <RosePetals />

        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(30)].map((_, i) => (
            <Heart
              key={i}
              className="absolute text-red-300 animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${3 + Math.random() * 2}s`,
                opacity: 0.4 + Math.random() * 0.4,
                fontSize: `${20 + Math.random() * 40}px`
              }}
              fill="currentColor"
            />
          ))}
        </div>

        <div className="text-center z-10 animate-scale-in">
          <div className="mb-12 relative">
            <div className="absolute inset-0 animate-pulse opacity-50">
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-300 via-pink-300 to-yellow-300 blur-3xl rounded-full"></div>
            </div>
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgLqaucLwkq4x5RUisxYu54oLCXfL-LRcWSA&s"
              alt="Teddy Bear Couple"
              className="w-72 h-72 object-cover rounded-full mx-auto shadow-2xl border-8 border-white relative z-10 animate-gentle-bounce"
            />
            <Sparkles className="absolute top-8 right-16 text-yellow-300 animate-pulse" size={50} fill="currentColor" />
            <Sparkles className="absolute bottom-8 left-16 text-yellow-300 animate-pulse" size={50} fill="currentColor" style={{ animationDelay: '0.5s' }} />
            <Heart className="absolute -top-6 -left-6 text-white animate-bounce" size={50} fill="currentColor" />
            <Heart className="absolute -bottom-6 -right-6 text-white animate-bounce" size={50} fill="currentColor" style={{ animationDelay: '0.3s' }} />
          </div>

          <h1 className="text-7xl font-bold text-white mb-2 drop-shadow-2xl animate-fade-in font-serif">
            I Love You!
          </h1>
          <p className="text-5xl text-white mb-8 font-semibold drop-shadow-lg font-serif">
            You've made me the happiest!
          </p>
          <p className="text-2xl text-white/90 drop-shadow-md mb-10 font-light">
            Let's make every moment count together
          </p>

          <div className="mt-12 flex gap-6 justify-center flex-wrap">
            {[...Array(5)].map((_, i) => (
              <Heart
                key={i}
                className="text-white animate-bounce"
                size={50}
                fill="currentColor"
                style={{ animationDelay: `${i * 0.1}s` }}
              />
            ))}
          </div>

          <button
            onClick={() => setMusicPlaying(!musicPlaying)}
            className="mt-12 bg-white/20 backdrop-blur-md border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white/30 transition-all duration-300 flex items-center gap-2 mx-auto"
          >
            <Music size={20} />
            {musicPlaying ? "Shhh..." : "Play Music"}
          </button>

          {accepted && musicPlaying && (
            <iframe
              key="valentine-music-player"
              width="1"
              height="1"
              src="https://www.youtube.com/embed/GIpPSFkAWxs?autoplay=1&loop=1&playlist=GIpPSFkAWxs&mute=0&controls=0&enablejsapi=1&rel=0"
              title="Valentine Music"
              allow="autoplay; encrypted-media; accelerometer; gyroscope; picture-in-picture"
              allowFullScreen
              style={{ position: 'absolute', top: '-9999px', left: '-9999px', border: 'none' }}
            />
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-100 via-pink-100 to-red-100 flex items-center justify-center p-4 relative overflow-hidden">
      <RosePetals />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <Heart
            key={i}
            className="absolute text-rose-300 animate-float-slow"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 3}s`,
              opacity: 0.2 + Math.random() * 0.2,
              fontSize: `${15 + Math.random() * 25}px`
            }}
            fill="currentColor"
          />
        ))}
      </div>

      <div ref={cardContainerRef} className="max-w-3xl w-full bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-8 md:p-16 text-center relative z-10 border-2 border-pink-200 hover:shadow-3xl transition-all duration-500 transform hover:scale-102 overflow-hidden">
        <div className="mb-8 relative">
          <div className="absolute inset-0 -z-10">
            <div className="absolute inset-0 bg-gradient-to-br from-pink-200 to-rose-200 blur-2xl opacity-60 rounded-full animate-pulse"></div>
          </div>
          <img
            src="https://i.pinimg.com/236x/28/36/e6/2836e63f519e4d18f3be8d1ba44963a8.jpg"
            alt="Teddy Bear Couple"
            className="w-56 h-56 object-cover rounded-full mx-auto shadow-2xl border-8 border-gradient-to-r from-pink-400 to-rose-400 animate-gentle-bounce"
          />
          <div className="absolute -top-4 -right-2 bg-gradient-to-br from-red-500 to-pink-500 text-white rounded-full p-4 animate-pulse shadow-lg">
            <Heart size={40} fill="currentColor" />
          </div>
          <div className="absolute -bottom-2 -left-2 bg-gradient-to-br from-pink-500 to-rose-500 text-white rounded-full p-3 animate-bounce">
            <Sparkles size={32} fill="currentColor" />
          </div>
        </div>

        <div className="space-y-3 mb-8">
          <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-red-600 via-pink-600 to-rose-600 bg-clip-text text-transparent mb-4 animate-fade-in font-serif">
            Akanksha baby,
          </h1>

          <h2 className="text-4xl md:text-6xl font-bold text-red-600 animate-fade-in font-serif" style={{ animationDelay: '0.2s' }}>
            Will You Be
          </h2>

          <h3 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent animate-fade-in font-serif" style={{ animationDelay: '0.4s' }}>
            My Valentine?
          </h3>
        </div>

        <p className="text-xl md:text-2xl text-gray-700 mb-4 animate-fade-in-delay leading-relaxed">
          Every moment with you feels like a dream come true.
        </p>

        <p className="text-lg text-gray-600 mb-12 animate-fade-in-delay font-light" style={{ animationDelay: '0.4s' }}>
          I promise to love you, cherish you, and make every day magical. 💕
        </p>

        <div ref={buttonContainerRef} className="relative mb-8" style={{ minHeight: '100px', width: '100%', position: 'relative' }}>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center relative z-10">
            <button
              onClick={handleYesClick}
              style={{ transform: `scale(${yesButtonScale})` }}
              className="bg-gradient-to-r from-red-500 via-pink-500 to-rose-500 text-white px-12 py-5 rounded-full text-2xl font-bold shadow-xl hover:shadow-2xl hover:scale-110 transition-all duration-300 transform hover:rotate-3 relative group"
            >
              <span className="relative z-10">Yes! 💖</span>
              <div className="absolute inset-0 bg-gradient-to-r from-red-600 via-pink-600 to-rose-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur"></div>
            </button>

            <button
              onMouseEnter={handleNoHover}
              className="bg-gradient-to-r from-gray-400 to-gray-500 text-gray-800 px-12 py-5 rounded-full text-2xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 whitespace-nowrap"
              style={{
                position: noButtonPosition.top > 0 ? 'absolute' : 'relative',
                top: noButtonPosition.top > 0 ? `${noButtonPosition.top}px` : 'auto',
                left: noButtonPosition.left > 0 ? `${noButtonPosition.left}px` : 'auto',
                zIndex: 20
              }}
            >
              {noButtonText}
            </button>
          </div>
        </div>

        <div className="relative min-h-[60px] flex items-center justify-center">
          {noHoverCount > 0 && (
            <div className="text-center animate-fade-in">
              {noHoverCount <= 3 && (
                <p className="text-pink-600 font-semibold text-lg">
                  You're so cute trying to escape! 😊
                </p>
              )}
              {noHoverCount > 3 && noHoverCount <= 6 && (
                <p className="text-rose-600 font-semibold text-lg animate-bounce">
                  Come on, you know the answer! 💗
                </p>
              )}
              {noHoverCount > 6 && (
                <p className="text-red-600 font-bold text-lg">
                  Just say YES already! I promise it'll be worth it! 🥺
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
