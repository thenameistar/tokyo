import { useState } from 'react';

export default function TokyoItinerary() {
  const [started, setStarted] = useState(false);
  const [selectedDay, setSelectedDay] = useState(1);
  const [selectedStop, setSelectedStop] = useState(0);
  const isNeon = true;
  const [chaos, setChaos] = useState(60);

  const days = [
    {
      day: 1,
      title: 'Arrival + Vintage + Clubs',
      vibe: ['Food', 'Vintage', 'Bars', 'Nightlife'],
      color: 'from-pink-200 to-rose-100',
      plan: [
        {
          time: '12–2 PM',
          text: 'Arrive + check in at Shinjuku',
          cards: [
            { title: 'Airbnb Base', text: 'Tomihisa-cho, Shinjuku-ku — near Shinjuku Gyoen and Shinjuku-sanchome.' },
            { title: 'First Move', text: 'Drop bags, freshen up, get Suica/PASMO ready, and grab a drink from 7-Eleven or FamilyMart.' },
            { title: 'Nearby Walk', text: 'Shinjuku Gyoen area is calm and good for a first Tokyo walk.' },
          ],
        },
        {
          time: '2–3:30 PM',
          text: 'Eat',
          cards: [
            { title: 'Sushi', text: 'Kakida or a nearby sushi spot if you want the saved free-refill sushi vibe.' },
            { title: 'Ramen', text: 'Easy first meal around Shinjuku. Good if you want something quick before shopping.' },
            { title: 'Yakiniku', text: 'Best if you want a proper sit-down meal before nightlife.' },
          ],
        },
        {
          time: '3:30–8 PM',
          text: 'Shopping',
          cards: [
            { title: 'Shimokitazawa Vintage', text: 'KINJI Used Clothing, 2nd STREET Shimokitazawa, NuiR Vintage, cafés, and photo streets.' },
            { title: 'Local Shinjuku Malls', text: 'LUMINE EST, LUMINE 1/2, Shinjuku Marui, Takashimaya, and SUBNADE.' },
            { title: 'Shinjuku Vintage', text: 'kindal Shinjuku, 2nd Street Shinjuku, BRING, ALLU, Brand Jungle Vintage.' },
            { title: 'Street Areas', text: 'East Shinjuku streets, Kabukicho side streets, Omoide Yokocho, Shinjuku-sanchome backstreets.' },
          ],
        },
        {
          time: '8–10:30 PM',
          text: 'Bars',
          cards: [
            { title: 'Golden Gai', text: 'Tiny bars, neon alleys, cinematic first-night Tokyo energy.' },
            { title: 'Vows Bar', text: 'Saved bar option for a more themed night.' },
            { title: 'Bar Psy', text: 'Another saved option for a moodier Tokyo drink stop.' },
            { title: 'Omoide Yokocho', text: 'Good for drinks, yakitori, smoke, lanterns, and photos.' },
          ],
        },
        {
          time: '11 PM–Late',
          text: 'Club',
          cards: [
            { title: 'ZEROTOKYO', text: 'Closest big choice. Cyberpunk production inside Kabukicho Tower, around 10–15 mins away.' },
            { title: 'WARP Shinjuku', text: 'Tourist-friendly, EDM/hip-hop, easy first Tokyo club.' },
            { title: 'T2 Shinjuku', text: 'Lively party crowd and central Shinjuku location.' },
            { title: 'THE PINK TOKYO', text: 'Closer to Shinjuku-sanchome and more intimate than the mega clubs.' },
            { title: 'BAIA / SEL OCTAGON', text: 'Slightly further by train/taxi for a stylish Shibuya or upscale Roppongi option.' },
          ],
        },
      ],
    },
    {
      day: 2,
      title: 'Harajuku + Shibuya',
      vibe: ['Shopping', 'Shrine', 'Streetwear', 'Photos'],
      color: 'from-fuchsia-200 to-pink-100',
      plan: [
        {
          time: 'Morning',
          text: 'Meiji Jingu + Harajuku',
          cards: [
            { title: 'Meiji Jingu', text: 'Peaceful shrine forest walk before the shopping crowds.' },
            { title: 'Takeshita Street', text: 'Snacks, fashion, chaos, and classic Harajuku energy.' },
            { title: 'Photo Idea', text: 'Soft shrine morning photos, then contrast with streetwear shots.' },
          ],
        },
        {
          time: 'Afternoon',
          text: 'Streetwear shopping',
          cards: [
            { title: 'Cat Street', text: 'Best walkable fashion area between Harajuku and Shibuya.' },
            { title: 'Stores', text: 'BEAMS, BAPE, Supreme, Human Made, A.P.C., 9090, CONZ.' },
            { title: 'Shibuya PARCO', text: 'Nintendo, Pokémon, fashion, rooftop, and food options.' },
          ],
        },
        {
          time: 'Evening',
          text: 'Shibuya night',
          cards: [
            { title: 'Shibuya Crossing', text: 'Classic Tokyo night moment.' },
            { title: 'Dinner', text: 'Sushi, ramen, izakaya, or whatever looks busy and local.' },
            { title: 'Nightlife', text: 'ATOM, BAIA, Ce La Vi, or skyline views if you want a lighter night.' },
            { title: 'Club Option', text: 'Go out in Shibuya for ATOM TOKYO, BAIA, or Ce La Vi after shopping and dinner.' },
          ],
        },
      ],
    },
    {
      day: 3,
      title: 'Old Tokyo + Anime + Ginza',
      vibe: ['Temple', 'Anime', 'Arcades', 'Sushi'],
      color: 'from-rose-200 to-orange-100',
      plan: [
        {
          time: 'Morning',
          text: 'Asakusa',
          cards: [
            { title: 'Sensō-ji', text: 'Temple, lantern gate, incense, and classic old Tokyo atmosphere.' },
            { title: 'Nakamise Street', text: 'Street snacks, souvenirs, matcha, melon pan.' },
            { title: 'Photo Spot', text: 'Temple streets with Tokyo Skytree in the background.' },
          ],
        },
        {
          time: 'Afternoon',
          text: 'Akihabara',
          cards: [
            { title: 'Arcades', text: 'Rhythm games, claw machines, and neon game floors.' },
            { title: 'Anime Stores', text: 'Figures, manga, collectibles, and themed shops.' },
            { title: 'Themed Cafés', text: 'Maid cafés or character cafés if you want something touristy/funny.' },
          ],
        },
        {
          time: 'Evening',
          text: 'Ginza',
          cards: [
            { title: 'Art Aquarium Museum', text: 'Aesthetic indoor stop in Ginza.' },
            { title: 'Ginza Walk', text: 'Luxury streets, Ginza Six, polished city-night vibe.' },
            { title: 'Dinner', text: 'Sushi, omakase, or a nicer final stop for the east-side day.' },
          ],
        },
      ],
    },
    {
      day: 4,
      title: 'Odaiba + TeamLab',
      vibe: ['Futuristic', 'Art', 'Views', 'Night Views'],
      color: 'from-sky-200 to-pink-100',
      plan: [
        {
          time: 'Morning',
          text: 'teamLab',
          cards: [
            { title: 'teamLab Planets', text: 'Book ahead. Go earlier for fewer crowds and better photos.' },
            { title: 'Outfit Tip', text: 'Wear something easy for mirrored/water rooms.' },
            { title: 'Photo Idea', text: 'Dreamy reflective shots and soft futuristic visuals.' },
          ],
        },
        {
          time: 'Afternoon',
          text: 'Odaiba',
          cards: [
            { title: 'DiverCity Gundam', text: 'Giant Gundam statue and shopping.' },
            { title: 'Aqua City', text: 'Food, shops, and bay views.' },
            { title: 'Odaiba Seaside Park', text: 'Waterfront walking and skyline photos.' },
          ],
        },
        {
          time: 'Evening',
          text: 'Bay views',
          cards: [
            { title: 'Rainbow Bridge', text: 'Best for night skyline and night photography.' },
            { title: 'Dinner', text: 'Stay around the bay for a calmer scenic night.' },
            { title: 'Daikoku Car Meet Tour', text: 'Late-night JDM car meet tour for skyline shots, rare builds, and Tokyo car culture.' },
            { title: 'Optional Club', text: 'Head back to Shinjuku for WARP or ZEROTOKYO if energy is high.' },
          ],
        },
      ],
    },
    {
      day: 5,
      title: 'Kichijoji or Fuji Option',
      vibe: ['Chill', 'Nature', 'Thrifting', 'Fuji'],
      color: 'from-emerald-100 to-pink-100',
      plan: [
        {
          time: 'Option A',
          text: 'Kichijoji',
          cards: [
            { title: 'Inokashira Park', text: 'Relaxed nature walk and calmer local Tokyo energy.' },
            { title: 'Cafés', text: 'Good for a slower final day.' },
            { title: 'Shopping', text: 'Local fashion, vintage finds, and cute side streets.' },
          ],
        },
        {
          time: 'Thrift Mission',
          text: 'Saitama',
          cards: [
            { title: 'Route', text: 'Take Takasaki Line from Tokyo Station to Miyahara.' },
            { title: 'Super 2nd Street', text: 'Big second-hand treasure hunt stop.' },
            { title: 'BOOKOFF Super Bazaar', text: 'Books, clothes, games, figures, and random finds.' },
          ],
        },
        {
          time: 'Option B',
          text: 'Mount Fuji',
          cards: [
            { title: 'Lake Kawaguchi', text: 'Classic Fuji view day trip.' },
            { title: 'Oshino Hakkai', text: 'Traditional village/water spring stop.' },
            { title: 'Onsen', text: 'Perfect if you want a relaxing final day trip.' },
          ],
        },
      ],
    },
  ];

  const selected = days.find((d) => d.day === selectedDay);
  const selectedStopData = selected.plan[selectedStop] || selected.plan[0];

  const getRecommendations = () => {
    if (chaos < 30) {
      return {
        level: 'Chill Mode',
        emoji: '🍵',
        places: ['Shinjuku Gyoen', 'Kichijoji cafés', 'Inokashira Park', 'Ginza Art Aquarium'],
        activities: ['slow breakfast', 'photo walk', 'stationery shopping', 'quiet ramen dinner'],
      };
    }
    if (chaos < 70) {
      return {
        level: 'Balanced Tokyo',
        emoji: '🌸',
        places: ['Shimokitazawa', 'Harajuku', 'Golden Gai', 'Akihabara'],
        activities: ['vintage shopping', 'arcades', 'street snacks', 'bar hopping'],
      };
    }
    return {
      level: 'Chaotic Night',
      emoji: '🌃',
      places: ['ZEROTOKYO', 'WARP Shinjuku', 'T2 Shinjuku', 'BAIA', 'SEL OCTAGON'],
      activities: ['club until late', 'neon photos', 'late-night ramen', 'Kabukicho walk'],
    };
  };

  const recs = getRecommendations();

  const chooseDay = (dayNumber) => {
    setSelectedDay(dayNumber);
    setSelectedStop(0);
  };

  if (!started) {
    return (
      <div className="min-h-screen bg-black text-white overflow-hidden grid place-items-center relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(236,72,153,0.35),_transparent_35%),linear-gradient(180deg,_rgba(15,23,42,0.2),_#000)]" />
        <div className="absolute inset-0 opacity-30 bg-[repeating-linear-gradient(0deg,_transparent_0px,_transparent_6px,_rgba(255,255,255,0.08)_7px)]" />

        {[...Array(18)].map((_, i) => (
          <div
            key={i}
            className="absolute h-1 w-24 bg-fuchsia-400/40 blur-sm"
            style={{ left: `${(i * 17) % 100}%`, top: `${(i * 29) % 100}%`, transform: `rotate(${i * 11}deg)` }}
          />
        ))}

        <div className="relative z-10 text-center px-6 max-w-4xl">
          <p className="text-pink-300 font-black tracking-[0.6em] mb-2 animate-pulse">2026</p>
          <div className="space-y-2">
            <h1 className="text-6xl md:text-8xl font-black tracking-tight drop-shadow-[0_0_30px_#f0f]">
              東京
            </h1>
            <h1 className="text-6xl md:text-8xl font-black tracking-tight drop-shadow-[0_0_30px_#f0f]">
              MAIN CHARACTER ARC
            </h1>
          </div>
          <p className="mt-5 text-xl md:text-2xl text-fuchsia-100 tracking-widest">
            TOKYO • JUNE 2 — JUNE 7
          </p>

          <button
            onClick={() => setStarted(true)}
            className="mt-12 rounded-full border-2 border-pink-400 bg-pink-500/20 px-12 py-5 text-2xl font-black tracking-widest text-pink-100 shadow-[0_0_30px_rgba(236,72,153,0.9)] hover:bg-pink-500 hover:scale-110 transition"
          >
            ★ PRESS START ★
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={isNeon ? 'min-h-screen bg-slate-950 text-white overflow-hidden' : 'min-h-screen bg-gradient-to-b from-pink-100 via-rose-50 to-white text-gray-800 overflow-hidden'}>
      <div className="fixed inset-0 pointer-events-none opacity-40">
        {[...Array(24)].map((_, i) => (
          <span
            key={i}
            className="absolute text-pink-300 animate-bounce"
            style={{ left: `${(i * 37) % 100}%`, top: `${(i * 19) % 100}%`, animationDelay: `${i * 0.2}s`, animationDuration: `${3 + (i % 5)}s` }}
          >
            🌸
          </span>
        ))}
      </div>

      <header className="relative z-10 px-6 py-12 text-center">

        <h1 className={isNeon ? 'text-6xl font-black tracking-tight text-fuchsia-300 drop-shadow-[0_0_20px_#f0f]' : 'text-6xl font-black tracking-tight text-pink-700 drop-shadow-sm'}>
          EXPERIENCE MAXXING GUIDE
        </h1>
        
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-6 pb-20 grid lg:grid-cols-[320px_1fr] gap-8">
        <aside className={isNeon ? 'rounded-3xl bg-slate-900 border border-fuchsia-500/40 shadow-2xl p-6 h-fit sticky top-6' : 'rounded-3xl bg-white/80 border border-pink-200 shadow-2xl p-6 h-fit sticky top-6'}>
          <h2 className="text-2xl font-black text-pink-500 mb-2">Tokyo Mood Meter</h2>
          <p className="text-sm opacity-75 mb-5">Slide it depending on your energy.</p>

          <div className="flex justify-between text-xs font-bold mb-2 opacity-80">
            <span>Chill</span>
            <span>Chaotic</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={chaos}
            onChange={(e) => setChaos(Number(e.target.value))}
            className="w-full accent-pink-500"
          />

          <div className={isNeon ? 'mt-6 rounded-2xl bg-slate-800 p-5 border border-fuchsia-500/30' : 'mt-6 rounded-2xl bg-pink-50 p-5 border border-pink-100'}>
            <div className="text-4xl mb-2">{recs.emoji}</div>
            <h3 className="text-xl font-black text-pink-500">{recs.level}</h3>

            <p className="mt-5 mb-2 font-bold">Places</p>
            <div className="grid gap-2">
              {recs.places.map((place) => (
                <button
                  key={place}
                  onClick={() => chooseDay(place.includes('Ginza') || place.includes('Akihabara') ? 3 : place.includes('Kichijoji') || place.includes('Inokashira') ? 5 : place.includes('Harajuku') ? 2 : 1)}
                  className={isNeon ? 'text-left rounded-xl bg-slate-700 px-3 py-2 hover:bg-pink-500 transition' : 'text-left rounded-xl bg-white px-3 py-2 hover:bg-pink-200 transition shadow-sm'}
                >
                  {place}
                </button>
              ))}
            </div>

            <p className="mt-5 mb-2 font-bold">Activities</p>
            <div className="flex flex-wrap gap-2">
              {recs.activities.map((activity) => (
                <span key={activity} className="rounded-full bg-pink-500/20 px-3 py-1 text-xs font-bold text-pink-500">
                  {activity}
                </span>
              ))}
            </div>
          </div>

          
        </aside>

        <div className="grid gap-8">
          <section className="grid md:grid-cols-2 xl:grid-cols-5 gap-4">
            {days.map((day) => (
              <button
                key={day.day}
                onClick={() => chooseDay(day.day)}
                className={`text-left rounded-3xl p-5 shadow-xl border transition hover:scale-[1.02] ${selectedDay === day.day ? 'ring-4 ring-pink-400' : ''} bg-gradient-to-br ${day.color}`}
              >
                <p className="text-sm font-black text-pink-700">DAY {day.day}</p>
                <h3 className="text-3xl font-black text-gray-900">Day {day.day}</h3>
                <div className="flex flex-wrap gap-2 mt-3">
                  {day.vibe.map((tag) => (
                    <span key={tag} className="rounded-full bg-white/80 px-2 py-1 text-[10px] font-bold text-pink-700 shadow-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              </button>
            ))}
          </section>

          <section className={isNeon ? 'rounded-3xl bg-slate-900 border border-fuchsia-500/40 shadow-2xl p-8' : 'rounded-3xl bg-white/75 border border-pink-200 shadow-2xl p-8'}>
            <h2 className="text-4xl font-black mb-8">{selected.title}</h2>

            <div className="relative grid gap-5">
              {selected.plan.map((stop, index) => (
                <button
                  key={`${stop.time}-${stop.text}`}
                  onClick={() => setSelectedStop(index)}
                  className="flex gap-5 items-start text-left group"
                >
                  <div className="flex flex-col items-center">
                    <div className={`h-8 w-8 rounded-full grid place-items-center shadow-lg transition ${selectedStop === index ? 'bg-pink-500 scale-125' : 'bg-pink-300 group-hover:bg-pink-400'}`} />
                    {index !== selected.plan.length - 1 && <div className="w-1 h-14 bg-pink-300 mt-2 rounded-full" />}
                  </div>
                  <div className={isNeon ? `flex-1 rounded-2xl p-5 border transition ${selectedStop === index ? 'bg-pink-500/20 border-pink-400' : 'bg-slate-800 border-fuchsia-500/30 group-hover:border-pink-400'}` : `flex-1 rounded-2xl p-5 border transition ${selectedStop === index ? 'bg-pink-100 border-pink-400 shadow-lg' : 'bg-pink-50 border-pink-100 group-hover:bg-pink-100'}`}>
                    <p className="font-black text-pink-500">{stop.time}</p>
                    <p className="mt-1">{stop.text}</p>
                  </div>
                </button>
              ))}
            </div>
          </section>

          <section className={isNeon ? 'rounded-3xl bg-slate-900 border border-fuchsia-500/40 shadow-2xl p-8' : 'rounded-3xl bg-white/75 border border-pink-200 shadow-2xl p-8'}>
            <p className="text-sm font-black text-pink-500 uppercase tracking-[0.3em]">Selected Stop</p>
            <h2 className="text-4xl font-black mt-2 mb-2">{selectedStopData.text}</h2>
            <p className="opacity-75 mb-8">{selectedStopData.time}</p>

            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
              {selectedStopData.cards.map((card) => (
                <div
                  key={card.title}
                  className={isNeon ? 'rounded-3xl bg-slate-800 p-6 border border-fuchsia-500/30 shadow-xl hover:border-pink-400 hover:scale-[1.02] transition' : 'rounded-3xl bg-gradient-to-br from-pink-50 to-white p-6 border border-pink-100 shadow-xl hover:shadow-2xl hover:scale-[1.02] transition'}
                >
                  <h3 className="text-2xl font-black text-pink-500 mb-3">{card.title}</h3>
                  <p className="opacity-85 leading-relaxed">{card.text}</p>
                </div>
              ))}
            </div>
          </section>

          </div>
      </main>
    </div>
  );
}
