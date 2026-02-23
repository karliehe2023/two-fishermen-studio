import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import {
  Waves,
  ArrowRight,
  Camera,
  Mail,
  Share2,
  Check,
  CheckCircle2,
  Film,
  BookOpen,
  Zap,
  Menu,
  X,
  Instagram,
  Facebook,
  Twitter,
  MessageCircle,
  Copy,
  Phone,
  Fish
} from 'lucide-react';

// --- Types ---
type Category = 'wedding' | 'portrait' | 'lifestyle' | 'maternity';
type Package = 'classic' | 'signature';

interface AddOn {
  id: string;
  name: string;
  description: string;
  price: number;
  icon: any;
}

// --- Constants ---
const ADD_ONS: AddOn[] = [
  { id: 'bts', name: '电影感花絮', description: '3分钟精选剪辑', price: 6000, icon: Film },
  { id: 'album', name: '传承手工相册', description: '大尺寸皮质封面', price: 3200, icon: BookOpen },
  { id: 'express', name: '加急交付', description: '48小时内极速交付', price: 2500, icon: Zap },
];

const PACKAGES = {
  classic: { name: '经典系列 (Classic)', price: 12800, description: '适用于简约拍摄。包含4小时拍摄，1位首席摄影师，及50张精修底片。' },
  signature: { name: '签名系列 (Signature)', price: 25800, description: '完整的影像体验。8小时拍摄，2位摄影师，电影感色彩调校，包含精选手工相册。' },
};

const CATEGORIES = {
  wedding: { name: '婚纱摄影', en: 'Wedding Artistry', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCfX6_I-11ikwUkuB8zB_GZ7ZY6VJDUULgVwJaPDf-UaiN7bsjiIrny_pTo89m-fl0JoKinFcSZNtni97-4jF-3AI4B8zhkDVRb4JTl1jCx46Zcw-eURZcMiwf1awxsx8Uq-Pq3BcOTMfDPiGWbcVPIE46gGt9-9-UxzqMujXDUtAYDaSHmxnUf8xG8pzkSIv_btlth-uxBaPQJUEbHViAs53_Hglknw7jWfxaMogZFDqHAaSuYrHt72NbqQvUXSVh_TuQr3m572LsA' },
  portrait: { name: '创意肖像', en: 'Creative Portrait', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDOvUF4a6jXyk_f5ura1FW3uzR6O1fq14v91An5yDv-JtA1662m2hvrVQfAsgTzvAT_OZzxtrTMmRdstRgoPkG-b32jWOjVDsE8hKhPkO8PoP4RLCEp-YA63taywDQVftcCqbUx9vwADxO5cJGesTbEYMvj6N-B25IGeV4dZoj3uxYrZnDUI1kWHBa506Xfnp91ShhRMF3ef4aje-dTbSXBeFw1i_5WLHrPg0Wk87yjg9yFOsEBT5XMF8STGDg0sb-0tDICh89bfW02' },
  lifestyle: { name: '生活纪实', en: 'Lifestyle Series', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBGKPOMBpEfy3DLSrnbRKuwf5CBuQBrFslPU86yb_9SxmBLiiALlaR3KqrSEq3GgTT-WASTdxKWOg0Y6PG_MY40A89fNlYTl1o_x1dRK9LyBpR-sccMaqqXcwamu2_8rxyqT0Z8BEyH6KJ4gzmSoo6baDbNzfvJOi3eWnjrG8VqSGl0gEw3Tmp2nusoZ59pTuuscaSSjdGXLCiAK24CQ795NxAkN2i0_of9zkcZoCIlhrXM7AaJYu7vWg4i7gE0JH5iHB98YDXoYYfP' },
  maternity: { name: '母婴纪实', en: 'Maternity & Baby', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDaCokCmNRAP7mbEUDi5opP8ZdXCczKI3crTdO3IwA4ivlVpZMPn-Ftdc96aKA2ro1uvMOMLoLjIFuMjY5HdxjG8TD0KCOcgfClLKLExpSpdVUHcOTQ5G0E4yBWF3D3sxumtn5Mb1iE8VCD1iG0_fbH-WCExU5LgV5HFrDyEoh8Akzzk0hnNjkAVq3A-3v9RNQMKfVQmIm7Zbp3nak19YG0Sh3_N9uIVp-DiC1dvdkZzJ0u0rvDMfmJPaWyX6eUlawvLL3CCq9yxTD3' },
};

// --- Components ---

const Navbar = ({ onNavigate, onBook }: { onNavigate: (page: string) => void, onBook: () => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: '首页', id: 'home' },
    { name: '品牌理念', id: 'philosophy' },
    { name: '作品集', id: 'gallery' },
    { name: '服务定价', id: 'pricing' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'glass-nav py-4 border-b border-white/5' : 'py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex justify-between items-center">
        <div className="flex items-center gap-3 cursor-pointer group" onClick={() => onNavigate('home')}>
          <div className="relative w-10 h-10 flex items-center justify-center">
            <Waves className="text-primary w-8 h-8 transition-all duration-500 group-hover:scale-110 group-hover:opacity-20" />
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:-translate-y-4 pointer-events-none">
              <Fish className="text-primary w-5 h-5 transform -rotate-45 -translate-x-1" />
              <Fish className="text-primary w-5 h-5 transform rotate-[135deg] translate-x-1 scale-x-[-1]" />
            </div>
          </div>
          <h1 className="font-serif text-xl font-bold tracking-[0.2em] uppercase text-white">两条渔</h1>
        </div>

        <div className="hidden md:flex gap-10 items-center text-[10px] font-bold tracking-[0.3em] uppercase text-slate-400">
          {navLinks.map(link => (
            <button
              key={link.id}
              onClick={() => onNavigate(link.id)}
              className="hover:text-primary transition-colors"
            >
              {link.name}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={onBook}
            className="hidden sm:block bg-primary/10 border border-primary/30 text-primary px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-primary hover:text-white transition-all"
          >
            立即预约
          </button>
          <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-ocean-dark border-b border-white/10 p-6 md:hidden"
          >
            <div className="flex flex-col gap-6 text-center">
              {navLinks.map(link => (
                <button
                  key={link.id}
                  onClick={() => { onNavigate(link.id); setMobileMenuOpen(false); }}
                  className="text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-primary"
                >
                  {link.name}
                </button>
              ))}
              <button
                onClick={() => { onBook(); setMobileMenuOpen(false); }}
                className="bg-primary text-ocean-dark py-3 rounded-full text-xs font-bold uppercase tracking-widest"
              >
                立即预约
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = ({ onExplore }: { onExplore: () => void }) => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const scale = useTransform(scrollY, [0, 500], [1, 1.1]);

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      <motion.div style={{ y: y1, scale }} className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-ocean-dark z-10"></div>
        <img
          alt="Cinematic couple portrait"
          className="w-full h-full object-cover object-center"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBpmHXvguWt34K_-9PpMO15HZfh9f2f4yaEPIfmjjI89XD1ES2IH79fApesXLZr0AfA_xF-w9Il2HJQXbfuU6yrApiiZU3E0ih4Nx0rsNXw7CUoMRPRnvggJZHr-8fpJX8Zk5n_pQ2ELT7tPgv0d3Os173d6xYQ_ehLoS30fDg-PWZfCZCPDjUtqQmr4PL9YA5c6e2Ix7FzLDxnO8VP9ZvHyURaeIIXr8tSS3FZ1mFoE58WC9JKXwm2ylAIvffP13kacr51Q3Pmn1cN"
        />
      </motion.div>
      <motion.div style={{ opacity }} className="relative z-20 text-center px-4">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="font-serif text-7xl md:text-[10rem] font-bold mb-6 text-primary glowing-text"
        >
          两条渔
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.8 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="text-white text-lg md:text-xl font-light tracking-[0.5em] uppercase mb-12"
        >
          山海之间 · 逐影而行
        </motion.p>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 1.8 }}
          className="flex justify-center"
        >
          <button
            onClick={onExplore}
            className="group flex items-center gap-4 border border-white/20 hover:border-primary transition-all px-10 py-4 rounded-full text-xs font-bold uppercase tracking-[0.3em] backdrop-blur-md"
          >
            <span>探索影像</span>
            <ArrowRight className="text-primary group-hover:translate-x-1 transition-transform w-4 h-4" />
          </button>
        </motion.div>
      </motion.div>
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2">
        <span className="text-[10px] uppercase tracking-[0.4em] text-white/40">Scroll</span>
        <motion.div
          animate={{ height: [0, 48, 0], opacity: [0, 1, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-px bg-gradient-to-b from-primary to-transparent"
        ></motion.div>
      </div>
    </section>
  );
};

const BrandPhilosophy = () => (
  <section className="py-32 px-6 lg:px-40 bg-ocean-dark border-b border-white/5 overflow-hidden">
    <div className="max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="flex flex-col items-center text-center gap-10"
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-px bg-primary/40"></div>
          <span className="text-primary text-[10px] font-bold uppercase tracking-[0.6em]">Brand Philosophy</span>
          <div className="w-12 h-px bg-primary/40"></div>
        </div>
        <h2 className="text-4xl md:text-7xl font-bold leading-tight text-white font-serif">
          我们为每个人的重要时刻，<br className="hidden md:block" />创造值得分享的视觉记忆
        </h2>
        <p className="text-slate-400 max-w-2xl text-lg leading-relaxed font-light">
          每一帧画面都讲述着关于爱、联结与人类情感的寂静故事。我们将时尚杂志的审美与真实的叙事相结合，捕捉您最珍贵日子的灵魂。
        </p>
      </motion.div>
    </div>
  </section>
);

const Services = ({ onSelectCategory }: { onSelectCategory: (cat: string) => void }) => (
  <section className="py-32 px-6 lg:px-20 bg-ocean-dark overflow-hidden">
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4"
      >
        <div>
          <span className="text-primary text-xs font-bold uppercase tracking-[0.4em] mb-4 block">Our Services</span>
          <h2 className="text-4xl font-serif text-white">影像类别</h2>
        </div>
        <p className="text-slate-500 text-sm tracking-widest max-w-xs text-right hidden md:block">
          为您量身定制的专业摄影服务，记录独一无二的瞬间。
        </p>
      </motion.div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {Object.entries(CATEGORIES).map(([key, cat], idx) => (
          <motion.div
            key={key}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{ y: -10 }}
            onClick={() => onSelectCategory(key)}
            className={`group relative aspect-[3/5] overflow-hidden rounded-xl bg-ocean-surface border border-white/5 cursor-pointer ${idx % 2 !== 0 ? 'lg:mt-8' : ''}`}
          >
            <img
              alt={cat.name}
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-60 group-hover:opacity-100"
              src={cat.img}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ocean-dark via-ocean-dark/20 to-transparent p-8 flex flex-col justify-end">
              <span className="text-primary text-[10px] font-bold tracking-[0.3em] uppercase mb-2">0{idx + 1}</span>
              <h3 className="text-2xl font-serif text-white mb-2">{cat.name}</h3>
              <p className="text-slate-400 text-xs font-light tracking-widest mb-4 opacity-0 group-hover:opacity-100 transition-opacity">{cat.en}</p>
              <div className="w-8 h-px bg-primary group-hover:w-full transition-all duration-500"></div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const PricingTool = ({ onLock }: { onLock: (data: any) => void }) => {
  const [category, setCategory] = useState<Category>('portrait');
  const [pkg, setPkg] = useState<Package>('signature');
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>(['album']);

  const toggleAddOn = (id: string) => {
    setSelectedAddOns(prev =>
      prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]
    );
  };

  const total = PACKAGES[pkg].price + selectedAddOns.reduce((acc, id) => {
    const addOn = ADD_ONS.find(a => a.id === id);
    return acc + (addOn?.price || 0);
  }, 0);

  const handleLock = () => {
    onLock({
      category: CATEGORIES[category].name,
      package: PACKAGES[pkg].name,
      add_ons: selectedAddOns.map(id => ADD_ONS.find(a => a.id === id)?.name),
      total_price: total
    });
  };

  return (
    <section className="py-32 px-6 lg:px-20 bg-ocean-dark">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-6 leading-none">
            记录您的 <span className="text-primary italic">影像传承.</span>
          </h2>
          <p className="max-w-2xl text-lg font-light leading-relaxed opacity-60">
            每一段故事都是光影与情感的独特交织。使用我们的策划工具，定制专属您的影像体验。
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-8 space-y-20">
            {/* Step 1 */}
            <section>
              <div className="flex items-center justify-between mb-8 border-b border-white/10 pb-4">
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-primary">01. 选择拍摄类别</h3>
                <span className="text-[10px] font-medium opacity-50">必填项</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {Object.entries(CATEGORIES).map(([key, cat]) => (
                  <div
                    key={key}
                    onClick={() => setCategory(key as Category)}
                    className={`group relative aspect-[4/5] overflow-hidden rounded-sm cursor-pointer border-2 transition-all ${category === key ? 'border-primary shadow-[0_0_20px_rgba(52,211,242,0.2)]' : 'border-white/10 hover:border-primary/50'}`}
                  >
                    <img className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${category === key ? 'grayscale-0' : 'grayscale group-hover:grayscale-0 group-hover:scale-105'}`} src={cat.img} />
                    <div className="absolute inset-0 bg-gradient-to-t from-ocean-dark via-transparent to-transparent opacity-80"></div>
                    <div className="absolute bottom-8 left-8">
                      <p className="text-[10px] font-bold uppercase tracking-widest mb-2 text-primary">{cat.en.split(' ')[0]}</p>
                      <h4 className="text-3xl font-bold tracking-tight">{cat.name}</h4>
                    </div>
                    {category === key && (
                      <div className="absolute top-6 right-6 bg-primary text-ocean-dark p-1.5 rounded-full">
                        <Check className="w-4 h-4 font-bold" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Step 2 */}
            <section>
              <div className="flex items-center justify-between mb-8 border-b border-white/10 pb-4">
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-primary">02. 选择套餐级别</h3>
                <span className="text-[10px] font-medium opacity-50 text-primary/80">推荐：SIGNATURE SERIES</span>
              </div>
              <div className="space-y-4">
                {Object.entries(PACKAGES).map(([key, p]) => (
                  <div
                    key={key}
                    onClick={() => setPkg(key as Package)}
                    className={`p-8 bg-ocean-surface border-2 transition-all cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-6 ${pkg === key ? 'border-primary shadow-[0_0_30px_rgba(52,211,242,0.1)]' : 'border-white/10 hover:border-white/30'}`}
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className={`text-xl font-bold ${pkg === key ? 'text-primary' : 'text-white'}`}>{p.name}</h4>
                        {key === 'signature' && (
                          <span className="bg-primary text-ocean-dark text-[10px] font-black px-2 py-0.5 tracking-tighter uppercase">最受欢迎</span>
                        )}
                      </div>
                      <p className={`text-sm leading-relaxed max-w-md ${pkg === key ? 'opacity-70' : 'opacity-50'}`}>{p.description}</p>
                    </div>
                    <div className="flex flex-col items-end">
                      <span className={`text-[10px] font-bold uppercase tracking-widest mb-1 ${pkg === key ? 'text-primary' : 'opacity-40'}`}>起价</span>
                      <span className={`text-3xl font-extrabold tracking-tighter ${pkg === key ? 'text-primary' : 'text-white'}`}>¥{p.price.toLocaleString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Step 3 */}
            <section>
              <div className="flex items-center justify-between mb-8 border-b border-white/10 pb-4">
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-primary">03. 增值服务</h3>
                <span className="text-[10px] font-medium opacity-50">可选项目</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {ADD_ONS.map(addon => {
                  const Icon = addon.icon;
                  const isSelected = selectedAddOns.includes(addon.id);
                  return (
                    <div
                      key={addon.id}
                      onClick={() => toggleAddOn(addon.id)}
                      className={`p-6 bg-ocean-surface border-2 rounded-sm flex flex-col gap-6 cursor-pointer transition-all group relative overflow-hidden ${isSelected ? 'border-primary' : 'border-white/10 hover:border-primary/50'}`}
                    >
                      <Icon className="text-primary w-8 h-8" />
                      <div>
                        <h5 className="text-sm font-bold mb-1">{addon.name}</h5>
                        <p className={`text-[10px] uppercase tracking-widest ${isSelected ? 'opacity-70' : 'opacity-50'}`}>{addon.description}</p>
                      </div>
                      <p className={`text-lg font-bold mt-auto ${isSelected ? 'text-primary' : 'group-hover:text-primary transition-colors'}`}>+ ¥{addon.price.toLocaleString()}</p>
                      {isSelected && (
                        <div className="absolute top-4 right-4 text-primary">
                          <CheckCircle2 className="w-5 h-5" />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Summary Sidebar */}
          <div className="lg:col-span-4 lg:sticky lg:top-32">
            <div className="bg-ocean-surface text-white p-10 border border-white/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-primary/5 blur-[80px] rounded-full -mr-20 -mt-20"></div>
              <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] mb-10 text-primary">投资摘要 | SUMMARY</h3>
              <div className="space-y-8 mb-10 border-b border-white/5 pb-10">
                <div className="flex justify-between items-start">
                  <div className="flex flex-col">
                    <span className="text-sm font-bold tracking-tight">{CATEGORIES[category].name}</span>
                    <span className="text-[10px] uppercase opacity-40 tracking-widest">拍摄类别</span>
                  </div>
                  <span className="text-sm font-medium">Included</span>
                </div>
                <div className="flex justify-between items-start">
                  <div className="flex flex-col">
                    <span className="text-sm font-bold tracking-tight">{PACKAGES[pkg].name}</span>
                    <span className="text-[10px] uppercase opacity-40 tracking-widest">套餐级别</span>
                  </div>
                  <span className="text-sm font-medium text-primary">¥{PACKAGES[pkg].price.toLocaleString()}</span>
                </div>
                {selectedAddOns.map(id => {
                  const addon = ADD_ONS.find(a => a.id === id);
                  return (
                    <div key={id} className="flex justify-between items-start">
                      <div className="flex flex-col">
                        <span className="text-sm font-bold tracking-tight">{addon?.name}</span>
                        <span className="text-[10px] uppercase opacity-40 tracking-widest">增值服务</span>
                      </div>
                      <span className="text-sm font-medium">¥{addon?.price.toLocaleString()}</span>
                    </div>
                  );
                })}
              </div>
              <div className="flex flex-col gap-2 mb-10">
                <span className="text-[10px] font-bold uppercase tracking-widest text-primary opacity-80">预估总计 | ESTIMATED TOTAL</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-black tracking-tighter text-primary">¥{total.toLocaleString()}</span>
                  <span className="text-xs opacity-40">CNY</span>
                </div>
              </div>
              <button
                onClick={handleLock}
                className="w-full bg-primary hover:bg-white text-ocean-dark font-bold py-5 rounded-sm transition-all flex items-center justify-center gap-3 group uppercase tracking-widest text-xs"
              >
                <span>锁定此报价计划</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <p className="text-[9px] text-center mt-8 opacity-30 leading-relaxed uppercase tracking-widest">
                * 预估不含差旅及税费。最终报价以创意咨询后为准。
              </p>
            </div>
            <div className="mt-10 px-2 space-y-6">
              <div className="flex items-center gap-4 text-white/50">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                <p className="text-xs font-medium tracking-wide">报价方案锁定有效期为14天</p>
              </div>
              <div className="flex items-center gap-4 text-white/50">
                <Zap className="w-4 h-4 text-primary" />
                <p className="text-xs font-medium tracking-wide">2026夏季档位预约名额有限</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = ({ onNavigate, onBook, onShowToast, onOpenEmailModal }: { onNavigate: (page: string) => void, onBook: () => void, onShowToast: (msg: string) => void, onOpenEmailModal: () => void }) => {
  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    onShowToast('链接已复制到剪贴板');
  };

  return (
    <footer className="bg-ocean-dark pt-24 pb-12 px-6 lg:px-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
        <div className="col-span-1">
          <div className="flex items-center gap-2 mb-8 cursor-pointer" onClick={() => onNavigate('home')}>
            <Waves className="text-primary w-6 h-6" />
            <h1 className="font-serif text-xl font-bold tracking-widest uppercase text-white">两条渔</h1>
          </div>
          <p className="text-slate-500 text-sm leading-relaxed mb-8 font-light">
            致力于通过光影美学捕捉生命中最诗意的瞬间，为您打造如电影质感般的影像作品。
          </p>
          <div className="flex gap-6">
            <button onClick={() => onNavigate('gallery')} className="text-slate-500 hover:text-primary transition-colors"><Camera className="w-5 h-5" /></button>
            <button onClick={onBook} className="text-slate-500 hover:text-primary transition-colors"><MessageCircle className="w-5 h-5" /></button>
            <button onClick={handleCopyLink} className="text-slate-500 hover:text-primary transition-colors"><Copy className="w-5 h-5" /></button>
          </div>
        </div>
        <div>
          <h4 className="text-xs font-bold uppercase tracking-[0.3em] mb-8 text-white">快速链接</h4>
          <ul className="space-y-5 text-sm text-slate-500 font-light">
            <li><button onClick={() => onNavigate('gallery')} className="hover:text-primary transition-colors">拍摄流程</button></li>
            <li><button onClick={() => onNavigate('gallery')} className="hover:text-primary transition-colors">全球旅拍</button></li>
            <li><button onClick={() => onNavigate('gallery')} className="hover:text-primary transition-colors">影像工坊</button></li>
            <li><button onClick={() => onNavigate('gallery')} className="hover:text-primary transition-colors">视觉日志</button></li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs font-bold uppercase tracking-[0.3em] mb-8 text-white">联系工作室</h4>
          <ul className="space-y-5 text-sm text-slate-500 font-light">
            <li>北京 / 武汉 / 成都</li>
            <li><button onClick={onOpenEmailModal} className="hover:text-primary transition-colors">karlie.river.work@outlook.com</button></li>
            <li>+86 134 0806 9820</li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs font-bold uppercase tracking-[0.3em] mb-8 text-white">订阅资讯</h4>
          <p className="text-sm text-slate-500 font-light mb-6">加入我们的订阅列表，获取最新的拍摄灵感与季节优惠。</p>
          <div className="relative">
            <input
              readOnly
              onClick={onOpenEmailModal}
              className="w-full bg-white/5 border border-white/10 rounded-full py-4 px-6 text-sm text-white focus:border-primary focus:ring-0 outline-none cursor-pointer"
              placeholder="您的邮箱地址"
            />
            <button
              onClick={onOpenEmailModal}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-primary text-ocean-dark h-10 w-16 rounded-full flex items-center justify-center font-bold text-xs uppercase hover:scale-105 transition-transform"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
      <div className="flex flex-col md:flex-row justify-between items-center border-t border-white/5 pt-12 text-[10px] text-slate-600 font-bold uppercase tracking-[0.2em]">
        <p>© 2026 TWO FISHERMEN STUDIO. 保留所有权利。</p>
        <div className="flex gap-10 mt-6 md:mt-0">
          <a className="hover:text-white transition-colors" href="#">隐私政策</a>
          <a className="hover:text-white transition-colors" href="#">服务条款</a>
        </div>
      </div>
    </footer>
  );
};

const BookingModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const [isAdded, setIsAdded] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsAdded(false);
    }
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative bg-ocean-surface border border-white/10 p-10 max-w-sm w-full text-center rounded-2xl shadow-2xl"
          >
            <button onClick={onClose} className="absolute top-4 right-4 text-white/40 hover:text-white">
              <X className="w-6 h-6" />
            </button>
            <div className="mb-8">
              <h3 className="text-xl font-bold text-white mb-2">添加客服微信</h3>
              <p className="text-sm text-slate-400">扫码开启您的私人影像定制咨询</p>
            </div>
            <div
              onClick={() => setIsAdded(true)}
              className="relative aspect-square bg-white p-4 rounded-xl mb-8 group cursor-pointer"
            >
              <img
                src="https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=TwoFishermenStudio"
                alt="WeChat QR Code"
                className="w-full h-full"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors flex items-center justify-center">
                {!isAdded && <span className="text-[10px] text-ocean-dark font-bold opacity-0 group-hover:opacity-40 uppercase tracking-widest">点击模拟扫码</span>}
              </div>
              <AnimatePresence>
                {isAdded && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="absolute inset-0 bg-primary/90 flex flex-col items-center justify-center rounded-xl"
                  >
                    <CheckCircle2 className="w-16 h-16 text-ocean-dark mb-4" />
                    <span className="text-ocean-dark font-black text-2xl uppercase tracking-tighter">已添加</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-left p-4 bg-white/5 rounded-lg">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                  <Camera className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">专属顾问：林渔</p>
                  <p className="text-[10px] text-slate-500 uppercase tracking-widest">Creative Consultant</p>
                </div>
              </div>
              <p className="text-[10px] text-slate-500 uppercase tracking-[0.2em]">
                {isAdded ? '我们已收到您的申请，请在微信查看' : '请使用微信扫描上方二维码'}
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const EmailModal = ({ isOpen, onClose, onSubscribe }: { isOpen: boolean, onClose: () => void, onSubscribe: (email: string) => void }) => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (email) {
      onSubscribe(email);
      setEmail('');
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative bg-ocean-surface border border-white/10 p-10 max-w-md w-full rounded-2xl shadow-2xl"
          >
            <button onClick={onClose} className="absolute top-4 right-4 text-white/40 hover:text-white">
              <X className="w-6 h-6" />
            </button>
            <div className="mb-8 text-center">
              <Mail className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-2xl font-serif text-white mb-2">订阅我们的视觉日志</h3>
              <p className="text-sm text-slate-400">第一时间获取最新的拍摄灵感、幕后故事及季节性优惠。</p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">您的邮箱地址</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg py-4 px-6 text-white focus:border-primary focus:ring-1 focus:ring-primary/20 outline-none transition-all"
                  placeholder="name@example.com"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-primary hover:bg-white text-ocean-dark font-bold py-4 rounded-lg transition-all uppercase tracking-[0.2em] text-xs"
              >
                立即订阅
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const Toast = ({ message, isVisible, onClose }: { message: string, isVisible: boolean, onClose: () => void }) => {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(onClose, 3000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, x: '-50%' }}
          animate={{ opacity: 1, y: 0, x: '-50%' }}
          exit={{ opacity: 0, y: 20, x: '-50%' }}
          className="fixed bottom-10 left-1/2 z-[200] bg-primary text-ocean-dark px-8 py-4 rounded-full font-bold text-sm shadow-2xl flex items-center gap-3"
        >
          <CheckCircle2 className="w-5 h-5" />
          <span>{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// --- Main App ---

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);
  const [toast, setToast] = useState<{ message: string, isVisible: boolean }>({ message: '', isVisible: false });

  const showToast = (message: string) => {
    setToast({ message, isVisible: true });
  };

  const handleSubscribe = async (email: string) => {
    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      if (response.ok) {
        showToast('订阅成功！');
      } else {
        const err = await response.json();
        showToast(err.error || '订阅失败');
      }
    } catch (error) {
      showToast('连接服务器失败');
    }
  };

  const handleBooking = async (bookingData: any) => {
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingData),
      });
      if (response.ok) {
        showToast('报价方案已锁定！');
        setIsBookingModalOpen(true);
      } else {
        const err = await response.json();
        showToast(err.error || '保存失败');
      }
    } catch (error) {
      showToast('连接服务器失败');
    }
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  return (
    <div className="min-h-screen custom-scrollbar">
      <Navbar onNavigate={setCurrentPage} onBook={() => setIsBookingModalOpen(true)} />

      <AnimatePresence mode="wait">
        <motion.main
          key={currentPage}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          {currentPage === 'home' && (
            <>
              <Hero onExplore={() => setCurrentPage('gallery')} />
              <BrandPhilosophy />
              <Services onSelectCategory={() => setCurrentPage('gallery')} />
            </>
          )}

          {currentPage === 'philosophy' && (
            <div className="pt-20">
              <BrandPhilosophy />
              <section className="py-32 px-8 max-w-7xl mx-auto">
                <div className="text-center mb-20 space-y-4">
                  <h3 className="text-5xl font-serif text-white">主创团队</h3>
                  <div className="w-16 h-[2px] bg-primary mx-auto"></div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
                  <div className="flex flex-col gap-6">
                    <div className="aspect-[3/4] border border-white/10 bg-ocean-surface overflow-hidden">
                      <img alt="林渔" className="w-full h-full object-cover opacity-80" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC172v_5NlZxqhkbPrdCGWdwj9oVyUSdlCixOMWSmNuOQ-TPey33Ue9sO6ySj4s549QfGKij7xO2EKFhUOTrSCyl6FaSL5yqN7r-yB4_qAh0MJcyFr3H2LC354_EP8rhSMMVfGVbEwE3zTBG757Ifol92Tn_1xHfR_ilx1hZwMaStfA9sy3B-9fNNznu1-ojOolCOWzoBNIe1xPATHRTDOiQJGabRUIe6AXkTxeWuTIkEIwm7ydXGkhYZlCa8Ub7LB3Q7j6L5yi6fyB" />
                    </div>
                    <div className="text-center">
                      <h5 className="font-bold text-xl text-white">林渔 / Lin Fisher</h5>
                      <p className="text-xs text-primary uppercase tracking-[0.3em] mt-2">创意总监</p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-6 lg:mt-16">
                    <div className="aspect-[3/4] border border-white/10 bg-ocean-surface overflow-hidden">
                      <img alt="安森" className="w-full h-full object-cover opacity-80" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDAideIUOvKIJ62lduY25YSXamOhZpEQ7S-YvokQQcwSQ6VO1eDDI0ML_hp_nBJXRNcwdlxHfu2J_W2DSytYyCyy4z4cVCFOFrR6InFq8CbQEF4dGNyLTp7HkkHvEB02vksVMg-bCWnoZ6jSjACazT8F2ZVf8MtXBBBf4_Mcx3nWN8cV1CpcQ6SqTU1_KEidoYvtNzxiQloOikPrgplEuYele7vnOfjXYAu1iOGTfMu_chk2X1r-DjbQ-AruGti0z446g0HeD99bSar" />
                    </div>
                    <div className="text-center">
                      <h5 className="font-bold text-xl text-white">安森 / Anson Fisher</h5>
                      <p className="text-xs text-primary uppercase tracking-[0.3em] mt-2">首席摄影师</p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-6">
                    <div className="aspect-[3/4] border border-white/10 bg-ocean-surface overflow-hidden">
                      <img alt="幕后纪实" className="w-full h-full object-cover opacity-80" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBSfwtsDAS2FsBMT7oFr3EDqRkCRImOUkcmTRnxU0Pwdp7BNifgrVaCrq9W-b6Q42aGOi7O4y_rCSHQY6o3f-NVnzvKQwaGOPzrXk71091vAxtSqz5B8nhAdqoH9S_5mZdOTzamNrjqZM-SB4M5vyCZUUhW5TnNQmGs21YKc5Sp5y-TV68AZ3haNUuSQFD5sAm3y0i20buOeOTd0OpzR23LouG4nK6sYcifDVFg2nU7NwW5KqpDnw-xGwHCERwIp8sjj1y7Oq4BSloG" />
                    </div>
                    <div className="text-center">
                      <h5 className="font-bold text-xl text-white">幕后纪实 / BTS</h5>
                      <p className="text-xs text-primary uppercase tracking-[0.3em] mt-2">工作室精神</p>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          )}

          {currentPage === 'gallery' && (
            <div className="pt-20">
              <section className="relative h-[60vh] w-full overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-ocean-dark/60 via-transparent to-ocean-dark z-10"></div>
                <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAcqrYyr24tk6YcZlBZJRETfaXRd_3c9T2xv77P_l0lPlMCWY09qpvYFlDy_pUlaCv9HU9iQtc7gSzVZ_77AcyRdnTqZMxbziPs5X5CIIA17ywbPDNU4WU77iZJwYunFbiBcQgR5VRCTFIzhw1w5XQgxiWv_k8U2wq2kprviYAuCOvn62S30QZW7b1-F5se_V6e53paMxm7YTUlPH5FkFtSGq7Mwgt5JguIgXH6kDeZaZKV3iXIoWUzJXrAxiPJtUiF3b8FrLFSy5Qs" />
                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-white text-center px-4">
                  <span className="text-[10px] uppercase tracking-[0.6em] mb-6 text-primary font-bold">The Storytelling Series</span>
                  <h2 className="text-6xl md:text-8xl font-thin tracking-tighter mb-8 text-white uppercase">婚礼摄影</h2>
                </div>
              </section>
              <section className="max-w-7xl mx-auto px-6 py-32">
                <div className="grid grid-cols-12 gap-10">
                  <div className="col-span-12 group overflow-hidden border border-white/5">
                    <img className="w-full aspect-[21/9] object-cover transition-transform duration-1000 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCQLA4eLwQw4XYrAjFGIVHsVeC589pH58CS8zVQyv7YooM_EmRn7wxceXrsmPG8hpzxPTed68y_JUfk8XymLpwz8wsMW-iLfvE4sBFZlphPsNO949H7m-QkGnIZcUULm3UJSVVPXv2PK391MlD5EYQPT50aMu6j8H77cyFaeWCHCGvAJTWhmoGgVYcueS4YIP7W7h45SReYiroiLdKucxX2eQqQ3nY1pJ3Mt67Y3tIXjT4QqI6wZSD61EXANm_abiOM_pBtbvaUyp--" />
                  </div>
                  <div className="col-span-12 md:col-span-4 space-y-10">
                    <div className="aspect-[3/4] overflow-hidden border border-white/5">
                      <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBYLuJuECvm3MH8jHw-qBam_qWFAN5q5eJJ3S3_cIQY_L1u5qgcCAYabHQwTiBcIQHL6OXEp6SunwQh3L9l9i1nodmiBSvcXmjzXBG3oKfsHhqrGxD-U_2nQdfM3Ypw3jIV_ykq9rdK3M3MF7P6Oluze_kXbfenwZ-97hIKoZ8fNC9wWyYduSevwwgeD2rZ6dzGHhjIbFoIsKmSELu7X7jwm048kOs6UxAQYApwD8rPc-z0qugKzjaQVSIU4Dl9g7KqEYAcWzEr2OUh" />
                    </div>
                    <p className="text-lg italic font-light leading-relaxed text-slate-400 border-l-2 border-primary/20 pl-6">
                      "Every tear, every laugh, captured in the stillness of the frame."
                    </p>
                  </div>
                  <div className="col-span-12 md:col-span-8 relative">
                    <div className="aspect-[16/10] overflow-hidden border border-white/5">
                      <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDYdkEGKwR3r0K32uS7rWZa8VAklv-s8hW-ieSDj-jhN61S5vDN7hmUPAr5wU3aGD3WfGFGfiIbq1KQUZL3aKv_Jc_hs06tEuuLmu7YjzhgbWxP6yy5xh6koCUr0K_V6gGkx3LjAlLjANUDET4ky-sEkA_1dSogOyBpaQJSuSkM5zYdIUpELnvBV1g1kApB-Yq1TsxJ-PvbO6iRA_9wQDPg_hwOm5qT-TIS0KzEwfuv8oGUWUAVp_-V83DADBXbzmtyi25EVYkiNU9T" />
                    </div>
                    <div className="absolute -bottom-10 -right-10 w-80 p-10 bg-ocean-surface border border-white/5 hidden lg:block shadow-2xl">
                      <div className="w-8 h-[2px] bg-primary mb-6"></div>
                      <p className="text-[10px] font-bold text-primary mb-4 uppercase tracking-[0.2em]">Emotional Anchor</p>
                      <p className="text-sm font-light leading-loose text-slate-400">
                        The raw, unscripted joy of the moment when the world fades away. 那些被相机凝固的，最真实的情感支点。
                      </p>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          )}

          {currentPage === 'pricing' && (
            <div className="pt-20">
              <PricingTool onLock={handleBooking} />
            </div>
          )}
        </motion.main>
      </AnimatePresence>

      <BookingModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
      <EmailModal isOpen={isEmailModalOpen} onClose={() => setIsEmailModalOpen(false)} onSubscribe={handleSubscribe} />
      <Toast message={toast.message} isVisible={toast.isVisible} onClose={() => setToast({ ...toast, isVisible: false })} />
      <Footer onNavigate={setCurrentPage} onBook={() => setIsBookingModalOpen(true)} onShowToast={showToast} onOpenEmailModal={() => setIsEmailModalOpen(true)} />
    </div>
  );
}
