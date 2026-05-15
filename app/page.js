'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { toast } from 'sonner'
import {
  Rocket, Sparkles, Cpu, Bot, Code2, Brain, ShieldCheck, CircuitBoard, Atom, Globe2, MapPin,
  GraduationCap, Trophy, Users, BookOpenCheck, PlayCircle, ArrowRight, Phone, Mail, MessageCircle,
  Instagram, Youtube, Facebook, Linkedin, CheckCircle2, Star, ChevronRight, Layers, Wifi, Award,
  FlaskConical, Lightbulb, Zap, Menu, X
} from 'lucide-react'

const IMAGES = {
  hero: 'https://images.unsplash.com/photo-1707948952408-f7aa2c51db1f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA4Mzl8MHwxfHNlYXJjaHwyfHxyb2JvdGljcyUyMEFJJTIwZWR1Y2F0aW9ufGVufDB8fHxibHVlfDE3Nzg4MTk3NjN8MA&ixlib=rb-4.1.0&q=85',
  kids: 'https://images.unsplash.com/photo-1712064136254-a86090d1110f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NTZ8MHwxfHNlYXJjaHwxfHxraWRzJTIwY29kaW5nfGVufDB8fHxibHVlfDE3Nzg4MTk3NjN8MA&ixlib=rb-4.1.0&q=85',
  kids2: 'https://images.unsplash.com/photo-1604320233280-75d54bc1c22e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NTZ8MHwxfHNlYXJjaHw0fHxraWRzJTIwY29kaW5nfGVufDB8fHxibHVlfDE3Nzg4MTk3NjN8MA&ixlib=rb-4.1.0&q=85',
  tech1: 'https://images.unsplash.com/photo-1655393001768-d946c97d6fd1?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzZ8MHwxfHNlYXJjaHwzfHxmdXR1cmlzdGljJTIwdGVjaG5vbG9neXxlbnwwfHx8Ymx1ZXwxNzc4ODE5NzYzfDA&ixlib=rb-4.1.0&q=85',
  tech2: 'https://images.unsplash.com/photo-1660165458059-57cfb6cc87e5?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzZ8MHwxfHNlYXJjaHw0fHxmdXR1cmlzdGljJTIwdGVjaG5vbG9neXxlbnwwfHx8Ymx1ZXwxNzc4ODE5NzYzfDA&ixlib=rb-4.1.0&q=85',
  tech3: 'https://images.unsplash.com/photo-1601132359864-c974e79890ac?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzZ8MHwxfHNlYXJjaHwyfHxmdXR1cmlzdGljJTIwdGVjaG5vbG9neXxlbnwwfHx8Ymx1ZXwxNzc4ODE5NzYzfDA&ixlib=rb-4.1.0&q=85',
  tech4: 'https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzZ8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwdGVjaG5vbG9neXxlbnwwfHx8Ymx1ZXwxNzc4ODE5NzYzfDA&ixlib=rb-4.1.0&q=85',
  lab1: 'https://images.pexels.com/photos/9784238/pexels-photo-9784238.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  lab2: 'https://images.pexels.com/photos/8566521/pexels-photo-8566521.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  robot: 'https://images.unsplash.com/photo-1607895232440-6ba075948c14?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1MTN8MHwxfHNlYXJjaHw0fHxBSSUyMHJvYm90fGVufDB8fHxibHVlfDE3Nzg4MTk3NzV8MA&ixlib=rb-4.1.0&q=85',
}

/* ---------- Reusable bits ---------- */

const Section = ({ id, children, className = '' }) => (
  <section id={id} className={`relative py-20 md:py-28 ${className}`}>{children}</section>
)

const Eyebrow = ({ children }) => (
  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass text-xs uppercase tracking-[0.25em] text-cyan-300/90">
    <Sparkles className="w-3.5 h-3.5" /> {children}
  </div>
)

const Counter = ({ to, suffix = '', duration = 1.8 }) => {
  const [val, setVal] = useState(0)
  const ref = useRef(null)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        const start = performance.now()
        const tick = (t) => {
          const p = Math.min(1, (t - start) / (duration * 1000))
          setVal(Math.floor(to * (1 - Math.pow(1 - p, 3))))
          if (p < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
        obs.disconnect()
      }
    }, { threshold: 0.4 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [to, duration])
  return <span ref={ref}>{val.toLocaleString()}{suffix}</span>
}

/* ---------- Navbar ---------- */

const Nav = () => {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  const links = [
    ['About', '#about'], ['Courses', '#courses'], ['Features', '#features'],
    ['Center', '#center'], ['Gallery', '#gallery'], ['Contact', '#admission'],
  ]
  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all ${scrolled ? 'py-2' : 'py-4'}`}>
      <div className={`container mx-auto px-4`}>
        <div className={`flex items-center justify-between rounded-2xl px-4 md:px-6 py-3 ${scrolled ? 'glass' : ''}`}>
          <a href="#top" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-amber-400 flex items-center justify-center glow-cyan">
              <Atom className="w-5 h-5 text-slate-900" />
              <div className="absolute inset-0 rounded-xl ring-1 ring-white/30" />
            </div>
            <div className="leading-tight">
              <div className="font-display font-bold text-lg tracking-wider">ISAI <span className="gold-text">ACADEMY</span></div>
              <div className="text-[10px] uppercase tracking-[0.25em] text-cyan-300/80">Intl. Supernova AI</div>
            </div>
          </a>
          <nav className="hidden lg:flex items-center gap-7">
            {links.map(([l, h]) => (
              <a key={l} href={h} className="text-sm text-slate-300 hover:text-cyan-300 transition-colors">{l}</a>
            ))}
          </nav>
          <div className="hidden lg:flex items-center gap-3">
            <a href="#admission"><Button size="sm" className="bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-900 font-semibold">Enroll Now <ArrowRight className="w-4 h-4 ml-1" /></Button></a>
          </div>
          <button onClick={() => setOpen(!open)} className="lg:hidden p-2 glass rounded-lg">
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
        <AnimatePresence>
          {open && (
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="lg:hidden mt-2 glass rounded-2xl p-4 flex flex-col gap-3">
              {links.map(([l, h]) => (
                <a key={l} href={h} onClick={() => setOpen(false)} className="text-sm text-slate-200 hover:text-cyan-300">{l}</a>
              ))}
              <a href="#admission" onClick={() => setOpen(false)}><Button size="sm" className="w-full bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-900 font-semibold">Enroll Now</Button></a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}

/* ---------- Hero ---------- */

const Hero = () => {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -120])
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -60])

  return (
    <div ref={ref} id="top" className="relative min-h-screen overflow-hidden pt-28 md:pt-32">
      {/* background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid opacity-40" />
        <div className="absolute inset-0 radial-spotlight" />
        <div className="absolute -top-32 -left-32 w-[520px] h-[520px] rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute -bottom-32 -right-20 w-[520px] h-[520px] rounded-full bg-amber-500/20 blur-3xl" />
      </div>

      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <motion.div className="lg:col-span-7" style={{ y: y2 }}>
            <Eyebrow>Knowledge · Innovation · Excellence</Eyebrow>
            <h1 className="font-display mt-6 text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.05]">
              Empowering the <span className="neon-text">Future</span> with <br className="hidden md:block" />
              <span className="gold-text">AI, Coding & Robotics</span>
            </h1>
            <p className="mt-6 text-lg text-slate-300/90 max-w-2xl">
              Learn Coding, Robotics, Artificial Intelligence, Cybersecurity & Emerging Technologies — from Class 3 to UG & PG.
              An international AI institute, right here in Patna.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#admission"><Button size="lg" className="bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-900 font-semibold glow-cyan">Enroll Now <Rocket className="w-4 h-4 ml-2" /></Button></a>
              <a href="#courses"><Button size="lg" variant="outline" className="border-cyan-400/40 bg-white/5 hover:bg-cyan-400/10 text-white">Explore Courses</Button></a>
              <a href="#features"><Button size="lg" variant="outline" className="border-amber-400/40 bg-white/5 hover:bg-amber-400/10 text-white">Join Live Classes <PlayCircle className="w-4 h-4 ml-2" /></Button></a>
              <a href="#center"><Button size="lg" variant="ghost" className="hover:bg-white/5 text-white">Visit Offline Center <MapPin className="w-4 h-4 ml-2" /></Button></a>
            </div>

            {/* live counters */}
            <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl">
              {[
                { label: 'Students Trained', val: 4200, suffix: '+', icon: Users },
                { label: 'Courses', val: 24, suffix: '+', icon: BookOpenCheck },
                { label: 'Success Rate', val: 96, suffix: '%', icon: Trophy },
                { label: 'Mentors', val: 35, suffix: '+', icon: GraduationCap },
              ].map((s, i) => (
                <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  className="glass rounded-xl p-4">
                  <s.icon className="w-5 h-5 text-cyan-300 mb-2" />
                  <div className="font-display text-2xl font-bold"><Counter to={s.val} suffix={s.suffix} /></div>
                  <div className="text-xs text-slate-400 mt-1">{s.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Hero visual */}
          <motion.div className="lg:col-span-5 relative" style={{ y: y1 }}>
            <div className="relative aspect-square max-w-[520px] mx-auto">
              {/* main image */}
              <div className="absolute inset-0 rounded-[2rem] overflow-hidden glass glow-cyan">
                <img src={IMAGES.hero} alt="AI robotics" className="w-full h-full object-cover opacity-90" />
                <div className="absolute inset-0 bg-gradient-to-tr from-cyan-900/40 via-transparent to-amber-900/30" />
              </div>
              {/* floating cards */}
              <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity }}
                className="absolute -left-6 top-8 glass rounded-2xl p-3 w-44">
                <div className="flex items-center gap-2"><Bot className="w-4 h-4 text-cyan-300" /><span className="text-xs uppercase tracking-widest text-slate-300">Robotics</span></div>
                <div className="mt-1 font-display text-sm">Live Lab Session</div>
                <div className="mt-1 text-[10px] text-emerald-300 flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse-ring inline-block" /> LIVE NOW</div>
              </motion.div>
              <motion.div animate={{ y: [0, 12, 0] }} transition={{ duration: 6, repeat: Infinity }}
                className="absolute -right-4 bottom-12 glass rounded-2xl p-3 w-48">
                <div className="flex items-center gap-2"><Brain className="w-4 h-4 text-amber-300" /><span className="text-xs uppercase tracking-widest text-slate-300">AI / ML</span></div>
                <div className="mt-1 font-display text-sm">Deep Learning · Project</div>
                <div className="mt-1 text-[10px] text-slate-400">98% accuracy achieved</div>
              </motion.div>
              <motion.div animate={{ rotate: 360 }} transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-6 rounded-full border border-cyan-400/20" />
              <motion.div animate={{ rotate: -360 }} transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-14 rounded-full border border-amber-400/15" />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

/* ---------- About ---------- */

const About = () => (
  <Section id="about">
    <div className="container mx-auto px-4">
      <div className="grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5 relative">
          <div className="grid grid-cols-2 gap-4">
            <img src={IMAGES.kids} className="rounded-2xl h-56 w-full object-cover glow-cyan" />
            <img src={IMAGES.tech1} className="rounded-2xl h-56 w-full object-cover mt-8" />
            <img src={IMAGES.lab1} className="rounded-2xl h-56 w-full object-cover -mt-8" />
            <img src={IMAGES.tech2} className="rounded-2xl h-56 w-full object-cover glow-gold" />
          </div>
        </div>
        <div className="lg:col-span-7">
          <Eyebrow>About ISAI Academy</Eyebrow>
          <h2 className="font-display mt-4 text-3xl md:text-5xl font-bold">
            An <span className="neon-text">international-level</span> AI Academy<br /> built for the next generation.
          </h2>
          <p className="mt-5 text-slate-300/90 leading-relaxed">
            ISAI Academy delivers world-class education in Coding, Robotics, Artificial Intelligence, Machine Learning,
            Cybersecurity, PCB Design and emerging technologies. Our curriculum is <span className="text-amber-300">NEP 2020 aligned</span>,
            skill-based, and built around hands-on innovation and research.
          </p>
          <div className="mt-8 grid sm:grid-cols-2 gap-3">
            {[
              ['Online + Offline learning', Wifi],
              ['Live interactive classes', PlayCircle],
              ['Recorded lectures included', BookOpenCheck],
              ['Hands-on robotics lab', CircuitBoard],
              ['AI-powered learning ecosystem', Brain],
              ['Industry-oriented practical training', FlaskConical],
            ].map(([t, I]) => (
              <div key={t} className="glass rounded-xl p-3 flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-cyan-400/10 flex items-center justify-center text-cyan-300"><I className="w-4 h-4" /></div>
                <span className="text-sm text-slate-200">{t}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </Section>
)

/* ---------- Courses ---------- */

const PLANS = [
  {
    tag: 'Primary',
    range: 'Class 3 – 8',
    price: '₹1,499',
    period: '/ month',
    yearly: '₹14,999 /year',
    icon: Lightbulb,
    color: 'from-cyan-400 to-blue-500',
    items: ['Basic Coding', 'Robotics Fundamentals', 'AI Basics for Kids', 'Scratch Programming', 'STEM Activities', 'Live Classes', 'Recorded Sessions', 'Virtual Lab Access'],
    image: IMAGES.kids,
  },
  {
    tag: 'Secondary',
    range: 'Class 9 – 12',
    price: '₹2,499',
    period: '/ month',
    yearly: '₹24,999 /year',
    icon: Code2,
    color: 'from-amber-400 to-orange-500',
    items: ['Python Programming', 'Intermediate Robotics', 'Artificial Intelligence', 'Web Development', 'IoT Basics', 'Machine Learning Intro', 'Competitive Skill Dev', 'Project Mentorship'],
    image: IMAGES.tech3,
    popular: true,
  },
  {
    tag: 'Higher',
    range: 'UG & PG',
    price: '₹4,999',
    period: '/ month',
    yearly: '₹49,999 /year',
    icon: Brain,
    color: 'from-fuchsia-400 to-purple-600',
    items: ['Advanced AI & ML', 'Deep Learning', 'Cybersecurity', 'PCB Design', 'Robotics Automation', 'Full Stack Development', 'Research Projects', 'Internship + Startup Guidance'],
    image: IMAGES.tech2,
  },
]

const Courses = () => (
  <Section id="courses" className="bg-gradient-to-b from-transparent via-slate-950/40 to-transparent">
    <div className="container mx-auto px-4">
      <div className="text-center max-w-3xl mx-auto">
        <Eyebrow>Courses & Plans</Eyebrow>
        <h2 className="font-display mt-4 text-3xl md:text-5xl font-bold">Pick the <span className="gold-text">learning path</span> built for you</h2>
        <p className="mt-4 text-slate-300/90">From foundations to advanced research — three powerful tracks across all ages.</p>
      </div>

      <div className="mt-14 grid md:grid-cols-3 gap-6">
        {PLANS.map((p, i) => (
          <motion.div key={p.tag} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
            <Card className={`relative overflow-hidden bg-slate-950/60 border-white/10 p-6 ${p.popular ? 'ring-2 ring-amber-400/60 glow-gold' : 'hover:border-cyan-400/30'} transition-all group`}>
              {p.popular && (
                <div className="absolute top-4 right-4 z-10">
                  <Badge className="bg-amber-400 text-slate-900 font-semibold">Most Popular</Badge>
                </div>
              )}
              <div className="relative h-36 rounded-xl overflow-hidden mb-5">
                <img src={p.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className={`absolute inset-0 bg-gradient-to-tr ${p.color} opacity-40 mix-blend-overlay`} />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />
                <div className="absolute bottom-3 left-3 flex items-center gap-2">
                  <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${p.color} flex items-center justify-center`}>
                    <p.icon className="w-4 h-4 text-slate-900" />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.25em] text-cyan-300">{p.tag} Plan</div>
                    <div className="font-display font-bold">{p.range}</div>
                  </div>
                </div>
              </div>
              <div className="flex items-end gap-1">
                <span className="font-display text-4xl font-bold">{p.price}</span>
                <span className="text-slate-400 mb-1">{p.period}</span>
              </div>
              <div className="text-xs text-amber-300/90 mt-1">or {p.yearly}</div>
              <ul className="mt-5 space-y-2">
                {p.items.map((it) => (
                  <li key={it} className="flex items-start gap-2 text-sm text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-cyan-300 mt-0.5 shrink-0" /> {it}
                  </li>
                ))}
              </ul>
              <a href="#admission">
                <Button className={`mt-6 w-full bg-gradient-to-r ${p.color} text-slate-900 font-semibold hover:opacity-90`}>
                  Enroll in {p.tag} <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </a>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  </Section>
)

/* ---------- Features ---------- */

const FEATURES = [
  ['Live Interactive Classes', PlayCircle, 'Real-time online classrooms with two-way interaction.'],
  ['Recorded Video Lectures', BookOpenCheck, 'Revisit every concept on demand, anytime.'],
  ['Offline Smart Classrooms', Layers, 'Premium classrooms with smart boards & IoT.'],
  ['AI-Based Learning System', Brain, 'Adaptive learning paths powered by AI.'],
  ['Robotics Practical Labs', Bot, 'Build real robots — sensors, motors, microcontrollers.'],
  ['Assignments & Assessments', BookOpenCheck, 'Auto-graded weekly tests with insights.'],
  ['Certification Programs', Award, 'Industry-recognised certificates on completion.'],
  ['Internship Opportunities', Trophy, 'Real internships at AI & robotics partner firms.'],
  ['Industry Expert Mentorship', GraduationCap, '1:1 mentorship from working AI engineers.'],
  ['Student Community', Users, 'Hackathons, clubs, and global peer network.'],
  ['PCB Design Workshop', CircuitBoard, 'From schematic to fabrication of custom PCBs.'],
  ['Cybersecurity Track', ShieldCheck, 'Ethical hacking, network defence, CTF labs.'],
]

const Features = () => (
  <Section id="features">
    <div className="container mx-auto px-4">
      <div className="text-center max-w-3xl mx-auto">
        <Eyebrow>Learning Features</Eyebrow>
        <h2 className="font-display mt-4 text-3xl md:text-5xl font-bold">Everything a future <span className="neon-text">AI engineer</span> needs</h2>
      </div>
      <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {FEATURES.map(([t, I, d], i) => (
          <motion.div key={t} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 4) * 0.06 }}
            className="glass rounded-2xl p-5 hover:border-cyan-400/40 hover:-translate-y-1 transition-all group cursor-default">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-400/20 to-amber-400/20 border border-white/10 flex items-center justify-center group-hover:from-cyan-400/40 group-hover:to-amber-400/40 transition-all">
              <I className="w-5 h-5 text-cyan-300" />
            </div>
            <div className="mt-4 font-display font-bold">{t}</div>
            <div className="text-sm text-slate-400 mt-1">{d}</div>
          </motion.div>
        ))}
      </div>
    </div>
  </Section>
)

/* ---------- Offline Center ---------- */

const Center = () => (
  <Section id="center" className="bg-gradient-to-b from-transparent via-slate-950/40 to-transparent">
    <div className="container mx-auto px-4">
      <div className="grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 order-2 lg:order-1">
          <Eyebrow>Offline Center</Eyebrow>
          <h2 className="font-display mt-4 text-3xl md:text-5xl font-bold">
            Step into our <span className="gold-text">AI & Robotics Lab</span><br />in the heart of Patna
          </h2>
          <p className="mt-5 text-slate-300/90">
            Premium smart classrooms, hands-on robotics workbenches, PCB fabrication tools and live AI workstations —
            a futuristic learning environment for every age group.
          </p>
          <div className="mt-6 glass rounded-2xl p-5 flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-cyan-400/20 flex items-center justify-center text-cyan-300"><MapPin className="w-6 h-6" /></div>
            <div>
              <div className="font-display font-bold">ISAI Academy — Patna Campus</div>
              <div className="text-sm text-slate-300 mt-1">Kankarbagh, Patna, Bihar, India</div>
              <div className="mt-3 flex flex-wrap gap-2">
                <a href="https://maps.google.com/?q=Kankarbagh+Patna+Bihar" target="_blank" rel="noreferrer">
                  <Button size="sm" className="bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-900 font-semibold">Get Directions</Button>
                </a>
                <a href="#admission"><Button size="sm" variant="outline" className="border-amber-400/40 hover:bg-amber-400/10">Visit Center</Button></a>
              </div>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {[['Smart Boards', Layers], ['Robotics Lab', Bot], ['AI Workstations', Cpu]].map(([t, I]) => (
              <div key={t} className="glass rounded-xl p-3 text-center">
                <I className="w-5 h-5 text-cyan-300 mx-auto" />
                <div className="text-xs mt-2 text-slate-300">{t}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="lg:col-span-6 order-1 lg:order-2">
          <div className="relative rounded-3xl overflow-hidden glow-cyan">
            <iframe
              title="ISAI Academy Map"
              src="https://maps.google.com/maps?q=Kankarbagh%20Patna%20Bihar&t=&z=14&ie=UTF8&iwloc=&output=embed"
              className="w-full h-[420px] grayscale contrast-125 opacity-90"
              loading="lazy"
            />
            <div className="absolute inset-0 pointer-events-none ring-1 ring-cyan-400/20 rounded-3xl" />
          </div>
        </div>
      </div>
    </div>
  </Section>
)

/* ---------- Why choose us ---------- */

const WHY = [
  ['Future-ready Curriculum', 'Industry-aligned syllabus updated every quarter.', Rocket],
  ['International Standards', 'Global learning benchmarks & teaching methods.', Globe2],
  ['Practical-based Education', 'Project-first. Build, break, learn.', FlaskConical],
  ['AI & Robotics Specialization', 'Specialised tracks unavailable elsewhere.', Bot],
  ['Personalized Mentorship', '1:1 mentoring with industry experts.', Users],
  ['Affordable Pricing', 'Premium quality at student-friendly fees.', Zap],
  ['Career-oriented Learning', 'Internships, certifications, placements.', Trophy],
  ['Hybrid Learning Model', 'Online + offline + AI-assisted.', Wifi],
]

const Why = () => (
  <Section id="why">
    <div className="container mx-auto px-4">
      <div className="text-center max-w-3xl mx-auto">
        <Eyebrow>Why ISAI Academy</Eyebrow>
        <h2 className="font-display mt-4 text-3xl md:text-5xl font-bold">Why students <span className="gold-text">choose us</span></h2>
      </div>
      <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {WHY.map(([t, d, I], i) => (
          <motion.div key={t} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
            className="relative glass rounded-2xl p-5 hover:glow-cyan transition">
            <div className="absolute -top-3 -right-3 w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-amber-400 flex items-center justify-center text-slate-900 font-bold">
              {String(i + 1).padStart(2, '0')}
            </div>
            <I className="w-6 h-6 text-cyan-300" />
            <div className="mt-3 font-display font-bold">{t}</div>
            <div className="text-sm text-slate-400 mt-1">{d}</div>
          </motion.div>
        ))}
      </div>
    </div>
  </Section>
)

/* ---------- Testimonials ---------- */

const TESTIMONIALS = [
  { n: 'Aarav Sharma', r: 'Class 10 Student', t: 'I built my first robot and an AI chatbot in just 4 months at ISAI. The mentors actually code with you!', s: 5 },
  { n: 'Priya Kumari', r: 'Parent', t: 'My daughter went from Scratch to Python in one term. The hybrid model is excellent and affordable.', s: 5 },
  { n: 'Rahul Verma', r: 'B.Tech CSE, 2nd year', t: 'The Deep Learning + PCB design combo is unmatched in Patna. I landed an internship through them.', s: 5 },
  { n: 'Neha Singh', r: 'Class 12 Student', t: 'Live classes feel like a real classroom. Recorded sessions saved me before boards.', s: 5 },
  { n: 'Ananya Roy', r: 'Class 7 Student', t: 'I love the robotics lab! My team won the inter-school AI challenge!', s: 5 },
  { n: 'Mr. Singh', r: 'Parent', t: 'Affordable, futuristic and serious about results. Highly recommended in Bihar.', s: 5 },
]

const Testimonials = () => (
  <Section id="testimonials" className="bg-gradient-to-b from-transparent via-slate-950/40 to-transparent">
    <div className="container mx-auto px-4">
      <div className="text-center max-w-3xl mx-auto">
        <Eyebrow>Testimonials</Eyebrow>
        <h2 className="font-display mt-4 text-3xl md:text-5xl font-bold">Loved by <span className="neon-text">students & parents</span></h2>
      </div>
      <div className="mt-12 overflow-x-auto no-scrollbar">
        <div className="flex gap-5 min-w-max pb-4">
          {[...TESTIMONIALS, ...TESTIMONIALS].map((t, i) => (
            <Card key={i} className="w-[340px] shrink-0 bg-slate-950/60 border-white/10 p-6 hover:border-cyan-400/30">
              <div className="flex items-center gap-1 text-amber-300">
                {Array.from({ length: t.s }).map((_, j) => <Star key={j} className="w-4 h-4 fill-amber-300" />)}
              </div>
              <p className="mt-3 text-slate-200 text-sm leading-relaxed">"{t.t}"</p>
              <div className="mt-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-amber-400 flex items-center justify-center text-slate-900 font-bold">{t.n[0]}</div>
                <div>
                  <div className="font-display text-sm font-bold">{t.n}</div>
                  <div className="text-[11px] text-slate-400">{t.r}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  </Section>
)

/* ---------- Gallery ---------- */

const Gallery = () => {
  const items = [
    { src: IMAGES.lab1, label: 'Robotics Lab' },
    { src: IMAGES.kids2, label: 'Coding Class' },
    { src: IMAGES.tech4, label: 'AI Workshop' },
    { src: IMAGES.tech2, label: 'Seminars' },
    { src: IMAGES.lab2, label: 'Student Projects' },
    { src: IMAGES.robot, label: 'International Env.' },
    { src: IMAGES.tech1, label: 'Innovation Lab' },
    { src: IMAGES.kids, label: 'Junior Coders' },
  ]
  const [lightbox, setLightbox] = useState(null)
  return (
    <Section id="gallery">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto">
          <Eyebrow>Gallery</Eyebrow>
          <h2 className="font-display mt-4 text-3xl md:text-5xl font-bold">Glimpses of <span className="gold-text">our world</span></h2>
        </div>
        <div className="mt-12 columns-2 md:columns-3 lg:columns-4 gap-4 [column-fill:_balance]">
          {items.map((it, i) => (
            <button key={i} onClick={() => setLightbox(it)} className="mb-4 block w-full break-inside-avoid group relative rounded-2xl overflow-hidden">
              <img src={it.src} className={`w-full ${i % 3 === 0 ? 'h-64' : i % 3 === 1 ? 'h-48' : 'h-72'} object-cover transition-transform duration-700 group-hover:scale-110`} />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                <span className="text-sm font-display">{it.label}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
      <AnimatePresence>
        {lightbox && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 bg-black/80 z-[60] flex items-center justify-center p-6 backdrop-blur">
            <motion.img initial={{ scale: 0.9 }} animate={{ scale: 1 }} src={lightbox.src} className="max-w-5xl w-full rounded-2xl glow-cyan" />
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  )
}

/* ---------- Admission Form ---------- */

const Admission = () => {
  const [f, setF] = useState({ studentName: '', class: '', course: '', parentContact: '', email: '', city: '', mode: '', message: '' })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch('/api/admissions', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(f) })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Failed')
      toast.success('Application received! Our team will contact you within 24 hours.')
      setSuccess(true)
      setF({ studentName: '', class: '', course: '', parentContact: '', email: '', city: '', mode: '', message: '' })
    } catch (err) {
      toast.error(err.message)
    } finally { setLoading(false) }
  }

  return (
    <Section id="admission">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <Eyebrow>Admissions Open</Eyebrow>
            <h2 className="font-display mt-4 text-3xl md:text-5xl font-bold">Begin your <span className="neon-text">AI journey</span></h2>
            <p className="mt-4 text-slate-300/90">Fill the inquiry form, our admissions counsellor will call you within 24 hours.</p>
            <div className="mt-8 space-y-4">
              {[
                ['Call us', '+91 90000 00000', Phone, 'tel:+919000000000'],
                ['WhatsApp', 'Chat instantly', MessageCircle, 'https://wa.me/919000000000'],
                ['Email', 'admissions@isaiacademy.in', Mail, 'mailto:admissions@isaiacademy.in'],
                ['Visit', 'Kankarbagh, Patna, Bihar', MapPin, 'https://maps.google.com/?q=Kankarbagh+Patna'],
              ].map(([t, v, I, h]) => (
                <a key={t} href={h} target="_blank" rel="noreferrer" className="flex items-center gap-4 glass rounded-2xl p-4 hover:border-cyan-400/40 transition">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-400 to-amber-400 flex items-center justify-center text-slate-900"><I className="w-5 h-5" /></div>
                  <div>
                    <div className="text-xs uppercase tracking-widest text-slate-400">{t}</div>
                    <div className="font-display font-bold">{v}</div>
                  </div>
                  <ChevronRight className="w-4 h-4 ml-auto text-slate-500" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <Card className="bg-slate-950/60 border-white/10 p-6 md:p-8 glow-cyan">
              {success ? (
                <div className="text-center py-10">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-cyan-400 to-amber-400 flex items-center justify-center mx-auto"><CheckCircle2 className="w-10 h-10 text-slate-900" /></div>
                  <h3 className="font-display text-2xl mt-5">Application Submitted!</h3>
                  <p className="text-slate-300 mt-2">Welcome to ISAI Academy. Our team will contact you soon.</p>
                  <Button onClick={() => setSuccess(false)} className="mt-6 bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-900 font-semibold">Submit another</Button>
                </div>
              ) : (
                <form onSubmit={submit} className="grid sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <Label>Student Name *</Label>
                    <Input required value={f.studentName} onChange={(e) => setF({ ...f, studentName: e.target.value })} placeholder="Full name" className="bg-slate-900/60 border-white/10 mt-2" />
                  </div>
                  <div>
                    <Label>Class / Level *</Label>
                    <Select value={f.class} onValueChange={(v) => setF({ ...f, class: v })}>
                      <SelectTrigger className="bg-slate-900/60 border-white/10 mt-2"><SelectValue placeholder="Select class" /></SelectTrigger>
                      <SelectContent>
                        {['Class 3', 'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10', 'Class 11', 'Class 12', 'Undergraduate', 'Postgraduate'].map((c) => (
                          <SelectItem key={c} value={c}>{c}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Course Interested *</Label>
                    <Select value={f.course} onValueChange={(v) => setF({ ...f, course: v })}>
                      <SelectTrigger className="bg-slate-900/60 border-white/10 mt-2"><SelectValue placeholder="Choose track" /></SelectTrigger>
                      <SelectContent>
                        {['Primary Plan (Class 3-8)', 'Secondary Plan (Class 9-12)', 'Higher Plan (UG/PG)', 'Robotics Bootcamp', 'AI & ML Specialization', 'Cybersecurity', 'PCB Design', 'Full Stack Development'].map((c) => (
                          <SelectItem key={c} value={c}>{c}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Parent Contact *</Label>
                    <Input required value={f.parentContact} onChange={(e) => setF({ ...f, parentContact: e.target.value })} placeholder="+91 ..." className="bg-slate-900/60 border-white/10 mt-2" />
                  </div>
                  <div>
                    <Label>Email (optional)</Label>
                    <Input type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} placeholder="you@email.com" className="bg-slate-900/60 border-white/10 mt-2" />
                  </div>
                  <div>
                    <Label>City *</Label>
                    <Input required value={f.city} onChange={(e) => setF({ ...f, city: e.target.value })} placeholder="Patna" className="bg-slate-900/60 border-white/10 mt-2" />
                  </div>
                  <div>
                    <Label>Mode *</Label>
                    <Select value={f.mode} onValueChange={(v) => setF({ ...f, mode: v })}>
                      <SelectTrigger className="bg-slate-900/60 border-white/10 mt-2"><SelectValue placeholder="Online / Offline" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Online">Online</SelectItem>
                        <SelectItem value="Offline">Offline (Patna)</SelectItem>
                        <SelectItem value="Hybrid">Hybrid</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="sm:col-span-2">
                    <Label>Anything else?</Label>
                    <Textarea value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} placeholder="Goals, prior experience, schedule preference..." className="bg-slate-900/60 border-white/10 mt-2 min-h-[90px]" />
                  </div>
                  <div className="sm:col-span-2">
                    <Button disabled={loading} type="submit" size="lg" className="w-full bg-gradient-to-r from-cyan-400 to-amber-400 text-slate-900 font-bold glow-cyan">
                      {loading ? 'Submitting...' : 'Submit Application'} <Rocket className="w-4 h-4 ml-2" />
                    </Button>
                    <p className="text-[11px] text-slate-500 text-center mt-3">By submitting you agree to be contacted by ISAI Academy.</p>
                  </div>
                </form>
              )}
            </Card>
          </div>
        </div>
      </div>
    </Section>
  )
}

/* ---------- Footer ---------- */

const Footer = () => {
  const [email, setEmail] = useState('')
  const sub = async (e) => {
    e.preventDefault()
    try {
      const r = await fetch('/api/newsletter', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email }) })
      if (!r.ok) throw new Error('failed')
      toast.success('Subscribed!')
      setEmail('')
    } catch { toast.error('Try again') }
  }
  return (
    <footer className="relative pt-20 pb-8 border-t border-white/5">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-400 to-amber-400 flex items-center justify-center"><Atom className="w-6 h-6 text-slate-900" /></div>
              <div>
                <div className="font-display font-bold text-xl">ISAI <span className="gold-text">ACADEMY</span></div>
                <div className="text-xs uppercase tracking-[0.25em] text-cyan-300/80">International Supernova AI</div>
              </div>
            </div>
            <p className="text-slate-400 mt-5 max-w-md">Knowledge. Innovation. Excellence. Building the next generation of AI engineers, roboticists & innovators from Patna to the world.</p>
            <div className="flex items-center gap-3 mt-5">
              {[Instagram, Youtube, Facebook, Linkedin].map((I, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-lg glass flex items-center justify-center hover:bg-cyan-400/20 transition"><I className="w-4 h-4 text-cyan-300" /></a>
              ))}
            </div>
          </div>
          <div className="md:col-span-2">
            <div className="font-display font-bold mb-4">Quick Links</div>
            <ul className="space-y-2 text-sm text-slate-400">
              {['About', 'Courses', 'Features', 'Center', 'Gallery', 'Contact'].map((l) => (
                <li key={l}><a href={`#${l.toLowerCase() === 'contact' ? 'admission' : l.toLowerCase()}`} className="hover:text-cyan-300">{l}</a></li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-2">
            <div className="font-display font-bold mb-4">Courses</div>
            <ul className="space-y-2 text-sm text-slate-400">
              {['Primary (3-8)', 'Secondary (9-12)', 'UG / PG', 'Robotics', 'AI & ML', 'Cybersecurity'].map((l) => (
                <li key={l}><a href="#courses" className="hover:text-cyan-300">{l}</a></li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-3">
            <div className="font-display font-bold mb-4">Newsletter</div>
            <p className="text-sm text-slate-400 mb-3">Get AI learning resources & event updates.</p>
            <form onSubmit={sub} className="flex gap-2">
              <Input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com" className="bg-slate-900/60 border-white/10" />
              <Button type="submit" className="bg-gradient-to-r from-cyan-400 to-amber-400 text-slate-900 font-semibold">Join</Button>
            </form>
            <div className="text-xs text-slate-500 mt-4">📍 Kankarbagh, Patna, Bihar<br />✉ admissions@isaiacademy.in</div>
          </div>
        </div>
        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div>© {new Date().getFullYear()} ISAI Academy — International Supernova AI Academy. All rights reserved.</div>
          <div className="flex items-center gap-4"><a href="#" className="hover:text-cyan-300">Privacy</a><a href="#" className="hover:text-cyan-300">Terms</a><a href="#" className="hover:text-cyan-300">Refund</a></div>
        </div>
      </div>
    </footer>
  )
}

/* ---------- WhatsApp Floating ---------- */

const FloatingActions = () => (
  <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
    <a href="https://wa.me/919000000000" target="_blank" rel="noreferrer"
       className="w-14 h-14 rounded-full bg-emerald-500 flex items-center justify-center shadow-2xl hover:scale-110 transition pulse-ring">
      <MessageCircle className="w-6 h-6 text-white" />
    </a>
    <a href="tel:+919000000000"
       className="w-14 h-14 rounded-full bg-gradient-to-br from-cyan-400 to-amber-400 flex items-center justify-center shadow-2xl hover:scale-110 transition">
      <Phone className="w-6 h-6 text-slate-900" />
    </a>
  </div>
)

/* ---------- App ---------- */

const App = () => {
  return (
    <main className="relative">
      <Nav />
      <Hero />
      <About />
      <Courses />
      <Features />
      <Center />
      <Why />
      <Testimonials />
      <Gallery />
      <Admission />
      <Footer />
      <FloatingActions />
    </main>
  )
}

export default App
