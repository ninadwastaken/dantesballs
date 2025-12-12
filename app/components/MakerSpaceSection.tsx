'use client';

const projects = [
  {
    title: 'The Gadget 3000',
    description: 'Turning coffee into code since 2023. This legendary creation combines caffeine and circuitry in ways that shouldn\'t be possible.',
    status: 'Legendary',
    emoji: '☕'
  },
  {
    title: 'Embedded Systems Masterpiece',
    description: 'A work of art that blinks, beeps, and somehow manages to solve real-world problems. It\'s more impressive than it sounds.',
    status: 'Operational',
    emoji: '⚙️'
  },
  {
    title: 'MakerSpace Innovation',
    description: 'Projects born from the NYU MakerSpace, where ideas meet tools and Dante meets deadlines (usually late, but always impressive).',
    status: 'Ongoing',
    emoji: '🔧'
  },
];

export default function MakerSpaceSection() {
  return (
    <section className="bg-gradient-to-br from-orange-600 to-red-600 rounded-lg shadow-xl p-8 border-4 border-orange-800 text-white">
      <h2 className="text-4xl font-bold mb-4">🔨 NYU MakerSpace Projects</h2>
      <p className="text-xl mb-6 italic opacity-90">
        Where Dante conquers the MakerSpace, one circuit at a time.
      </p>
      
      <div className="space-y-6">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border-2 border-orange-400 hover:border-orange-300 transition-all"
          >
            <div className="flex items-start gap-4">
              <div className="text-5xl">{project.emoji}</div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-2xl font-bold">{project.title}</h3>
                  <span className="bg-green-500 text-black px-3 py-1 rounded-full text-sm font-bold">
                    {project.status}
                  </span>
                </div>
                <p className="opacity-90">{project.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-6 bg-black/30 rounded-lg p-4 text-center">
        <p className="text-sm italic opacity-75">
          [Narrator]: Each project is a testament to late nights, debugging sessions, 
          and the question "Why did this work?" that remains unanswered.
        </p>
      </div>
    </section>
  );
}
