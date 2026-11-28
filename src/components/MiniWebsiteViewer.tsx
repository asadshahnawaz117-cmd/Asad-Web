import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Clock,
  Dumbbell,
  Globe,
  HeartPulse,
  MapPin,
  Pause,
  Play,
  Radio,
  ShieldCheck,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { PROJECTS, ProjectItem } from '../data/projects';

interface MiniWebsiteViewerProps {
  siteId: string;
}

export function MiniWebsiteViewer({ siteId }: MiniWebsiteViewerProps) {
  const project = PROJECTS.find((p) => p.id === siteId);

  if (!project) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#070709] px-6 text-center text-[#F4F0E8]">
        <p className="font-mono-tech text-xs tracking-[0.2em] text-[#D4B475]">404 · SITE NOT FOUND</p>
        <h1 className="mt-3 font-serif-editorial text-4xl">Website preview unavailable</h1>
        <a
          href="./"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#F4F0E8] px-5 py-2.5 text-xs font-semibold text-[#070709]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Portfolio</span>
        </a>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {project.themeKind === 'asad' && <AsadStudioMiniSite project={project} />}
      {project.themeKind === 'nuright' && <NurightSalonMiniSite project={project} />}
      {project.themeKind === 'overite' && <OveriteTechMiniSite project={project} />}
      {project.themeKind === 'urock' && <UrockMediaMiniSite project={project} />}
      {project.themeKind === 'advantage' && <AdvantageCareMiniSite project={project} />}
      {project.themeKind === 'fitnova' && <FitNovaMiniSite project={project} />}
    </div>
  );
}

function AsadStudioMiniSite({ project }: { project: ProjectItem }) {
  const [selectedTier, setSelectedTier] = useState<'starter' | 'growth' | 'custom'>('growth');
  const [addMotion, setAddMotion] = useState(true);
  const price = (selectedTier === 'starter' ? 300 : selectedTier === 'growth' ? 650 : 1200) + (addMotion ? 200 : 0);

  return (
    <div className="min-h-screen bg-[#08090D] text-[#F4F0E8]">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#08090D]/95">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <div className="flex items-center gap-3">
            <a
              href="./"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 font-mono-tech text-[10px] text-[#D4B475] hover:bg-white/5"
            >
              <ArrowLeft className="h-3 w-3" />
              <span>PORTFOLIO</span>
            </a>
            <span className="font-sans-display text-sm font-bold">Asad Web Studio</span>
          </div>
          <nav className="hidden sm:flex items-center gap-6 text-xs text-[#A4A098]">
            <a href="#services" className="hover:text-white">Services</a>
            <a href="#pricing" className="hover:text-white">Estimate</a>
            <a
              href="https://wa.me/923290715117"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#D4B475] px-4 py-1.5 font-semibold text-[#070709]"
            >
              WhatsApp Me
            </a>
          </nav>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-5 py-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="font-mono-tech text-[11px] tracking-[0.2em] text-[#D4B475]">
            FULL-STACK WEB DEVELOPMENT STUDIO
          </p>
          <h1 className="mt-4 font-serif-editorial text-4xl sm:text-6xl leading-[1.03]">
            Websites Built to <span className="italic text-[#D4B475]">Convert Visitors</span> Into Clients.
          </h1>
          <p className="mt-5 max-w-xl text-sm sm:text-base leading-relaxed text-[#B4B0A8]">
            {project.description}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#pricing"
              className="inline-flex items-center gap-2 rounded-full bg-[#F4F0E8] px-6 py-3 text-xs font-semibold text-[#070709]"
            >
              <span>Calculate Project Cost</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="https://wa.me/923290715117"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#25D366]/50 bg-[#25D366]/10 px-6 py-3 text-xs font-semibold text-[#4ADE80]"
            >
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-[#D4B475]/35 bg-[#10121A]">
            <img
              src={project.imageUrl}
              alt={project.title}
              className="h-[380px] w-full object-cover object-top"
            />
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-6xl border-t border-white/10 px-5 py-14">
        <p className="font-mono-tech text-[11px] tracking-[0.18em] text-[#D4B475]">WHAT WE BUILD</p>
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {[
            { title: 'Business Landing Pages', desc: 'Fast mobile-first sites crafted to capture leads and WhatsApp inquiries.' },
            { title: 'E-Commerce Storefronts', desc: 'Product catalogs, smooth cart flows, and cash-on-delivery or card checkout.' },
            { title: 'Interactive 3D & SaaS', desc: 'Custom React dashboards, WebGL animations, and Supabase-powered portals.' },
          ].map((item) => (
            <div key={item.title} className="rounded-2xl border border-white/10 bg-[#0F1117] p-6">
              <Sparkles className="h-5 w-5 text-[#D4B475]" />
              <h2 className="mt-4 text-lg font-semibold">{item.title}</h2>
              <p className="mt-2 text-sm text-[#A4A098]">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="pricing" className="mx-auto max-w-6xl border-t border-white/10 px-5 py-14">
        <div className="rounded-2xl border border-[#D4B475]/35 bg-[#0E1016] p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="font-mono-tech text-[11px] tracking-[0.18em] text-[#D4B475]">QUICK PROJECT QUOTE</p>
              <h2 className="mt-2 font-serif-editorial text-3xl">Pick Your Package</h2>
              <div className="mt-5 grid grid-cols-3 gap-2">
                {(
                  [
                    { id: 'starter', label: 'Starter', sub: '$300' },
                    { id: 'growth', label: 'Business', sub: '$650' },
                    { id: 'custom', label: 'Web App', sub: '$1,200' },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setSelectedTier(t.id)}
                    className={`cursor-pointer rounded-xl border p-3 text-left ${
                      selectedTier === t.id ? 'border-[#D4B475] bg-[#D4B475]/15' : 'border-white/10 bg-white/5'
                    }`}
                  >
                    <p className="text-xs font-semibold">{t.label}</p>
                    <p className="mt-1 font-mono-tech text-xs text-[#D4B475]">{t.sub}</p>
                  </button>
                ))}
              </div>
              <label className="mt-4 flex cursor-pointer items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-xs">
                <span>Add 3D Motion &amp; Custom Animations (+$200)</span>
                <input
                  type="checkbox"
                  checked={addMotion}
                  onChange={(e) => setAddMotion(e.target.checked)}
                  className="h-4 w-4 accent-[#D4B475]"
                />
              </label>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#08090D] p-6">
              <p className="font-mono-tech text-[10px] text-[#8E8A82]">ESTIMATED PACKAGE</p>
              <p className="mt-2 font-sans-display text-4xl font-bold text-[#F4F0E8]">${price}</p>
              <p className="mt-2 text-xs text-[#A4A098]">Includes responsive design, deployment &amp; source code.</p>
              <a
                href={`https://wa.me/923290715117?text=${encodeURIComponent(`Hi Asad, I want the ${selectedTier} website package ($${price}).`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-xs font-bold text-[#070709]"
              >
                <span>Order on WhatsApp</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-6 text-center font-mono-tech text-[11px] text-[#78746C]">
        © 2026 Asad Web Studio · Built &amp; Deployed Live
      </footer>
    </div>
  );
}

function NurightSalonMiniSite({ project }: { project: ProjectItem }) {
  const [selectedService, setSelectedService] = useState('Bridal Glow Ritual');
  const [slot, setSlot] = useState('14:00');
  const [guestName, setGuestName] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  const treatments = [
    { name: 'Bridal Glow Ritual', price: '₦85,000', desc: 'Full bridal glam, skin prep & silk hair styling.' },
    { name: 'Silk Press & Hydration', price: '₦32,000', desc: 'Deep moisture steam ritual with keratin shine.' },
    { name: 'Botanical Facial Spa', price: '₦45,000', desc: 'Organic glow therapy for radiant, even skin tone.' },
    { name: 'Luxe Nail Artistry', price: '₦24,000', desc: 'Gel extensions, cuticle care & botanical hand scrub.' },
  ];

  return (
    <div className="min-h-screen bg-[#14100C] text-[#F7F3EA]">
      <header className="sticky top-0 z-30 border-b border-[#D4B475]/20 bg-[#14100C]/95">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <div className="flex items-center gap-3">
            <a
              href="./"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D4B475]/35 px-3 py-1 font-mono-tech text-[10px] text-[#D4B475]"
            >
              <ArrowLeft className="h-3 w-3" />
              <span>PORTFOLIO</span>
            </a>
            <span className="font-serif-editorial text-xl font-semibold">NURIGHT Parlour</span>
          </div>
          <a
            href="#book-salon"
            className="rounded-full bg-[#D4B475] px-4 py-1.5 text-xs font-semibold text-[#14100C]"
          >
            Book Appointment
          </a>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-5 py-14 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="font-mono-tech text-[11px] tracking-[0.2em] text-[#D4B475]">LAGOS BEAUTY &amp; SPA STUDIO</p>
          <h1 className="mt-4 font-serif-editorial text-4xl sm:text-6xl leading-[1.05]">
            Enhance Your <span className="italic text-[#E5C687]">Natural Radiance</span>
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#CEC7BA]">{project.description}</p>
          <div className="mt-6 flex items-center gap-6 font-mono-tech text-xs text-[#D4B475]">
            <span className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /> Victoria Island, Lagos</span>
            <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> 9 AM – 8 PM</span>
          </div>
        </div>
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-2xl border border-[#D4B475]/40">
            <img src={project.imageUrl} alt={project.title} className="h-[380px] w-full object-cover object-top" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl border-t border-white/10 px-5 py-12">
        <h2 className="font-serif-editorial text-3xl">Signature Treatments</h2>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {treatments.map((t) => (
            <button
              key={t.name}
              type="button"
              onClick={() => {
                setSelectedService(t.name);
                setConfirmed(false);
              }}
              className={`cursor-pointer rounded-2xl border p-5 text-left transition-colors ${
                selectedService === t.name
                  ? 'border-[#D4B475] bg-[#D4B475]/15'
                  : 'border-white/10 bg-white/5 hover:border-white/25'
              }`}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold">{t.name}</h3>
                <span className="font-mono-tech text-sm text-[#D4B475]">{t.price}</span>
              </div>
              <p className="mt-2 text-xs text-[#BEB7AA]">{t.desc}</p>
            </button>
          ))}
        </div>
      </section>

      <section id="book-salon" className="mx-auto max-w-6xl px-5 pb-16">
        <div className="rounded-2xl border border-[#D4B475]/35 bg-[#1D1711] p-6 sm:p-8">
          <h2 className="font-serif-editorial text-3xl">Reserve Your Slot</h2>
          <p className="mt-1 text-xs text-[#BEB7AA]">Selected Service: <strong className="text-[#D4B475]">{selectedService}</strong></p>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <input
              type="text"
              placeholder="Your Full Name"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              className="rounded-xl border border-white/15 bg-[#14100C] px-4 py-2.5 text-sm text-white outline-none focus:border-[#D4B475]"
            />
            <div className="flex items-center gap-2">
              {['11:00', '14:00', '16:30', '18:00'].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSlot(s)}
                  className={`flex-1 cursor-pointer rounded-xl border py-2.5 font-mono-tech text-xs ${
                    slot === s ? 'border-[#D4B475] bg-[#D4B475] font-bold text-[#14100C]' : 'border-white/15'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setConfirmed(true)}
              className="cursor-pointer rounded-xl bg-[#D4B475] px-5 py-2.5 text-xs font-bold text-[#14100C]"
            >
              Confirm Booking
            </button>
          </div>
          {confirmed && (
            <p className="mt-4 inline-flex items-center gap-2 text-xs text-[#E5C687]">
              <CheckCircle2 className="h-4 w-4" />
              Booked {selectedService} at {slot}{guestName ? ` for ${guestName}` : ''}!
            </p>
          )}
        </div>
      </section>
    </div>
  );
}

function OveriteTechMiniSite({ project }: { project: ProjectItem }) {
  const [region, setRegion] = useState<'lagos' | 'nairobi' | 'frankfurt'>('lagos');
  const nodes = {
    lagos: { label: 'Lagos Core', ping: '14ms', req: '42.8k/s' },
    nairobi: { label: 'Nairobi Edge', ping: '26ms', req: '31.4k/s' },
    frankfurt: { label: 'EU Relay', ping: '54ms', req: '58.1k/s' },
  };

  return (
    <div className="min-h-screen bg-[#070B14] text-[#F8FAFC]">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#070B14]/95">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <div className="flex items-center gap-3">
            <a
              href="./"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 font-mono-tech text-[10px] text-[#60A5FA]"
            >
              <ArrowLeft className="h-3 w-3" />
              <span>PORTFOLIO</span>
            </a>
            <span className="font-sans-display text-sm font-bold tracking-tight">OVERITE CLOUD</span>
          </div>
          <a href="#edge" className="rounded-full bg-[#60A5FA] px-4 py-1.5 text-xs font-bold text-[#070B14]">
            Live Network
          </a>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-5 py-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="font-mono-tech text-[11px] tracking-[0.2em] text-[#60A5FA]">INFRASTRUCTURE · EDGE NETWORK</p>
          <h1 className="mt-4 font-sans-display text-4xl sm:text-6xl font-bold leading-[1.03]">
            Africa&apos;s digital future should be <span className="text-[#60A5FA]">built here.</span>
          </h1>
          <p className="mt-5 max-w-xl text-sm sm:text-base text-[#94A3B8]">{project.description}</p>
          <div className="mt-7 grid grid-cols-3 gap-4 max-w-md">
            <div className="rounded-xl border border-white/10 bg-white/5 p-3">
              <p className="font-mono-tech text-xl font-bold text-[#60A5FA]">99.98%</p>
              <p className="text-[11px] text-[#94A3B8]">Uptime SLA</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-3">
              <p className="font-mono-tech text-xl font-bold text-white">14ms</p>
              <p className="text-[11px] text-[#94A3B8]">Local POP</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-3">
              <p className="font-mono-tech text-xl font-bold text-emerald-400">12 Regions</p>
              <p className="text-[11px] text-[#94A3B8]">Active Mesh</p>
            </div>
          </div>
        </div>
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-[#60A5FA]/35">
            <img src={project.imageUrl} alt={project.title} className="h-[380px] w-full object-cover object-top" />
          </div>
        </div>
      </section>

      <section id="edge" className="mx-auto max-w-6xl border-t border-white/10 px-5 py-14">
        <div className="rounded-2xl border border-[#60A5FA]/30 bg-[#0B1221] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Globe className="h-5 w-5 text-[#60A5FA]" />
              <h2 className="text-xl font-bold">Edge Node Telemetry</h2>
            </div>
            <div className="flex gap-2">
              {(['lagos', 'nairobi', 'frankfurt'] as const).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setRegion(key)}
                  className={`cursor-pointer rounded-full px-4 py-1.5 font-mono-tech text-xs capitalize ${
                    region === key ? 'bg-[#60A5FA] font-bold text-[#070B14]' : 'border border-white/15 text-[#94A3B8]'
                  }`}
                >
                  {key}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-white/10 bg-[#070B14] p-4">
              <p className="font-mono-tech text-[10px] text-[#64748B]">SELECTED REGION</p>
              <p className="mt-1 text-lg font-bold">{nodes[region].label}</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#070B14] p-4">
              <p className="font-mono-tech text-[10px] text-[#64748B]">ROUND-TRIP LATENCY</p>
              <p className="mt-1 font-mono-tech text-lg font-bold text-[#60A5FA]">{nodes[region].ping}</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#070B14] p-4">
              <p className="font-mono-tech text-[10px] text-[#64748B]">THROUGHPUT</p>
              <p className="mt-1 font-mono-tech text-lg font-bold text-emerald-400">{nodes[region].req}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function UrockMediaMiniSite({ project }: { project: ProjectItem }) {
  const [stationIdx, setStationIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);

  const stations = [
    { name: 'URock Rhythm 98.4', show: 'Afrobeats Sunset Mix', freqs: [220, 277.18, 329.63, 440] },
    { name: 'Youth Studio Lo-Fi', show: 'Midnight Code Beats', freqs: [196, 246.94, 293.66, 392] },
    { name: 'Pulse Synth FM', show: 'Weekend Drive Live', freqs: [261.63, 329.63, 392, 523.25] },
  ];

  const stopAudio = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (audioRef.current) {
      audioRef.current.close().catch(() => {});
      audioRef.current = null;
    }
  };

  useEffect(() => () => stopAudio(), []);

  const toggleStream = (idx = stationIdx) => {
    if (playing && idx === stationIdx) {
      stopAudio();
      setPlaying(false);
      return;
    }
    stopAudio();
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return;
    const ctx = new Ctx();
    audioRef.current = ctx;
    let step = 0;
    const notes = stations[idx].freqs;
    const playBeat = () => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.value = notes[step % notes.length];
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.36);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.38);
      step += 1;
    };
    playBeat();
    timerRef.current = window.setInterval(playBeat, 420);
    setPlaying(true);
  };

  return (
    <div className="min-h-screen bg-[#0D0C08] text-white">
      <header className="sticky top-0 z-30 border-b border-[#FACC15]/20 bg-[#0D0C08]/95">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <div className="flex items-center gap-3">
            <a
              href="./"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 font-mono-tech text-[10px] text-[#FACC15]"
            >
              <ArrowLeft className="h-3 w-3" />
              <span>PORTFOLIO</span>
            </a>
            <span className="font-sans-display text-sm font-bold tracking-wide">UROCK MEDIA</span>
          </div>
          <button
            type="button"
            onClick={() => toggleStream(stationIdx)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#FACC15] px-4 py-1.5 text-xs font-bold text-[#0D0C08]"
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>{playing ? 'Pause Stream' : 'Listen Live'}</span>
          </button>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-5 py-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="font-mono-tech text-[11px] tracking-[0.2em] text-[#FACC15]">RADIO · TV · DIGITAL MAGAZINE</p>
          <h1 className="mt-4 font-sans-display text-4xl sm:text-6xl font-bold leading-[1.03]">
            THE VOICE OF <span className="text-[#FACC15]">THE YOUTH IN RHYTHM.</span>
          </h1>
          <p className="mt-4 max-w-xl text-sm sm:text-base text-[#D4CFC5]">{project.description}</p>
        </div>
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-[#FACC15]/40">
            <img src={project.imageUrl} alt={project.title} className="h-[360px] w-full object-cover object-top" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl border-t border-white/10 px-5 py-12">
        <div className="flex items-center gap-2 text-[#FACC15]">
          <Volume2 className="h-5 w-5" />
          <h2 className="text-xl font-bold">Live Radio Channels</h2>
        </div>
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
          {stations.map((st, idx) => (
            <button
              key={st.name}
              type="button"
              onClick={() => {
                setStationIdx(idx);
                toggleStream(idx);
              }}
              className={`cursor-pointer rounded-2xl border p-5 text-left transition-colors ${
                stationIdx === idx ? 'border-[#FACC15] bg-[#FACC15]/15' : 'border-white/10 bg-white/5'
              }`}
            >
              <div className="flex items-center justify-between">
                <Radio className="h-4 w-4 text-[#FACC15]" />
                <span className="font-mono-tech text-[10px] text-[#FACC15]">
                  {stationIdx === idx && playing ? 'ON AIR' : 'PLAY'}
                </span>
              </div>
              <h3 className="mt-3 text-base font-bold">{st.name}</h3>
              <p className="mt-1 text-xs text-[#A4A098]">{st.show}</p>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

function AdvantageCareMiniSite({ project }: { project: ProjectItem }) {
  const [specialty, setSpecialty] = useState<'All' | 'Cardiology' | 'Pediatrics' | 'Orthopedics'>('All');
  const [bookedDoc, setBookedDoc] = useState<string | null>(null);

  const doctors = [
    { name: 'Dr. Elena Brooks, MD', spec: 'Cardiology', clinic: 'Dallas North', slot: 'Today · 3:30 PM' },
    { name: 'Dr. Marcus Patel, MD', spec: 'Pediatrics', clinic: 'Austin Central', slot: 'Tomorrow · 10:00 AM' },
    { name: 'Dr. Nadia Reed, DO', spec: 'Orthopedics', clinic: 'Houston West', slot: 'Today · 5:15 PM' },
  ];

  const list = specialty === 'All' ? doctors : doctors.filter((d) => d.spec === specialty);

  return (
    <div className="min-h-screen bg-[#06090F] text-[#F8FAFC]">
      <header className="sticky top-0 z-30 border-b border-emerald-500/20 bg-[#06090F]/95">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <div className="flex items-center gap-3">
            <a
              href="./"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 font-mono-tech text-[10px] text-emerald-400"
            >
              <ArrowLeft className="h-3 w-3" />
              <span>PORTFOLIO</span>
            </a>
            <span className="font-sans-display text-sm font-bold">Advantage Care Group</span>
          </div>
          <a href="#doctors" className="rounded-full bg-emerald-400 px-4 py-1.5 text-xs font-bold text-[#06090F]">
            Find a Doctor
          </a>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-5 py-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="font-mono-tech text-[11px] tracking-[0.2em] text-emerald-400">TEXAS HEALTHCARE NETWORK</p>
          <h1 className="mt-4 font-sans-display text-4xl sm:text-6xl font-bold leading-[1.03]">
            Excellence in Care, <span className="text-emerald-400">Your Advantage.</span>
          </h1>
          <p className="mt-4 max-w-xl text-sm sm:text-base text-[#94A3B8]">{project.description}</p>
          <div className="mt-6 flex flex-wrap gap-4 text-xs text-emerald-300">
            <span className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4" /> HIPAA Compliant Intake</span>
            <span className="flex items-center gap-1.5"><HeartPulse className="h-4 w-4" /> 14 Texas Counties</span>
          </div>
        </div>
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-emerald-400/35">
            <img src={project.imageUrl} alt={project.title} className="h-[360px] w-full object-cover" />
          </div>
        </div>
      </section>

      <section id="doctors" className="mx-auto max-w-6xl border-t border-white/10 px-5 py-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-2xl font-bold">Book a Specialist Visit</h2>
          <div className="flex flex-wrap gap-2">
            {(['All', 'Cardiology', 'Pediatrics', 'Orthopedics'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setSpecialty(tab)}
                className={`cursor-pointer rounded-full px-4 py-1.5 font-mono-tech text-xs ${
                  specialty === tab ? 'bg-emerald-400 font-bold text-[#06090F]' : 'border border-white/15 text-[#94A3B8]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {list.map((doc) => (
            <div key={doc.name} className="rounded-2xl border border-white/10 bg-[#0C121D] p-5">
              <p className="font-mono-tech text-[10px] text-emerald-400">{doc.spec}</p>
              <h3 className="mt-2 text-base font-bold">{doc.name}</h3>
              <p className="mt-1 text-xs text-[#94A3B8]">{doc.clinic}</p>
              <button
                type="button"
                onClick={() => setBookedDoc(doc.name)}
                className="mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-400/10 py-2 text-xs font-semibold text-emerald-300 hover:bg-emerald-400 hover:text-[#06090F]"
              >
                <Calendar className="h-3.5 w-3.5" />
                <span>{bookedDoc === doc.name ? 'Appointment Requested' : doc.slot}</span>
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function FitNovaMiniSite({ project }: { project: ProjectItem }) {
  const [weightKg, setWeightKg] = useState(74);
  const [goal, setGoal] = useState<'cut' | 'maintain' | 'bulk'>('maintain');

  const multiplier = goal === 'cut' ? 26 : goal === 'maintain' ? 31 : 36;
  const calories = Math.round(weightKg * multiplier);
  const protein = Math.round(weightKg * 2.1);
  const fats = Math.round((calories * 0.25) / 9);
  const carbs = Math.round((calories - protein * 4 - fats * 9) / 4);

  return (
    <div className="min-h-screen bg-[#110E0D] text-[#F8FAFC]">
      <header className="sticky top-0 z-30 border-b border-orange-500/20 bg-[#110E0D]/95">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <div className="flex items-center gap-3">
            <a
              href="./"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 font-mono-tech text-[10px] text-orange-400"
            >
              <ArrowLeft className="h-3 w-3" />
              <span>PORTFOLIO</span>
            </a>
            <span className="font-sans-display text-sm font-bold">FITNOVA</span>
          </div>
          <a href="#macros" className="rounded-full bg-orange-500 px-4 py-1.5 text-xs font-bold text-[#110E0D]">
            Macro Calculator
          </a>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-5 py-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="font-mono-tech text-[11px] tracking-[0.2em] text-orange-400">ATHLETIC PERFORMANCE SAAS</p>
          <h1 className="mt-4 font-sans-display text-4xl sm:text-6xl font-bold leading-[1.03]">
            Precision <span className="text-orange-500">Biometrics &amp; Split</span> Analytics.
          </h1>
          <p className="mt-4 max-w-xl text-sm sm:text-base text-[#B4B0A8]">{project.description}</p>
        </div>
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-orange-500/40">
            <img src={project.imageUrl} alt={project.title} className="h-[360px] w-full object-cover object-top" />
          </div>
        </div>
      </section>

      <section id="macros" className="mx-auto max-w-6xl border-t border-white/10 px-5 py-12">
        <div className="rounded-2xl border border-orange-500/35 bg-[#191311] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-orange-400">
              <Dumbbell className="h-5 w-5" />
              <h2 className="text-xl font-bold text-white">Daily Macro &amp; Calorie Planner</h2>
            </div>
            <div className="flex gap-2">
              {(
                [
                  { id: 'cut', label: 'Cut' },
                  { id: 'maintain', label: 'Recomp' },
                  { id: 'bulk', label: 'Lean Gain' },
                ] as const
              ).map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setGoal(g.id)}
                  className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold ${
                    goal === g.id ? 'bg-orange-500 text-[#110E0D]' : 'border border-white/15 text-[#CBD5E1]'
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <div className="flex items-center justify-between text-xs">
              <span>Current Body Weight</span>
              <span className="font-mono-tech font-bold text-orange-400">{weightKg} kg</span>
            </div>
            <input
              type="range"
              min={45}
              max={125}
              value={weightKg}
              onChange={(e) => setWeightKg(Number(e.target.value))}
              className="mt-2 w-full accent-orange-500"
            />
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 text-center">
            <div className="rounded-xl border border-white/10 bg-[#110E0D] p-4">
              <p className="font-mono-tech text-[10px] text-[#94A3B8]">CALORIES</p>
              <p className="mt-1 font-mono-tech text-2xl font-bold text-orange-400">{calories}</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#110E0D] p-4">
              <p className="font-mono-tech text-[10px] text-[#94A3B8]">PROTEIN</p>
              <p className="mt-1 font-mono-tech text-2xl font-bold">{protein}g</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#110E0D] p-4">
              <p className="font-mono-tech text-[10px] text-[#94A3B8]">CARBS</p>
              <p className="mt-1 font-mono-tech text-2xl font-bold">{carbs}g</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#110E0D] p-4">
              <p className="font-mono-tech text-[10px] text-[#94A3B8]">FATS</p>
              <p className="mt-1 font-mono-tech text-2xl font-bold">{fats}g</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
