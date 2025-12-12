'use client';

export default function RoboticsSection() {
  return (
    <section className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-lg shadow-xl p-8 border-4 border-blue-800 text-white">
      <h2 className="text-4xl font-bold mb-4">🤖 Dante's Robotics Corner</h2>
      <p className="text-xl mb-6 italic opacity-90">
        Where engineering meets innovation, and robots meet their maker (literally).
      </p>
      
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border-2 border-blue-400">
          <h3 className="text-2xl font-bold mb-3">Mechanical Minions</h3>
          <p className="mb-4 opacity-90">
            Dante's collection of robots, each one more sophisticated than the last. 
            From embedded systems to autonomous agents, these mechanical marvels represent 
            years of dedication to robotics.
          </p>
          <div className="bg-black/20 rounded p-3 text-sm italic">
            "Warning: Robots may steal your cake." — Safety Guidelines
          </div>
        </div>
        
        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border-2 border-blue-400">
          <h3 className="text-2xl font-bold mb-3">Engineering Excellence</h3>
          <p className="mb-4 opacity-90">
            Turning ideas into reality, one circuit at a time. Dante's work in embedded 
            systems and robotics showcases the perfect blend of creativity and technical skill.
          </p>
          <div className="bg-black/20 rounded p-3 text-sm italic">
            "Behold the 'Gadget 3000' – Turning Coffee into Code since 2023."
          </div>
        </div>
      </div>
      
      <div className="mt-6 bg-black/30 rounded-lg p-4 text-center">
        <p className="text-sm italic opacity-75">
          [Narrator]: Each robot tells a story. Most of them are about how Dante 
          stayed up too late debugging. But they work now. Mostly.
        </p>
      </div>
    </section>
  );
}
