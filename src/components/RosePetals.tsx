import { useEffect, useState } from 'react';

interface Petal {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  rotation: number;
  delay: number;
}

export default function RosePetals() {
  const [petals, setPetals] = useState<Petal[]>([]);

  useEffect(() => {
    const initialPetals: Petal[] = [];

    for (let i = 0; i < 15; i++) {
      initialPetals.push({
        id: i,
        x: Math.random() * window.innerWidth,
        y: -20,
        vx: (Math.random() - 0.5) * 2,
        vy: Math.random() * 1 + 0.5,
        rotation: Math.random() * 360,
        delay: Math.random() * 2
      });
    }

    setPetals(initialPetals);

    const interval = setInterval(() => {
      setPetals(prev => {
        return prev
          .map(petal => ({
            ...petal,
            x: petal.x + petal.vx,
            y: petal.y + petal.vy,
            rotation: petal.rotation + 3
          }))
          .filter(p => p.y < window.innerHeight)
          .concat(
            Math.random() > 0.9
              ? [{
                  id: Math.random(),
                  x: Math.random() * window.innerWidth,
                  y: -20,
                  vx: (Math.random() - 0.5) * 2,
                  vy: Math.random() * 1 + 0.5,
                  rotation: Math.random() * 360,
                  delay: 0
                }]
              : []
          );
      });
    }, 50);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {petals.map(petal => (
        <div
          key={petal.id}
          className="absolute text-red-400 opacity-60"
          style={{
            left: `${petal.x}px`,
            top: `${petal.y}px`,
            transform: `rotate(${petal.rotation}deg) scale(0.8)`,
            fontSize: '24px'
          }}
        >
          🌹
        </div>
      ))}
    </div>
  );
}
