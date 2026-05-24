export default function DreamsntLandingPage() {
  const socials = [
    {
      name: 'TikTok',
      link: 'https://www.tiktok.com/@dr3amsnt',
      icon: '🎵',
      description: 'Clip gaming, contenuti veloci e intrattenimento'
    },
    {
      name: 'Instagram',
      link: 'https://www.instagram.com/_lore.wav',
      icon: '📸',
      description: 'Stories, update e vibe Dreamsnt'
    },
    {
      name: 'Twitch',
      link: 'https://www.twitch.tv/dre4msnt',
      icon: '🟣',
      description: 'Live gaming, community e intrattenimento'
    },
    {
      name: 'YouTube',
      link: 'https://www.youtube.com/@Dr3aMsNT',
      icon: '▶️',
      description: 'Gameplay, challenge e contenuti gaming'
    },
    {
      name: 'Discord',
      link: 'https://discord.gg/ttYamccVD8',
      icon: '💬',
      description: 'Entra nella Dreamers House'
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden relative">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-zinc-950 to-purple-950 opacity-90" />

      <div className="absolute top-0 left-0 w-full h-full opacity-20">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-600 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-red-700 rounded-full blur-3xl" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center px-6 py-20">

        {/* Logo / Hero */}
        <div className="text-center mb-14 max-w-3xl">
          <h1 className="text-6xl md:text-8xl font-black tracking-widest bg-gradient-to-r from-white via-purple-400 to-red-500 text-transparent bg-clip-text drop-shadow-2xl">
            DREAMERS HOUSE
          </h1>

          <div className="mt-4 h-1 w-40 mx-auto bg-gradient-to-r from-purple-500 to-red-500 rounded-full" />

          <p className="mt-8 text-zinc-300 text-lg md:text-xl leading-relaxed px-2">
            Gaming, intrattenimento e caos digitale.
            <br />
            Benvenuto nella Dreamers House.
          </p>
        </div>

        {/* Social Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-5xl">
          {socials.map((social, index) => (
            <a
              key={index}
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-zinc-900/70 border border-zinc-800 hover:border-purple-500 transition-all duration-300 rounded-3xl p-6 backdrop-blur-xl hover:scale-[1.03] hover:shadow-2xl hover:shadow-purple-900/30"
            >
              <div className="flex items-center gap-5">
                <div className="text-4xl bg-black/40 p-4 rounded-2xl border border-zinc-700 group-hover:border-purple-500 transition-all">
                  {social.icon}
                </div>

                <div>
                  <h2 className="text-2xl font-bold tracking-wide group-hover:text-purple-400 transition-colors">
                    {social.name}
                  </h2>

                  <p className="text-zinc-400 mt-1 text-sm md:text-base">
                    {social.description}
                  </p>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-3 bg-zinc-900/70 border border-zinc-800 rounded-full px-6 py-3 backdrop-blur-xl">
            <span className="w-3 h-3 rounded-full bg-red-500 animate-pulse" />
            <p className="text-zinc-300 tracking-wide text-sm md:text-base">
              LIVE CONTENT • GAMING • ENTERTAINMENT
            </p>
          </div>

          <p className="mt-8 text-zinc-500 text-sm">
            © 2026 Dreamsnt — Dreamers House
          </p>
        </div>
      </div>
    </div>
  );
}
