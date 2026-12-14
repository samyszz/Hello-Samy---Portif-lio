import { useEffect, useMemo, useRef, useState } from 'react';
import {
  motion, AnimatePresence, LayoutGroup, MotionConfig,
  useScroll, useTransform, useSpring, useMotionValue, useInView, animate,
} from 'motion/react';
import Lenis from 'lenis';
import { textos } from './textos.js';
import {
  contato, categorias, projetos, experiencias, formacao, conquistas, skills, processo,
} from './data.js';

/* curvas de animação usadas no site todo */
const EASE = [0.22, 1, 0.36, 1];
const SUAVE = { type: 'spring', stiffness: 120, damping: 20, mass: 0.9 };

/* ---------- ícones ---------- */
const paths = {
  sun: 'M12 4V2m0 20v-2m8-8h2M2 12h2m13.66-5.66 1.41-1.41M4.93 19.07l1.41-1.41m0-11.32L4.93 4.93m14.14 14.14-1.41-1.41M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z',
  moon: 'M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z',
  download: 'M12 3v12m0 0-4-4m4 4 4-4M5 21h14',
  out: 'M7 17 17 7m0 0H8m9 0v9',
  close: 'M6 6l12 12M18 6 6 18',
  menu: 'M4 8h16M4 16h16',
  seta: 'M5 12h14m0 0-6-6m6 6-6 6',
  volta: 'M19 12H5m0 0 6-6m-6 6 6 6',
};
function Icon({ n, size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[n]} />
    </svg>
  );
}

function lerPref(k, padrao) { try { return localStorage.getItem(k) || padrao; } catch { return padrao; } }
function salvarPref(k, v) { try { localStorage.setItem(k, v); } catch { /* ignora */ } }

/* ---------- rolagem suave (Lenis) ---------- */
let lenis = null;
function useRolagemSuave() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    lenis = new Lenis({ duration: 1, easing: (t) => 1 - Math.pow(1 - t, 4), smoothWheel: true });
    let id;
    const raf = (t) => { lenis?.raf(t); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    // links internos (#secao) também rolam suave
    const clique = (e) => {
      const a = e.target.closest?.('a[href^="#"]');
      if (!a || a.getAttribute('href').length < 2) return;
      const alvo = document.querySelector(a.getAttribute('href'));
      if (alvo) { e.preventDefault(); lenis?.scrollTo(alvo, { offset: -10 }); }
    };
    document.addEventListener('click', clique);
    return () => { cancelAnimationFrame(id); document.removeEventListener('click', clique); lenis?.destroy(); lenis = null; };
  }, []);
}

/* ---------- cursor com a setinha do logo ---------- */
function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 260, damping: 28, mass: 0.6 });
  const ry = useSpring(y, { stiffness: 260, damping: 28, mass: 0.6 });
  const [estado, setEstado] = useState('');
  const [ativo, setAtivo] = useState(false);
  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;
    setAtivo(true);
    document.documentElement.classList.add('cursor-proprio');
    const mover = (e) => {
      x.set(e.clientX); y.set(e.clientY);
      const alvo = e.target.closest?.('[data-cursor], a, button');
      setEstado(alvo ? (alvo.dataset.cursor || 'link') : '');
    };
    addEventListener('pointermove', mover);
    return () => { removeEventListener('pointermove', mover); document.documentElement.classList.remove('cursor-proprio'); };
  }, [x, y]);
  if (!ativo) return null;
  return (
    <>
      <motion.div className={`cursor-anel ${estado}`} style={{ x: rx, y: ry }} aria-hidden="true">
        <span>ver</span>
      </motion.div>
      <motion.svg className="cursor-seta" style={{ x, y }} viewBox="0 0 32 32" aria-hidden="true">
        <path d="M5 3 L27 14 L17 17 L13 28 Z" />
      </motion.svg>
    </>
  );
}

/* ---------- fundo: luz em movimento + granulado ---------- */
function Atmosfera() {
  return <div className="atmosfera" aria-hidden="true"><div className="grao" /></div>;
}

/* ---------- barra de progresso da leitura ---------- */
function Progresso() {
  const { scrollYProgress } = useScroll();
  const x = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  return <motion.div className="progresso" style={{ scaleX: x }} aria-hidden="true" />;
}

/* ---------- botão magnético ---------- */
function Magnetico({ as = 'a', className = '', children, forca = 0.3, ...props }) {
  const ref = useRef(null);
  const x = useSpring(0, { stiffness: 200, damping: 15 });
  const y = useSpring(0, { stiffness: 200, damping: 15 });
  const Comp = as === 'button' ? motion.button : motion.a;
  return (
    <Comp ref={ref} className={className} style={{ x, y }}
      onPointerMove={(e) => {
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * forca);
        y.set((e.clientY - r.top - r.height / 2) * forca);
      }}
      onPointerLeave={() => { x.set(0); y.set(0); }}
      whileTap={{ scale: 0.96 }}
      {...props}>
      {children}
    </Comp>
  );
}

/* ---------- texto que aparece palavra por palavra ---------- */
function Palavras({ texto, atraso = 0, className = '', aoVer = false }) {
  const partes = texto.split(' ');
  const anim = { y: '0%', opacity: 1 };
  return (
    <span className={className}>
      {partes.map((p, i) => (
        <span key={i}>
          <span className="palavra-mascara">
            <motion.span className="palavra"
              initial={{ y: '105%', opacity: 0 }}
              {...(aoVer ? { whileInView: anim, viewport: { once: true, margin: '-60px' } } : { animate: anim })}
              transition={{ duration: 1.1, ease: EASE, delay: atraso + i * 0.06 }}>
              {p}
            </motion.span>
          </span>{i < partes.length - 1 ? ' ' : ''}
        </span>
      ))}
    </span>
  );
}

/* ---------- abertura (intro curtinha) ---------- */
function Abertura({ aoTerminar }) {
  return (
    <motion.div className="abertura" initial={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.9, ease: EASE } }}>
      <motion.div className="abertura-luz" initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1.2, ease: EASE }} />
      <motion.img src="./img/logodarkmode.png" alt="" width="96" height="96"
        initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, ease: EASE }}
        onAnimationComplete={() => setTimeout(aoTerminar, 350)} />
    </motion.div>
  );
}

/* ---------- cabeçalho ---------- */
function Header({ t, lang, setLang, tema, setTema }) {
  const [aberto, setAberto] = useState(false);
  const [escondido, setEscondido] = useState(false);
  const { scrollY } = useScroll();
  useEffect(() => scrollY.on('change', (v) => {
    const ant = scrollY.getPrevious() ?? 0;
    setEscondido(v > ant && v > 300 && !aberto);
  }), [scrollY, aberto]);
  const fechar = () => setAberto(false);
  const links = [['#sobre', t.nav.sobre], ['#projetos', t.nav.projetos], ['#experiencia', t.nav.experiencia], ['#contato', t.nav.contato]];
  const [ativa, setAtiva] = useState('');
  useEffect(() => {
    const obs = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setAtiva('#' + e.target.id); }), { rootMargin: '-45% 0px -50% 0px' });
    ['inicio', 'sobre', 'projetos', 'experiencia', 'contato'].forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);
  return (
    <motion.header className="topo vidro" initial={{ y: -100, opacity: 0 }} animate={{ y: escondido ? -110 : 0, opacity: 1 }} transition={{ duration: 0.7, ease: EASE }}>
      <a href="#inicio" className="marca" onClick={fechar} aria-label="Hello, Samy">
        <img src={tema === 'dark' ? './img/logolightmode.png' : './img/logodarkmode.png'} alt="" width="46" height="46" />
      </a>
      <nav className={aberto ? 'aberto' : ''} aria-label="Principal">
        {links.map(([h, l]) => (
          <a key={h} href={h} onClick={fechar} aria-current={ativa === h ? 'true' : undefined}>
            {ativa === h && <motion.span layoutId="nav-ativo" className="nav-ativo" transition={SUAVE} />}
            <span className="rola-txt" data-texto={l}><span>{l}</span></span>
          </a>
        ))}
      </nav>
      <div className="acoes">
        <button className="redondo" onClick={() => setLang(lang === 'pt' ? 'en' : 'pt')} aria-label={t.idioma}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.span key={lang} initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -10, opacity: 0 }} transition={{ duration: 0.25 }}>
              {lang === 'pt' ? 'EN' : 'PT'}
            </motion.span>
          </AnimatePresence>
        </button>
        <button className="redondo" onClick={() => setTema(tema === 'dark' ? 'light' : 'dark')}
          aria-label={tema === 'dark' ? t.tema.claro : t.tema.escuro}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.span key={tema} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.3 }} style={{ display: 'grid' }}>
              <Icon n={tema === 'dark' ? 'sun' : 'moon'} size={18} />
            </motion.span>
          </AnimatePresence>
        </button>
        <Magnetico className="btn cv" href={contato.cv} download forca={0.2}>
          <span>{t.cv}</span> <Icon n="download" size={16} />
        </Magnetico>
        <button className="redondo so-mobile" onClick={() => setAberto(!aberto)} aria-expanded={aberto} aria-label={t.menu}>
          <Icon n={aberto ? 'close' : 'menu'} size={18} />
        </button>
      </div>
    </motion.header>
  );
}

/* ---------- hero ---------- */
function Orbes() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 40, damping: 14 });
  const sy = useSpring(my, { stiffness: 40, damping: 14 });
  const vx = useTransform(sx, (v) => v * -1.5);
  const vy = useTransform(sy, (v) => v * -1.5);
  const { scrollY } = useScroll();
  const desce = useTransform(scrollY, [0, 900], [0, 180]);
  const sobe = useTransform(scrollY, [0, 900], [0, -140]);
  const gira = useTransform(scrollY, [0, 900], [0, 40]);
  useEffect(() => {
    const m = (e) => { mx.set((e.clientX / innerWidth - 0.5) * 40); my.set((e.clientY / innerHeight - 0.5) * 40); };
    addEventListener('pointermove', m);
    return () => removeEventListener('pointermove', m);
  }, [mx, my]);
  return (
    <div className="orbes" aria-hidden="true">
      <motion.div className="camada" style={{ x: sx, y: sy }}>
        <motion.div className="orbe grande" style={{ y: desce, rotate: gira }}
          initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 2, ease: EASE, delay: 0.1 }} />
        <motion.div className="anel" style={{ rotate: gira }}
          initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 2.2, ease: EASE, delay: 0.5 }} />
      </motion.div>
      <motion.div className="camada" style={{ x: vx, y: vy }}>
        <motion.div className="orbe esfera-vidro" style={{ y: sobe }}
          initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1.8, ease: EASE, delay: 0.6 }} />
        <motion.div className="orbe pequena" style={{ y: desce }}
          initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1.4, ease: EASE, delay: 0.9 }} />
      </motion.div>
    </div>
  );
}

function Hero({ t, pronto }) {
  const { scrollY } = useScroll();
  const sumir = useTransform(scrollY, [0, 520], [1, 0]);
  const subir = useTransform(scrollY, [0, 520], [0, -90]);
  return (
    <section id="inicio" className="hero">
      <Orbes />
      {pronto && (
        <motion.div className="hero-txt" style={{ opacity: sumir, y: subir }}>
          <motion.p className="ola" initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.9, ease: EASE }}>
            <span className="ponto-vivo" />{t.ola}
          </motion.p>
          <h1>
            <Palavras texto={t.tituloA} atraso={0.1} className="h1a" />
            <Palavras texto={t.tituloB} atraso={0.4} className="h1b" />
          </h1>
          <motion.p className="sub" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: EASE, delay: 1.05 }}>{t.sub}</motion.p>
          <motion.div className="ctas" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: EASE, delay: 1.25 }}>
            <Magnetico href="#projetos" className="btn escuro">
              <span>{t.verProjetos}</span><i className="btn-seta"><Icon n="seta" size={18} /></i>
            </Magnetico>
            <Magnetico href={contato.whatsapp} target="_blank" rel="noreferrer" className="btn vidro-btn">{t.falar}</Magnetico>
          </motion.div>
        </motion.div>
      )}
      <motion.a href="#sobre" className="rolar" initial={{ opacity: 0 }} animate={{ opacity: pronto ? 1 : 0 }} transition={{ delay: 1.8, duration: 1 }}>
        <span>{t.rolar}</span><i />
      </motion.a>
    </section>
  );
}

/* ---------- texto que se revela com a rolagem ---------- */
function Revelar({ texto }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 40%'] });
  const palavras = texto.split(' ');
  return (
    <p ref={ref} className="revelar">
      {palavras.map((p, i) => (
        <PalavraRolagem key={i} p={p} progresso={scrollYProgress} faixa={[i / palavras.length, (i + 1) / palavras.length]} />
      ))}
    </p>
  );
}
function PalavraRolagem({ p, progresso, faixa }) {
  const opacity = useTransform(progresso, faixa, [0.16, 1]);
  return <><motion.span style={{ opacity }}>{p}</motion.span>{' '}</>;
}

/* número que conta até o valor */
function Contador({ valor }) {
  const ref = useRef(null);
  const visto = useInView(ref, { once: true, margin: '-60px' });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!visto) return undefined;
    const c = animate(0, valor, { duration: 1.8, ease: EASE, onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [visto, valor]);
  return <b ref={ref}>{n}</b>;
}

const aparece = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
};
const tr = (delay = 0, duration = 1) => ({ transition: { duration, ease: EASE, delay } });

/* ---------- sobre ---------- */
function Sobre({ t, lang }) {
  const nums = [[projetos.length, t.numeros[0][1]], [2, t.numeros[1][1]], [5, t.numeros[2][1]]];
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const fotoY = useTransform(scrollYProgress, [0, 1], [60, -60]);
  return (
    <section id="sobre" className="sobre secao" ref={ref}>
      <div className="miolo">
        <motion.p className="rotulo" {...aparece} {...tr()}>{t.sobreTitulo}</motion.p>
        <Revelar texto={t.frase} />
        <div className="sobre-grade">
          <motion.figure className="foto" style={{ y: fotoY }}>
            <motion.div className="foto-moldura" data-cursor="foto"
              initial={{ clipPath: 'inset(100% 0% 0% 0%)' }} whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
              viewport={{ once: true, margin: '-80px' }} transition={{ duration: 1.4, ease: EASE }}>
              <motion.img src="./img/samy.jpg" alt="Samyra Alves" width="440" height="454" loading="lazy"
                initial={{ scale: 1.25 }} whileInView={{ scale: 1 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 1.8, ease: EASE }} />
            </motion.div>
            <figcaption>Samyra Alves, São Paulo</figcaption>
          </motion.figure>
          <div className="sobre-txt">
            {t.sobre.map((p, i) => <motion.p key={i} {...aparece} {...tr(i * 0.1)}>{p}</motion.p>)}
            <ul className="numeros">
              {nums.map(([n, l], i) => (
                <motion.li key={l} {...aparece} {...tr(0.1 + i * 0.1)}>
                  <Contador valor={n} /><span>{l}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
        <motion.h3 className="sub-titulo" {...aparece} {...tr()}>{t.skillsTitulo}</motion.h3>
        <div className="skills">
          {skills.map((g, i) => (
            <motion.div key={g.grupo.pt} className={`skill vidro c-${g.cor}`} {...aparece} {...tr(i * 0.08)}>
              <h4>{g.grupo[lang]}</h4>
              <motion.ul initial="o" whileInView="v" viewport={{ once: true, margin: '-60px' }}
                variants={{ v: { transition: { staggerChildren: 0.05, delayChildren: 0.25 + i * 0.08 } } }}>
                {g.itens.map((s) => (
                  <motion.li key={s} variants={{ o: { opacity: 0, x: -10 }, v: { opacity: 1, x: 0, transition: { duration: 0.5, ease: EASE } } }}>{s}</motion.li>
                ))}
              </motion.ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- projetos ---------- */
const nomeCat = (id, lang) => categorias.find((c) => c.id === id)?.[lang] || '';

function Tela({ p, src, layoutId }) {
  return (
    <motion.div className="tela" layoutId={layoutId} transition={{ duration: 0.75, ease: EASE }}>
      <div className="tela-barra"><i /><i /><i /></div>
      <div className="tela-corpo">
        {src ? (
          <img className="print" src={`./img/prints/${src}`} alt={`Tela do projeto ${p.nome}`} loading="lazy" draggable="false" />
        ) : p.logo ? (
          <div className="tela-logo"><img src={`./img/projects/${p.logo}`} alt="" draggable="false" /><b>{p.nome}</b></div>
        ) : (
          <div className="tela-nome"><b>{p.nome}</b></div>
        )}
      </div>
    </motion.div>
  );
}

function CardProjeto({ p, lang, t, abrir, grande, i = 0 }) {
  return (
    <motion.article layout="position" className={`card ${grande ? 'card-g' : ''}`}
      initial={{ opacity: 0, y: 60, scale: 0.96 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, margin: '-40px' }}
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.25 } }}
      transition={{ duration: 0.9, ease: EASE, delay: (i % 3) * 0.1 }}>
      <button className="card-btn" onClick={() => abrir(p)} aria-label={`${t.detalhes}: ${p.nome}`} data-cursor="ver">
        <div className={`capa c-${p.cor}`}>
          <Tela p={p} src={p.prints?.[0]} layoutId={`tela-${p.id}`} />
          <span className="ver-projeto">{t.detalhes} <Icon n="seta" size={15} /></span>
        </div>
        <div className="card-txt">
          <div className="card-topo">
            <span className="selo">{nomeCat(p.cat, lang)}</span>
            <span className="ano">{p.ano}</span>
          </div>
          <h3>{p.nome}</h3>
          <p className="resumo">{p.resumo[lang]}</p>
          <ul className="tags">{p.stack.slice(0, grande ? 4 : 3).map((s) => <li key={s}>{s}</li>)}</ul>
        </div>
      </button>
    </motion.article>
  );
}

function Galeria({ p, t }) {
  const telas = p.prints?.length ? p.prints : [null];
  const [atual, setAtual] = useState(0);
  const [dir, setDir] = useState(1);
  const ir = (n, d) => { setDir(d ?? (n > atual ? 1 : -1)); setAtual((n + telas.length) % telas.length); };
  useEffect(() => {
    const k = (e) => { if (e.key === 'ArrowRight') ir(atual + 1, 1); if (e.key === 'ArrowLeft') ir(atual - 1, -1); };
    addEventListener('keydown', k);
    return () => removeEventListener('keydown', k);
  });
  return (
    <div className={`galeria c-${p.cor}`}>
      <div className="galeria-palco">
        {atual === 0 ? (
          <motion.div key="capa" className="slide" drag={telas.length > 1 ? 'x' : false} dragConstraints={{ left: 0, right: 0 }} dragElastic={0.2}
            onDragEnd={(_, i) => { if (i.offset.x < -60) ir(1, 1); if (i.offset.x > 60) ir(-1, -1); }}>
            <Tela p={p} src={telas[0]} layoutId={`tela-${p.id}`} />
          </motion.div>
        ) : (
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div key={atual} className="slide"
              initial={{ x: dir * 80, opacity: 0 }} animate={{ x: 0, opacity: 1 }}
              exit={{ x: dir * -80, opacity: 0 }} transition={{ duration: 0.6, ease: EASE }}
              drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.2}
              onDragEnd={(_, i) => { if (i.offset.x < -60) ir(atual + 1, 1); if (i.offset.x > 60) ir(atual - 1, -1); }}>
              <Tela p={p} src={telas[atual]} />
            </motion.div>
          </AnimatePresence>
        )}
      </div>
      {telas.length > 1 && (
        <div className="galeria-nav">
          <button className="redondo" onClick={() => ir(atual - 1, -1)} aria-label={t.anterior}><Icon n="volta" size={18} /></button>
          <div className="miniaturas">
            {telas.map((src, i) => (
              <button key={src} className={i === atual ? 'on' : ''} onClick={() => ir(i)} aria-label={`${t.tela} ${i + 1}`}>
                {i === atual && <motion.i layoutId={`mini-${p.id}`} className="mini-ativa" transition={SUAVE} />}
                <img src={`./img/prints/${src}`} alt="" loading="lazy" />
              </button>
            ))}
          </div>
          <button className="redondo" onClick={() => ir(atual + 1, 1)} aria-label={t.proxima}><Icon n="seta" size={18} /></button>
        </div>
      )}
    </div>
  );
}

function Modal({ p, lang, t, fechar }) {
  useEffect(() => {
    if (!p) return undefined;
    lenis?.stop();
    document.documentElement.classList.add('travado');
    const k = (e) => { if (e.key === 'Escape') fechar(); };
    addEventListener('keydown', k);
    return () => { lenis?.start(); document.documentElement.classList.remove('travado'); removeEventListener('keydown', k); };
  }, [p, fechar]);
  const item = { o: { opacity: 0, y: 18 }, v: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } };
  return (
    <AnimatePresence>
      {p && (
        <motion.div className="modal-fundo" key="fundo" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.45 }} onClick={(e) => { if (e.target === e.currentTarget) fechar(); }}>
          <motion.div className="modal vidro" role="dialog" aria-modal="true" aria-label={p.nome} data-lenis-prevent
            initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
            exit={{ y: 30, opacity: 0 }} transition={{ duration: 0.6, ease: EASE }}>
            <button className="redondo fechar" onClick={fechar} aria-label={t.fechar} autoFocus><Icon n="close" size={18} /></button>
            <Galeria p={p} t={t} />
            <motion.div className="modal-txt" initial="o" animate="v" variants={{ v: { transition: { staggerChildren: 0.07, delayChildren: 0.3 } } }}>
              <motion.p variants={item} className="modal-meta"><span className="selo">{nomeCat(p.cat, lang)}</span>{p.ano} · {p.papel[lang]}</motion.p>
              <motion.h3 variants={item}>{p.nome}</motion.h3>
              <motion.p variants={item} className="lead">{p.resumo[lang]}</motion.p>
              <motion.h4 variants={item}>{t.oQueFiz}</motion.h4>
              <motion.ul variants={item} className="lista">{p.detalhes[lang].map((d) => <li key={d}>{d}</li>)}</motion.ul>
              <motion.h4 variants={item}>{t.tecnologias}</motion.h4>
              <motion.ul variants={item} className="tags">{p.stack.map((s) => <li key={s}>{s}</li>)}</motion.ul>
              <motion.div variants={item} className="links">
                {p.links.length ? p.links.map((l, i) => (
                  <Magnetico key={l.url} className={`btn ${i === 0 ? 'escuro' : 'vidro-btn'}`} href={l.url} target="_blank" rel="noreferrer" forca={0.2}>
                    <span>{l[lang]}</span> <Icon n="out" size={16} />
                  </Magnetico>
                )) : (p.cat === 'trabalho' && <p className="obs">{t.semLink}</p>)}
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Projetos({ t, lang }) {
  const [cat, setCat] = useState('todos');
  const [aberto, setAberto] = useState(null);
  useEffect(() => {
    const ler = () => { const p = projetos.find((x) => x.id === location.hash.slice(1)); if (p) setAberto(p); };
    ler(); addEventListener('hashchange', ler);
    return () => removeEventListener('hashchange', ler);
  }, []);
  const lista = useMemo(() => projetos.filter((p) => cat === 'todos' || p.cat === cat), [cat]);
  const destaques = cat === 'todos' ? lista.filter((p) => p.destaque) : [];
  const resto = cat === 'todos' ? lista.filter((p) => !p.destaque) : lista;
  const contar = (id) => (id === 'todos' ? projetos.length : projetos.filter((p) => p.cat === id).length);
  const fechar = useMemo(() => () => {
    setAberto(null);
    if (location.hash && location.hash !== '#projetos') history.replaceState(null, '', '#projetos');
  }, []);

  return (
    <section id="projetos" className="projetos secao">
      <div className="miolo">
        <div className="cabeca">
          <div>
            <motion.p className="rotulo" {...aparece} {...tr()}>{t.projetosRotulo}</motion.p>
            <h2><Palavras texto={t.projetosTitulo} aoVer /></h2>
          </div>
          <motion.div className="filtro vidro" role="group" aria-label={t.filtro} {...aparece} {...tr(0.1)}>
            {categorias.map((c) => (
              <button key={c.id} aria-pressed={cat === c.id} onClick={() => setCat(c.id)}>
                {cat === c.id && <motion.span layoutId="pilula-filtro" className="pilula-ativa" transition={SUAVE} />}
                <span className="rotulo-filtro">{c[lang]} <small>{contar(c.id)}</small></span>
              </button>
            ))}
          </motion.div>
        </div>

        <LayoutGroup>
          {destaques.length > 0 && (
            <motion.div layout className="grade-g">
              <AnimatePresence mode="popLayout">
                {destaques.map((p, i) => <CardProjeto key={p.id} i={i} p={p} lang={lang} t={t} abrir={setAberto} grande />)}
              </AnimatePresence>
            </motion.div>
          )}
          <motion.div layout className="grade">
            <AnimatePresence mode="popLayout">
              {resto.map((p, i) => <CardProjeto key={p.id} i={i} p={p} lang={lang} t={t} abrir={setAberto} />)}
            </AnimatePresence>
          </motion.div>
          <Modal p={aberto} lang={lang} t={t} fechar={fechar} />
        </LayoutGroup>
      </div>
    </section>
  );
}

/* ---------- trajetória ---------- */
function Linha({ children }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] });
  const escala = useSpring(scrollYProgress, { stiffness: 80, damping: 20 });
  return (
    <div className="linha" ref={ref}>
      <span className="linha-base" />
      <motion.span className="linha-traco" style={{ scaleY: escala }} />
      <ol>{children}</ol>
    </div>
  );
}

function Trajetoria({ t, lang }) {
  return (
    <section id="experiencia" className="trajetoria secao">
      <div className="miolo">
        <motion.p className="rotulo" {...aparece} {...tr()}>{t.expRotulo}</motion.p>
        <h2><Palavras texto={t.expTitulo} aoVer /></h2>
        <div className="traj-grade">
          <Linha>
            {experiencias.map((e) => (
              <motion.li key={e.lugar} className={e.atual ? 'atual' : ''} initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.9, ease: EASE }}>
                <p className="quando">{e.quando[lang]}{e.atual && <span className="agora"><i />{t.agora}</span>}</p>
                <h3>{e.lugar}</h3>
                <p className="cargo">{e.cargo[lang]}</p>
                {!e.itens && <p className="texto">{e.texto[lang]}</p>}
                {e.itens && <ul className="ativ">{e.itens[lang].map((x) => <li key={x}>{x}</li>)}</ul>}
              </motion.li>
            ))}
          </Linha>
          <div className="lateral">
            <motion.div className="vidro bloco" {...aparece} {...tr()}>
              <h4>{t.formTitulo}</h4>
              {formacao.map((f) => (
                <div key={f.lugar} className="form-item">
                  <p className="quando">{f.quando}</p>
                  <p className="curso">{f.curso[lang]}</p>
                  <p className="obs">{f.lugar}</p>
                </div>
              ))}
            </motion.div>
            <motion.div className="vidro bloco" {...aparece} {...tr(0.1)}>
              <h4>{t.conqTitulo}</h4>
              <ul className="conquistas">{conquistas.map((c) => <li key={c.pt}>{c[lang]}</li>)}</ul>
            </motion.div>
          </div>
        </div>

        <motion.h3 className="sub-titulo" {...aparece} {...tr()}>{t.processoTitulo}</motion.h3>
        <div className="processo-wrap">
        <motion.span className="processo-linha" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 1.6, ease: EASE, delay: 0.2 }} />
        <ol className="processo">
          {processo.map((p, i) => (
            <motion.li key={p.pt} className="vidro" {...aparece} {...tr(0.2 + i * 0.12, 0.9)} whileHover={{ y: -8 }}>
              <motion.span className="passo" initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.4 + i * 0.12 }}>{i + 1}</motion.span>
              <h4>{p[lang]}</h4>
              <p>{p.d[lang]}</p>
            </motion.li>
          ))}
        </ol>
        </div>
      </div>
    </section>
  );
}

/* ---------- contato ---------- */
function Contato({ t }) {
  const [copiado, setCopiado] = useState(false);
  const copiar = async () => {
    try { await navigator.clipboard.writeText(contato.email); setCopiado(true); setTimeout(() => setCopiado(false), 2200); } catch { /* sem permissão */ }
  };
  const redes = [['LinkedIn', contato.linkedin], ['GitHub', contato.github], ['WhatsApp', contato.whatsapp]];
  return (
    <footer id="contato" className="contato secao">
      <div className="miolo">
        <motion.p className="rotulo" {...aparece} {...tr()}>{t.contatoRotulo}</motion.p>
        <div className="contato-topo">
          <h2 className="contato-titulo"><Palavras texto={t.contatoTitulo} aoVer /></h2>
          <motion.a href={`mailto:${contato.email}`} className="selo-giro" aria-label={contato.email}
            initial={{ scale: 0, rotate: -90 }} whileInView={{ scale: 1, rotate: 0 }} viewport={{ once: true }} transition={{ type: 'spring', stiffness: 140, damping: 14, delay: 0.4 }}>
            <svg viewBox="0 0 200 200" aria-hidden="true">
              <defs><path id="circulo" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" /></defs>
              <text><textPath href="#circulo" textLength="486" lengthAdjust="spacing">{t.selo}</textPath></text>
            </svg>
            <img src="./img/logodarkmode.png" alt="" width="70" height="70" />
          </motion.a>
        </div>
        <motion.p className="contato-sub" {...aparece} {...tr()}>{t.contatoSub}</motion.p>
        <motion.div className="email" {...aparece} {...tr(0.1)}>
          <Magnetico className="btn escuro grande-btn" href={`mailto:${contato.email}`} forca={0.12}>
            <span>{contato.email}</span><i className="btn-seta"><Icon n="seta" size={20} /></i>
          </Magnetico>
          <Magnetico as="button" className="btn vidro-btn" onClick={copiar} forca={0.2}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={copiado ? 'ok' : 'c'} initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -8, opacity: 0 }} transition={{ duration: 0.2 }}>
                {copiado ? t.copiado : t.copiar}
              </motion.span>
            </AnimatePresence>
          </Magnetico>
        </motion.div>
        <div className="rodape">
          <ul className="redes">
            {redes.map(([n, u]) => (
              <li key={n}><a href={u} target="_blank" rel="noreferrer"><span className="rola-txt" data-texto={n}><span>{n}</span></span><Icon n="out" size={14} /></a></li>
            ))}
          </ul>
          <p>© {new Date().getFullYear()} Samyra Alves · {t.rodape}</p>
        </div>
      </div>
    </footer>
  );
}

/* ---------- app ---------- */
export default function App() {
  const [lang, setLangState] = useState(() => lerPref('lang', 'pt'));
  const [tema, setTemaState] = useState(() => {
    const salvo = lerPref('theme', '');
    if (salvo) return salvo;
    return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });
  const [pronto, setPronto] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const t = textos[lang];
  useRolagemSuave();

  useEffect(() => { document.documentElement.dataset.theme = tema; }, [tema]);
  useEffect(() => { document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en'; }, [lang]);
  const setLang = (v) => { setLangState(v); salvarPref('lang', v); };
  const setTema = (v) => { setTemaState(v); salvarPref('theme', v); };

  return (
    <MotionConfig reducedMotion="user">
      <Atmosfera />
      <Cursor />
      <Progresso />
      <AnimatePresence>{!pronto && <Abertura key="ab" aoTerminar={() => setPronto(true)} />}</AnimatePresence>
      <Header t={t} lang={lang} setLang={setLang} tema={tema} setTema={setTema} />
      <main>
        <Hero t={t} pronto={pronto} />
        <Sobre t={t} lang={lang} />
        <Projetos t={t} lang={lang} />
        <Trajetoria t={t} lang={lang} />
      </main>
      <Contato t={t} />
    </MotionConfig>
  );
}
