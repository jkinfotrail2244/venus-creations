import { createPortal } from 'react-dom';
import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  Sun,
  Moon,
  Camera,
  Film,
  Play,
  Mail,
  Phone,
  MapPin,
  Calendar,
  ShoppingCart,
  Search,
  Heart,
  User,
  Lock,
  Plus,
  Minus,
  Trash2,
  LayoutDashboard,
  Package,
  ClipboardList,
  Image,
  MessageSquare,
  Settings,
  LogOut,
  CheckCircle,
  Clock,
  Download,
  Eye,
  Edit,
  Upload,
  ChevronDown,
  Star,
  Filter,
  Video,
  Wallet,
  Users,
  ChartNoAxesCombined
} from 'lucide-react';
import './styles.css';

// lucide-react intentionally excludes third-party brand marks.
// Use small inline SVGs for Instagram and Facebook social links.
function InstagramIcon({ size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle
        cx="17.5"
        cy="6.5"
        r=".8"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

function FacebookIcon({ size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M13.5 21v-8.2h2.76l.41-3.2H13.5V7.56c0-.93.26-1.56 1.59-1.56h1.7V3.14C16.5 3.05 15.48 3 14.3 3c-2.48 0-4.18 1.51-4.18 4.29V9.6H7.3v3.2h2.82V21h3.38Z" />
    </svg>
  );
}

const A = '/assets/';

// Use local project images when an external preview image is unavailable.
function setImageFallback(event, assetName = 'ref-product.jpg') {
  const image = event.currentTarget;
  if (image.dataset.fallbackApplied === 'true') return;
  image.dataset.fallbackApplied = 'true';
  image.src = A + assetName;
}

const nav = [
  ['Home', '#home'],
  ['About', '#about'],
  ['Services', '#services'],
  ['Portfolio', '#portfolio'],
  ['Shop', '/luts-vfx'],
  ['Contact', '/contact']
];

const seedProducts = [
  {
    id: 'p1',
    title: 'Cinematic LUT Pack',
    category: 'LUTs',
    desc: '10 premium cinematic color grades',
    price: 19,
    image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1000&q=85',
    count: '10 LUTs',
    badge: 'BEST SELLER'
  },
  {
    id: 'p2',
    title: 'Film SFX Pack',
    category: 'SFX',
    desc: '500+ royalty-free sound effects',
    price: 14,
    image: 'https://images.unsplash.com/photo-1516280440614-37939bbdealb?auto=format&fit=crop&w=1000&q=85',
    count: '500+ sounds'
  },
  {
    id: 'p3',
    title: 'Portrait Preset Collection',
    category: 'Presets',
    desc: '20 presets for stunning portraits',
    price: 12,
    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1000&q=85',
    count: '20 presets'
  },
  {
    id: 'p4',
    title: 'Film Overlay Pack',
    category: 'Overlays',
    desc: '35 film overlays: light leaks, grain & dust',
    price: 10,
    image: 'https://images.unsplash.com/photo-1478720561227-0a4c6c8f7f5b?auto=format&fit=crop&w=1000&q=85',
    count: '35 overlays'
  },
  {
    id: 'p5',
    title: 'Wedding Transitions',
    category: 'Transitions',
    desc: 'Seamless premium wedding transitions',
    price: 16,
    image: 'https://images.unsplash.com/photo-1537633557736-5b8f4f9d6f6b?auto=format&fit=crop&w=1000&q=85',
    count: '24 transitions'
  },
  {
    id: 'p6',
    title: 'Creator Toolkit',
    category: 'Other Assets',
    desc: 'Templates, titles and workflow helpers',
    price: 9,
    image: 'https://images.unsplash.com/photo-1516034069371-280ee5d3f3f6?auto=format&fit=crop&w=1000&q=85',
    count: '12 assets'
  }
];

const seedServices = [
  {
    id: 's1',
    name: 'Wedding Photography',
    desc: 'Honest moments, artful portraits and timeless storytelling.',
    icon: 'camera'
  },
  {
    id: 's2',
    name: 'Wedding Cinematography',
    desc: 'A cinematic film that brings your day back to life.',
    icon: 'film'
  },
  {
    id: 's3',
    name: 'Pre-Wedding',
    desc: 'Concept-led couple portraits with a cinematic finish.',
    icon: 'heart'
  },
  {
    id: 's4',
    name: 'Events & Celebrations',
    desc: 'Full coverage for celebrations, milestones and events.',
    icon: 'calendar'
  },
  {
    id: 's5',
    name: 'Commercial & Brand',
    desc: 'Visual content built to elevate your brand story.',
    icon: 'video'
  },
  {
    id: 's6',
    name: 'Creative Post Production',
    desc: 'Editing, colour grading, retouching and visual effects.',
    icon: 'edit'
  }
];

const seedProjects = [
  {
    id: 'w1',
    title: 'Golden Hour — Wedding Story',
    category: 'Wedding',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85',
    year: '2026'
  },
  {
    id: 'w2',
    title: 'The Quiet Vows',
    category: 'Pre-Wedding',
    image: 'https://images.unsplash.com/photo-1537633557736-5b8f4f9d6f6b?auto=format&fit=crop&w=1200&q=85',
    year: '2026'
  },
  {
    id: 'w3',
    title: 'A Celebration of Us',
    category: 'Event',
    image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=85',
    year: '2025'
  },
  {
    id: 'w4',
    title: 'The Editorial Couple',
    category: 'Commercial',
    image: 'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=1200&q=85',
    year: '2025'
  }
];

function read(k, seed) {
  try {
    const v = localStorage.getItem(k);
    return v ? JSON.parse(v) : seed;
  } catch {
    return seed;
  }
}

function write(k, v) {
  localStorage.setItem(k, JSON.stringify(v));
}

function money(v) {
  return '$' + Number(v || 0).toFixed(2);
}

function scrollToId(id) {
  document.querySelector(id)?.scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  });
}

function Logo({ small = false }) {
  return (
    <div className="brand">
      <img src={A + 'venus-logo.png'} alt="Venus Creation" />
      <div>
        <strong>Venus Creations</strong>
        <span>PHOTOGRAPHY & VIDEOGRAPHY</span>
      </div>
    </div>
  );
}

function App() {
  const [products, setProducts] = useState(() => read('vc-products', seedProducts));
  const [services, setServices] = useState(() => read('vc-services', seedServices));
  const [projects, setProjects] = useState(() => read('vc-projects', seedProjects));
  const [bookings, setBookings] = useState(() => read('vc-bookings', []));
  const [messages, setMessages] = useState(() => read('vc-messages', []));
  const [orders, setOrders] = useState(() => read('vc-orders', []));
  const [cart, setCart] = useState(() => read('vc-cart', []));
  const [dark, setDark] = useState(() => read('vc-dark', false));
  const [route, setRoute] = useState(location.pathname);
  const [mobile, setMobile] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [product, setProduct] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState('');
  const [admin, setAdmin] = useState(
    () => sessionStorage.getItem('vc-admin-session') === 'true'
  );

  useEffect(() => {
    write('vc-products', products);
  }, [products]);

  useEffect(() => {
    write('vc-services', services);
  }, [services]);

  useEffect(() => {
    write('vc-projects', projects);
  }, [projects]);

  useEffect(() => {
    write('vc-bookings', bookings);
  }, [bookings]);

  useEffect(() => {
    write('vc-messages', messages);
  }, [messages]);

  useEffect(() => {
    write('vc-orders', orders);
  }, [orders]);

  useEffect(() => {
    write('vc-cart', cart);
  }, [cart]);

  useEffect(() => {
    write('vc-dark', dark);
  }, [dark]);

  useEffect(() => {
    if (admin) {
      sessionStorage.setItem('vc-admin-session', 'true');
    } else {
      sessionStorage.removeItem('vc-admin-session');
    }
  }, [admin]);

  useEffect(() => {
    const onpop = () => setRoute(location.pathname);
    window.addEventListener('popstate', onpop);

    return () => window.removeEventListener('popstate', onpop);
  }, []);

  const go = (r) => {
    history.pushState({}, '', r);
    setRoute(r);
    setMobile(false);
    window.scrollTo(0, 0);
  };
    const notify = (s) => {
    setToast(s);
    setTimeout(() => setToast(''), 2800);
  };

  const addCart = (p) => {
    setCart((c) => {
      const found = c.find((x) => x.id === p.id);

      return found
        ? c.map((x) =>
            x.id === p.id
              ? { ...x, qty: x.qty + 1 }
              : x
          )
        : [...c, { ...p, qty: 1 }];
    });

    notify('Added to cart');
  };

  const total = cart.reduce((a, x) => a + x.price * x.qty, 0);
  const cartQty = cart.reduce((a, x) => a + x.qty, 0);

  const isAdminRoute = route.startsWith('/admin');
  const isContactRoute = route === '/contact';

  const isMarketplaceRoute =
    route === '/luts-vfx' ||
    route.startsWith('/luts-vfx/') ||
    route === '/shop' ||
    route.startsWith('/product/');

  const isProductRoute =
    route.startsWith('/luts-vfx/product/') ||
    route.startsWith('/product/');

  return (
    <div className={dark ? 'app dark' : 'app'}>
      {!isAdminRoute && !isMarketplaceRoute && (
        <Header
          route={route}
          go={go}
          dark={dark}
          setDark={setDark}
          mobile={mobile}
          setMobile={setMobile}
        />
      )}

      {isMarketplaceRoute && (
        <MarketplaceHeader
          go={go}
          dark={dark}
          setDark={setDark}
          cartQty={cartQty}
          setCartOpen={setCartOpen}
          notify={notify}
          mobile={mobile}
          setMobile={setMobile}
        />
      )}

      {isAdminRoute ? (
        <Admin
          products={products}
          setProducts={setProducts}
          services={services}
          setServices={setServices}
          projects={projects}
          setProjects={setProjects}
          bookings={bookings}
          setBookings={setBookings}
          messages={messages}
          setMessages={setMessages}
          orders={orders}
          setOrders={setOrders}
          admin={admin}
          setAdmin={setAdmin}
          go={go}
          notify={notify}
        />
      ) : isProductRoute ? (
        <ProductDetail
          products={products}
          id={route.split('/').pop()}
          addCart={addCart}
          go={go}
        />
      ) : isMarketplaceRoute ? (
        <Shop
          products={products}
          addCart={addCart}
          setProduct={setProduct}
          go={go}
        />
      ) : isContactRoute ? (
        <ContactPage setMessages={setMessages} notify={notify} />
      ) : (
        <Home
          services={services}
          projects={projects}
          setBookingOpen={setBookingOpen}
          go={go}
          notify={notify}
        />
      )}

      {!isAdminRoute && <Footer go={go} />}

      {bookingOpen && (
        <BookingModal
          services={services}
          onClose={() => setBookingOpen(false)}
          onSubmit={(b) => {
            setBookings((x) => [
              {
                ...b,
                id: 'B-' + Date.now(),
                status: 'Pending',
                created: new Date().toISOString()
              },
              ...x
            ]);

            setBookingOpen(false);
            notify('Booking request sent. We will contact you shortly.');
          }}
        />
      )}

      {cartOpen && (
        <CartDrawer
          cart={cart}
          setCart={setCart}
          total={total}
          onClose={() => setCartOpen(false)}
          checkout={() => {
            const order = {
              id: 'VC-' + Date.now(),
              items: cart,
              total,
              status: 'Pending',
              customer: {},
              created: new Date().toISOString()
            };

            setOrders((o) => [order, ...o]);
            setCart([]);
            setCartOpen(false);
            notify('Order request placed. Checkout is demo mode.');
          }}
        />
      )}

      {toast && (
        <div className="toast">
          <CheckCircle size={17} />
          {toast}
        </div>
      )}
    </div>
  );
}

function Header({ route, go, dark, setDark, mobile, setMobile }) {
  return (
    <header className="header">
      <div className="header-inner">
        <a
          className="brand-link"
          href="/"
          onClick={(e) => {
            e.preventDefault();
            go('/');
          }}
        >
          <Logo />
        </a>

        <nav className={mobile ? 'nav open' : 'nav'}>
          {nav.map(([n, r]) => (
            <a
              key={n}
              className={route === r ? 'active' : n === 'Shop' ? 'nav-shop' : ''}
              href={r}
              onClick={(e) => {
                e.preventDefault();

                r.startsWith('#')
                  ? (go('/'), setTimeout(() => scrollToId(r), 80))
                  : go(r);
              }}
            >
              {n}
            </a>
          ))}

        </nav>

        <div className="head-actions">
          <button
            className="icon-btn"
            aria-label="Toggle theme"
            onClick={() => setDark(!dark)}
          >
            {dark ? <Sun size={19} /> : <Moon size={19} />}
          </button>

          <button
            className="hamburger"
            onClick={() => setMobile(!mobile)}
            aria-label="Toggle navigation"
            aria-expanded={mobile}
            type="button"
          >
            {mobile ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}

function MarketplaceHeader({
  go,
  dark,
  setDark,
  cartQty,
  setCartOpen,
  notify,
  mobile,
  setMobile
}) {
  return (
    <header className="header marketplace-header">
      <div className="header-inner">
        <a
          className="brand-link"
          href="/"
          onClick={(e) => {
            e.preventDefault();
            go('/');
          }}
        >
          <Logo />
        </a>

        <nav className={mobile ? 'market-nav open' : 'market-nav'}>
          <a
            href="/luts-vfx"
            onClick={(e) => {
              e.preventDefault();
              go('/luts-vfx');
              setMobile(false);
            }}
          >
            Marketplace
          </a>

          <a
            href="#shop-products"
            onClick={(e) => {
              e.preventDefault();
              setMobile(false);
              document
                .querySelector('.shop-products')
                ?.scrollIntoView({
                  behavior: 'smooth',
                  block: 'start'
                });
            }}
          >
            Browse assets
          </a>

          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              go('/');
              setMobile(false);
            }}
          >
            Back to Home
          </a>
        </nav>

        <div className="head-actions market-actions">
          <button
            className="icon-btn"
            aria-label="Toggle theme"
            onClick={() => setDark(!dark)}
          >
            {dark ? <Sun size={19} /> : <Moon size={19} />}
          </button>

          <button
            className="icon-btn cart-button"
            onClick={() => setCartOpen(true)}
            aria-label="Cart"
          >
            <ShoppingCart size={20} />
            {cartQty > 0 && <i>{cartQty}</i>}
          </button>

          <button
            className="market-auth"
            title="Sign In"
            aria-label="Sign In"
            onClick={() => notify('Member sign-in will be available soon.')}
          >
            <User size={16} />
            <span>Sign In</span>
          </button>

          <button
            className="market-auth market-auth-primary"
            title="Sign Up"
            aria-label="Sign Up"
            onClick={() => notify('Member registration will be available soon.')}
          >
            <Plus size={16} />
            <span>Sign Up</span>
          </button>

          <button
            className="hamburger marketplace-hamburger"
            onClick={() => setMobile(!mobile)}
            aria-label="Toggle marketplace navigation"
            aria-expanded={mobile}
            type="button"
          >
            {mobile ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}

function Home({
  services,
  projects,
  setBookingOpen,
  go,
  notify
}) {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Wedding', 'Pre-Wedding', 'Event', 'Commercial'];

  return (
    <main>
      <section id="home" className="hero">
        <video
          className="hero-img hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={A + 'hero-wedding.png'}
          aria-label="Venus Creations cinematic hero video"
          style={{
            display: 'block',
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center center'
          }}
        >
          <source
            src="/videos/Venus_Hero_Section_Video.mp4"
            type="video/mp4"
          />
        </video>
        <div className="hero-shade" />

        <div className="hero-content">
          <p className="eyebrow">
            PHOTOGRAPHY · CINEMATOGRAPHY · STORYTELLING
          </p>

          <h1>
            Venus
            <br />
            <em>Creations</em>
          </h1>

          <p className="hero-desc">
            We turn fleeting moments into timeless photographs and films —
            crafted with feeling, told with intention.
          </p>

          <div className="hero-buttons">
            <button
              className="btn btn-light"
              onClick={() => scrollToId('#portfolio')}
            >
              Explore our work <ArrowRight size={16} />
            </button>

            <button
              className="btn btn-outline-light"
              onClick={() => setBookingOpen(true)}
            >
              Book your date <Calendar size={16} />
            </button>
          </div>

          <div className="hero-note">
            <span className="line" />
            A CREATIVE STUDIO FOR LIFE'S MEANINGFUL MOMENTS
          </div>
        </div>

        <div className="hero-side">VENUS CREATIONS — EST. 2018</div>
      </section>

      <section id="about" className="section about">
        <div className="section-tag">01 / ABOUT US</div>

        <div className="about-grid">
          <div>
            <h2>
              More than a frame.
              <br />
              <em>A feeling, preserved.</em>
            </h2>
          </div>

          <div>
            <p className="lead">
              We are a visual storytelling studio creating photographs and
              films with a timeless soul.
            </p>

            <p>
              From the quiet moments between vows to the energy of a
              celebration, our team approaches every story with care, craft
              and a cinematic eye. We believe the most beautiful work is
              honest, personal and made to last.
            </p>

            <button
              className="text-link"
              onClick={() => scrollToId('#story')}
            >
              Discover our story <ArrowUpRight size={16} />
            </button>
          </div>
        </div>

        <div className="stats">
          <div>
            <strong>08+</strong>
            <span>Years of storytelling</span>
          </div>
          <div>
            <strong>250+</strong>
            <span>Stories captured</span>
          </div>
          <div>
            <strong>12</strong>
            <span>Creative awards & features</span>
          </div>
          <div>
            <strong>100%</strong>
            <span>Heart-led approach</span>
          </div>
        </div>
      </section>

      <section id="services" className="section services">
        <div className="section-head">
          <div>
            <div className="section-tag">02 / WHAT WE DO</div>
            <h2>
              Made with purpose.
              <br />
              <em>Delivered with heart.</em>
            </h2>
          </div>
          <p>
            Thoughtful coverage and creative craft for every kind of story.
          </p>
        </div>

        <div className="service-grid">
          {services.map((s, i) => (
            <article className="service-card" key={s.id}>
              <div className="service-icon">{serviceIcon(s.icon)}</div>
              <small>0{i + 1}</small>
              <h3>{s.name}</h3>
              <p>{s.desc}</p>

              <button
                onClick={() => setBookingOpen(true)}
                className="circle-link"
              >
                <ArrowUpRight size={18} />
              </button>
            </article>
          ))}
        </div>
      </section>

      <section id="portfolio" className="section portfolio">
        <div className="section-head">
          <div>
            <div className="section-tag">03 / SELECTED WORK</div>
            <h2>
              Stories we’ve <em>told.</em>
            </h2>
          </div>

          <div className="filter-row">
            {categories.map((c) => (
              <button
                className={filter === c ? 'selected' : ''}
                onClick={() => setFilter(c)}
                key={c}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="portfolio-grid">
          {projects
            .filter((p) => filter === 'All' || p.category === filter)
            .map((p) => (
              <article className="work-card" key={p.id}>
                <img
          src={p.image}
          alt={p.title}
          loading="lazy"
          onError={(event) => setImageFallback(event, 'ref-product.jpg')}
        />

                <div className="work-overlay">
                  <span>
                    {p.category} · {p.year}
                  </span>
                  <h3>{p.title}</h3>

                  <button
                    className="round"
                    onClick={() => notify('Portfolio preview selected')}
                  >
                    <ArrowUpRight />
                  </button>
                </div>
              </article>
            ))}
        </div>

        <button
          className="btn btn-dark"
          onClick={() => notify('More portfolio stories coming soon')}
        >
          View all stories <ArrowRight size={16} />
        </button>
      </section>

      <section id="story" className="story">
        <div className="story-photo">
          <img src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=85" />
        </div>

        <div className="story-text">
          <div className="section-tag">04 / OUR STORY</div>

          <h2>
            Built around
            <br />
            <em>the moments.</em>
          </h2>

          <p>
            Venus began with one simple belief: photographs and films should
            make you feel something long after the day has passed.
          </p>

          <p>
            We have grown into a team of artists, storytellers and
            detail-obsessed creators. Our process stays personal — from the
            first conversation to the final delivery.
          </p>

          <div className="story-sign">
            Venus Creations <span>— capturing what matters</span>
          </div>
        </div>
      </section>

      <section id="booking" className="booking-band">
        <div>
          <div className="section-tag">05 / LET’S MAKE IT REAL</div>
          <h2>
            Your date deserves
            <br />
            <em>to be remembered.</em>
          </h2>
          <p>
            Tell us about your celebration. We’ll help you find the right
            coverage and creative direction.
          </p>
        </div>

        <button
          className="btn btn-light"
          onClick={() => setBookingOpen(true)}
        >
          Start a booking enquiry <ArrowRight size={17} />
        </button>
      </section>

      <section id="gallery" className="section gallery">
        <div className="section-head">
          <div>
            <div className="section-tag">06 / THE DETAILS</div>
            <h2>
              Little moments.
              <br />
              <em>Big memories.</em>
            </h2>
          </div>
          <p>
            A glimpse into the moments that make each story uniquely yours.
          </p>
        </div>

        <div className="gallery-grid">
          {[
            'photo-1519741497674-611481863552',
            'photo-1537633557736-5b8f4f9d6f6b',
            'photo-1464366400600-7168b8af9bc3',
            'photo-1529636798458-92182e662485',
            'photo-1511285560929-80b456fea0bc',
            'photo-1516034069371-280ee5d3f3f6'
          ].map((id, i) => (
            <img
              key={id}
              src={`https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`}
              alt={`Venus Creations gallery ${i + 1}`}
              loading="lazy"
            />
          ))}
        </div>
      </section>
            <section className="marketplace-promo">
        <div className="marketplace-promo-icon">
          <Film size={32} />
          <span>
            <ArrowUpRight size={16} />
          </span>
        </div>

        <div className="marketplace-promo-copy">
          <div className="section-tag">
            THE VENUS DIGITAL COLLECTION
          </div>

          <h2>
            Creative tools for
            <br />
            <em>your next story.</em>
          </h2>

          <p>
            Explore premium LUTs, VFX resources, presets, overlays and editing
            assets made for creators.
          </p>
        </div>

        <button
          className="btn btn-dark"
          onClick={() => go('/luts-vfx')}
        >
          Explore LUTs & VFX <ArrowRight size={17} />
        </button>
      </section>

    </main>
  );
}


function ContactPage({ setMessages, notify }) {
  return (
    <main className="contact-page">
      <section className="section contact">
        <div className="contact-copy">
          <div className="section-tag">07 / CONTACT</div>

          <h2>
            Let’s create
            <br />
            <em>something meaningful.</em>
          </h2>

          <p>
            We’d love to hear about your story, your plans, and what matters
            most to you. Tell us what you have in mind and our studio will be
            happy to help.
          </p>

          <div className="contact-lines">
            <a href="mailto:hello@venuscreations.studio">
              <Mail /> hello@venuscreations.studio
            </a>
            <a href="tel:+94700000000">
              <Phone /> +94 70 000 0000
            </a>
            <span>
              <MapPin /> Sri Lanka · Available worldwide
            </span>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
            >
              <InstagramIcon /> Instagram
            </a>
          </div>
        </div>

        <ContactForm setMessages={setMessages} notify={notify} />
      </section>
    </main>
  );
}

function serviceIcon(k) {
  if (k === 'film') return <Film />;
  if (k === 'heart') return <Heart />;
  if (k === 'calendar') return <Calendar />;
  if (k === 'video') return <Video />;
  if (k === 'edit') return <Settings />;
  return <Camera />;
}

function ContactForm({ setMessages, notify }) {
  const [v, setV] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  return (
    <form
      className="contact-form"
      onSubmit={(e) => {
        e.preventDefault();

        setMessages((m) => [
          {
            ...v,
            id: 'M-' + Date.now(),
            status: 'Unread',
            created: new Date().toISOString()
          },
          ...m
        ]);

        setV({
          name: '',
          email: '',
          subject: '',
          message: ''
        });

        notify('Message sent successfully');
      }}
    >
      <label>
        Your name
        <input
          required
          value={v.name}
          onChange={(e) => setV({ ...v, name: e.target.value })}
          placeholder="Full name"
        />
      </label>

      <label>
        Email address
        <input
          required
          type="email"
          value={v.email}
          onChange={(e) => setV({ ...v, email: e.target.value })}
          placeholder="you@example.com"
        />
      </label>

      <label>
        Subject
        <input
          value={v.subject}
          onChange={(e) => setV({ ...v, subject: e.target.value })}
          placeholder="What can we help with?"
        />
      </label>

      <label>
        Message
        <textarea
          required
          rows="4"
          value={v.message}
          onChange={(e) => setV({ ...v, message: e.target.value })}
          placeholder="Tell us a little about your story…"
        />
      </label>

      <button className="btn btn-dark" type="submit">
        Send message <ArrowRight size={16} />
      </button>
    </form>
  );
}
function Footer({ go }) {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div>
          <Logo />
          <p>Stories, art and memories — captured with intention.</p>

          <div className="socials">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
            >
              <InstagramIcon />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
            >
              <FacebookIcon />
            </a>
            <a href="mailto:hello@venuscreations.studio">
              <Mail />
            </a>
          </div>
        </div>

        <div>
          <h4>Explore</h4>
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              go('/');
              setTimeout(() => scrollToId('#about'), 60);
            }}
          >
            About us
          </a>
          <a
            href="#services"
            onClick={(e) => {
              e.preventDefault();
              go('/');
              setTimeout(() => scrollToId('#services'), 60);
            }}
          >
            Services
          </a>
          <a
            href="#portfolio"
            onClick={(e) => {
              e.preventDefault();
              go('/');
              setTimeout(() => scrollToId('#portfolio'), 60);
            }}
          >
            Portfolio
          </a>
        </div>

        <div>
          <h4>Studio</h4>
          <a
            href="#booking"
            onClick={(e) => {
              e.preventDefault();
              go('/');
              setTimeout(() => scrollToId('#booking'), 60);
            }}
          >
            Bookings
          </a>
          <a
            href="/luts-vfx"
            onClick={(e) => {
              e.preventDefault();
              go('/luts-vfx');
            }}
          >
            Shop
          </a>
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              go('/contact');
            }}
          >
            Contact
          </a>
        </div>

        <div>
          <h4>Say hello</h4>
          <span>hello@venuscreations.studio</span>
          <span>Sri Lanka · Worldwide</span>
          <span>By appointment</span>
        </div>
      </div>

      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} Venus Creations. All rights reserved.
        </span>
        <span>Made for moments that matter.</span>
      </div>
    </footer>
  );
}

/* ============================================
   BOOKING MODAL — PORTAL VERSION
   ============================================ */

function BookingModal({ services, onClose, onSubmit }) {
  const [v, setV] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    date: '',
    location: '',
    package: '',
    budget: '',
    details: ''
  });

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  // Keep the portal inside .app so light/dark theme variables inherit correctly.
  const portalTarget = document.querySelector('.app') || document.body;

  return createPortal(
    <div
      className="modal-back booking-overlay"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="modal booking-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          className="modal-close"
          type="button"
          onClick={onClose}
          aria-label="Close booking form"
        >
          <X />
        </button>

        <div className="section-tag">BOOKING ENQUIRY</div>

        <h2 id="booking-modal-title">
          Let’s plan your
          <br />
          <em>story.</em>
        </h2>

        <p className="modal-intro">
          Share a few details and our studio will get back to you to confirm
          availability and discuss the right coverage.
        </p>

        <form
          className="booking-form"
          onSubmit={(event) => {
            event.preventDefault();
            onSubmit(v);
          }}
        >
          <div className="two-fields">
            <label>
              Full name *
              <input
                required
                value={v.name}
                onChange={(event) =>
                  setV({ ...v, name: event.target.value })
                }
                placeholder="Your full name"
              />
            </label>

            <label>
              Phone number *
              <input
                required
                value={v.phone}
                onChange={(event) =>
                  setV({ ...v, phone: event.target.value })
                }
                placeholder="+94"
              />
            </label>
          </div>

          <div className="two-fields">
            <label>
              Email *
              <input
                required
                type="email"
                value={v.email}
                onChange={(event) =>
                  setV({ ...v, email: event.target.value })
                }
                placeholder="you@example.com"
              />
            </label>

            <label>
              Service *
              <select
                required
                value={v.service}
                onChange={(event) =>
                  setV({ ...v, service: event.target.value })
                }
              >
                <option value="">Select service</option>
                {services.map((service) => (
                  <option key={service.id} value={service.name}>
                    {service.name}
                  </option>
                ))}

                              </select>
            </label>
          </div>

          <div className="two-fields">
            <label>
              Event date
              <input
                type="date"
                value={v.date}
                onChange={(event) =>
                  setV({ ...v, date: event.target.value })
                }
              />
            </label>

            <label>
              Location
              <input
                value={v.location}
                onChange={(event) =>
                  setV({ ...v, location: event.target.value })
                }
                placeholder="Venue / city"
              />
            </label>
          </div>

          <div className="two-fields">
            <label>
              Package preference
              <select
                value={v.package}
                onChange={(event) =>
                  setV({ ...v, package: event.target.value })
                }
              >
                <option value="">Not sure yet</option>
                <option>Essential</option>
                <option>Signature</option>
                <option>Premium</option>
                <option>Custom</option>
              </select>
            </label>

            <label>
              Budget range
              <select
                value={v.budget}
                onChange={(event) =>
                  setV({ ...v, budget: event.target.value })
                }
              >
                <option value="">Select range</option>
                <option>Under LKR 100,000</option>
                <option>LKR 100,000–250,000</option>
                <option>LKR 250,000–500,000</option>
                <option>Above LKR 500,000</option>
                <option>Discuss with studio</option>
              </select>
            </label>
          </div>

          <label>
            Additional details
            <textarea
              rows="3"
              value={v.details}
              onChange={(event) =>
                setV({ ...v, details: event.target.value })
              }
              placeholder="Your vision, schedule, or anything we'd love to know..."
            />
          </label>

          <button className="btn btn-dark full" type="submit">
            Send booking request <ArrowRight size={16} />
          </button>

          <small>
            Submitting this form is an enquiry, not a confirmed booking.
          </small>
        </form>
      </div>
    </div>,
    portalTarget
  );
}

function Shop({ products, addCart, setProduct, go }) {
  const [c, setC] = useState('All');
  const [search, setSearch] = useState('');

  const cats = [
    'All',
    'LUTs',
    'SFX',
    'Overlays',
    'Presets',
    'Transitions',
    'Other Assets'
  ];

  const list = products.filter(
    (p) =>
      (c === 'All' || p.category === c) &&
      `${p.title} ${p.desc} ${p.category}`
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <main className="shop-page">
      <section className="shop-hero">
        <div className="shop-hero-copy">
          <p className="eyebrow">DIGITAL MARKETPLACE</p>

          <h1>
            LUTs, SFX &
            <br />
            <em>Creative Assets</em>
          </h1>

          <p>
            Professional color grades, sound effects, and creative resources
            for photographers and filmmakers.
          </p>

          <div className="shop-benefits">
            <span>
              <Download /> Instant Download
            </span>
            <span>
              <Lock /> Secure & Safe
            </span>
            <span>
              <Clock /> Lifetime Access
            </span>
          </div>
        </div>

        <div className="shop-hero-visual">
          <img
            src="https://images.unsplash.com/photo-1516034069371-280ee5d3f3f6?auto=format&fit=crop&w=1400&q=85"
            alt="Creative photography and editing equipment"
            loading="lazy"
            onError={(event) => setImageFallback(event, 'ref-shop.jpg')}
          />
        </div>
      </section>

      <div className="shop-cats">
        {cats.slice(1).map((c, i) => (
          <button
            key={c}
            onClick={() => setC(c)}
            className="cat-card"
            style={{
              backgroundImage: `linear-gradient(0deg,#000b,#0002),url(${[
                'photo-1470770841072-f978cf4d019e',
                'photo-1516280440614-37939bbdealb',
                'photo-1478720561227-0a4c6c8f7f5b',
                'photo-1524504388940-b1c1722653e1',
                'photo-1519741497674-611481863552',
                'photo-1516034069371-280ee5d3f3f6'
              ][i]}?auto=format&fit=crop&w=600&q=80)`
            }}
          >
            <span>{c}</span>
            <small>
              {
                [
                  'Cinematic color grades',
                  'Sound effect packs',
                  'Film overlays',
                  'Photo & video presets',
                  'Seamless transitions',
                  'Tools, templates & more'
                ][i]
              }
            </small>
          </button>
        ))}
      </div>

      <section className="shop-products">
        <div className="shop-title-row">
          <h2>Featured Collections</h2>

          <div className="shop-tools">
            <div className="search-box">
              <Search />
              <input
                placeholder="Search assets"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <button
              className="text-link"
              onClick={() => setC('All')}
            >
              View All <ArrowRight />
            </button>
          </div>
        </div>

        <div className="shop-filter-row">
          {cats.map((x) => (
            <button
              className={c === x ? 'selected' : ''}
              onClick={() => setC(x)}
              key={x}
            >
              {x}
            </button>
          ))}
        </div>

        <div className="product-grid">
          {list.map((p) => (
            <ProductCard
              key={p.id}
              p={p}
              addCart={addCart}
              go={go}
            />
          ))}
        </div>

        {list.length === 0 && (
          <div className="empty">No products match your search.</div>
        )}
      </section>

      <div className="shop-newsletter">
        <div>
          <div className="section-tag">CREATOR NOTES</div>
          <h2>
            Creative tools.
            <br />
            <em>Made to move you.</em>
          </h2>
          <p>New packs and updates are added to our digital collection.</p>
        </div>

        <button
          className="btn btn-dark"
          onClick={() =>
            document.querySelector('.shop-products')?.scrollIntoView({
              behavior: 'smooth',
              block: 'start'
            })
          }
        >
          Browse products <ArrowRight />
        </button>
      </div>
    </main>
  );
}

function ProductCard({ p, addCart, go }) {
  return (
    <article className="product-card">
      <button
        className="product-image"
        onClick={() => go('/luts-vfx/product/' + p.id)}
      >
        <img src={p.image} alt={p.title} />

        {p.badge && <span className="badge">{p.badge}</span>}

        <span className="quick-view">
          Quick view <ArrowUpRight />
        </span>
      </button>

      <div className="product-info">
        <span className="product-cat">{p.category}</span>
        <h3>{p.title}</h3>
        <p>{p.desc}</p>

        <div className="product-bottom">
          <strong>{money(p.price)}</strong>
          <button
            className="buy-small"
            onClick={() => addCart(p)}
          >
            <ShoppingCart size={15} /> Buy Now
          </button>
        </div>
      </div>
    </article>
  );
}

function ProductDetail({ products, id, addCart, go }) {
  const p = products.find((x) => x.id === id) || products[0];
  const [qty, setQty] = useState(1);

  return (
    <main className="product-detail">
      <div className="crumb">
        <a onClick={() => go('/')}>Home</a> /
        <a onClick={() => go('/luts-vfx')}> LUTs & VFX</a> /
        {p.category} / {p.title}
      </div>

      <div className="detail-grid">
        <div className="detail-media">
          <img
            src={p.image}
            alt={p.title}
            onError={(event) => setImageFallback(event, 'ref-product.jpg')}
          />
          <div className="before-after">
            <span>PREVIEW</span>
            <span>COLOR / SOUND / ASSET</span>
          </div>
        </div>

        <div className="detail-info">
          <span className="pill">{p.category}</span>
          <h1>{p.title}</h1>
          <p>{p.desc}</p>

          <div className="rating">
            <span>★★★★★</span> 4.9 (236 reviews)
          </div>

          <div className="price-large">{money(p.price)}</div>

          <div className="detail-perks">
            <div>
              <Download />
              <span>
                Instant
                <br />
                Download
              </span>
            </div>
            <div>
              <Clock />
              <span>
                Lifetime
                <br />
                Access
              </span>
            </div>

                        <div>
              <Package />
              <span>
                Works in
                <br />
                Major Apps
              </span>
            </div>
          </div>

          <div className="detail-actions">
            <div className="qty">
              <button onClick={() => setQty(Math.max(1, qty - 1))}>
                <Minus />
              </button>
              {qty}
              <button onClick={() => setQty(qty + 1)}>
                <Plus />
              </button>
            </div>

            <button
              className="btn btn-outline"
              onClick={() => {
                for (let i = 0; i < qty; i++) addCart(p);
              }}
            >
              Add to Cart
            </button>

            <button
              className="btn btn-gold"
              onClick={() => {
                for (let i = 0; i < qty; i++) addCart(p);
                go('/luts-vfx');
              }}
            >
              <ShoppingCart /> Buy Now
            </button>
          </div>

          <div className="works-with">
            <span>Works with</span>
            <b>Pr</b>
            <b>Ae</b>
            <b>Ps</b>
            <b>Lr</b>
            <b>FCP</b>
            <b>DaVinci</b>
          </div>
        </div>
      </div>

      <div className="detail-tabs">
        <button className="active">Overview</button>
        <button>What’s Included</button>
        <button>Reviews (236)</button>
      </div>

      <div className="detail-overview">
        <h3>About this pack</h3>
        <p>
          A curated collection designed to help your creative work look and
          feel polished. Instant access after the purchase workflow is
          completed.
        </p>
      </div>

      <div className="related">
        <h2>More creative tools</h2>
        <div className="product-grid">
          {products
            .filter((x) => x.id !== p.id)
            .slice(0, 3)
            .map((x) => (
              <ProductCard
                p={x}
                key={x.id}
                addCart={addCart}
                go={go}
              />
            ))}
        </div>
      </div>
    </main>
  );
}

function CartDrawer({ cart, setCart, total, onClose, checkout }) {
  return (
    <div className="drawer-back" onClick={onClose}>
      <aside
        className="cart-drawer"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="drawer-head">
          <h2>Your cart</h2>
          <button onClick={onClose}>
            <X />
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="empty">Your cart is empty.</div>
        ) : (
          <>
            <div className="cart-items">
              {cart.map((p) => (
                <div className="cart-item" key={p.id}>
                  <img src={p.image} />

                  <div>
                    <strong>{p.title}</strong>
                    <small>{p.category}</small>

                    <div className="cart-qty">
                      <button
                        onClick={() =>
                          setCart((c) =>
                            c.map((x) =>
                              x.id === p.id
                                ? { ...x, qty: Math.max(1, x.qty - 1) }
                                : x
                            )
                          )
                        }
                      >
                        <Minus />
                      </button>

                      {p.qty}

                      <button
                        onClick={() =>
                          setCart((c) =>
                            c.map((x) =>
                              x.id === p.id
                                ? { ...x, qty: x.qty + 1 }
                                : x
                            )
                          )
                        }
                      >
                        <Plus />
                      </button>

                      <button
                        className="remove"
                        onClick={() =>
                          setCart((c) => c.filter((x) => x.id !== p.id))
                        }
                      >
                        <Trash2 />
                      </button>
                    </div>
                  </div>

                  <b>{money(p.price * p.qty)}</b>
                </div>
              ))}
            </div>

            <div className="cart-footer">
              <div>
                <span>Subtotal</span>
                <strong>{money(total)}</strong>
              </div>

              <small>
                Digital items. Checkout is demo mode; no payment is processed.
              </small>

              <button
                className="btn btn-dark full"
                onClick={checkout}
              >
                Continue checkout <ArrowRight />
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

function Admin({
  products,
  setProducts,
  services,
  setServices,
  projects,
  setProjects,
  bookings,
  setBookings,
  messages,
  setMessages,
  orders,
  setOrders,
  admin,
  setAdmin,
  go,
  notify
}) {
  const [tab, setTab] = useState('overview');
  const [login, setLogin] = useState({
    email: '',
    password: ''
  });
  const [modal, setModal] = useState(null);
  const [editing, setEditing] = useState(null);
  const [query, setQuery] = useState('');

  const stats = [
    ['Bookings', bookings.length, Calendar],
    ['Products', products.length, Package],
    ['Orders', orders.length, ShoppingCart],
    ['Messages', messages.length, MessageSquare]
  ];

  if (!admin) {
    return (
      <main className="admin-login">
        <div className="login-card">
          <img src={A + 'venus-logo.png'} />
          <p className="section-tag">STUDIO MANAGEMENT</p>
          <h1>
            Admin <em>Portal</em>
          </h1>
          <p>
            Sign in to manage bookings, products, portfolio and studio
            enquiries.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();

              if (
                login.email === 'admin@venuscreation.com' &&
                login.password === 'venus123'
              ) {
                setAdmin(true);
                notify('Welcome to admin dashboard');
              } else {
                notify('Incorrect demo credentials');
              }
            }}
          >
            <label>
              Email
              <input
                type="email"
                value={login.email}
                onChange={(e) =>
                  setLogin({ ...login, email: e.target.value })
                }
              />
            </label>

            <label>
              Password
              <input
                type="password"
                value={login.password}
                onChange={(e) =>
                  setLogin({ ...login, password: e.target.value })
                }
              />
            </label>

            <button className="btn btn-dark full">
              Sign in <ArrowRight />
            </button>
          </form>

          <button className="text-link" onClick={() => go('/')}>
            ← Back to website
          </button>
        </div>
      </main>
    );
  }

  const menu = [
    ['overview', 'Overview', LayoutDashboard],
    ['bookings', 'Bookings', ClipboardList],
    ['products', 'Digital Shop', Package],
    ['portfolio', 'Portfolio', Image],
    ['services', 'Services', Camera],
    ['messages', 'Messages', MessageSquare],
    ['orders', 'Orders', ShoppingCart],
    ['settings', 'Settings', Settings]
  ];

  const addOrEdit = (kind, item) => {
    setEditing(item || null);
    setModal(kind);
  };

  const saveItem = (kind, v) => {
    if (kind === 'product') {
      setProducts((list) =>
        editing
          ? list.map((x) =>
              x.id === editing.id ? { ...v, id: editing.id } : x
            )
          : [{ ...v, id: 'p-' + Date.now() }, ...list]
      );
    }

    if (kind === 'project') {
      setProjects((list) =>
        editing
          ? list.map((x) =>
              x.id === editing.id ? { ...v, id: editing.id } : x
            )
          : [{ ...v, id: 'w-' + Date.now() }, ...list]
      );
    }

    if (kind === 'service') {
      setServices((list) =>
        editing
          ? list.map((x) =>
              x.id === editing.id ? { ...v, id: editing.id } : x
            )
          : [{ ...v, id: 's-' + Date.now() }, ...list]
      );
    }

    setModal(null);
    notify(`${kind} saved`);
  };

  const remove = (kind, id) => {
    if (!confirm('Delete this item?')) return;

    if (kind === 'product') {
      setProducts((x) => x.filter((p) => p.id !== id));
    }

    if (kind === 'project') {
      setProjects((x) => x.filter((p) => p.id !== id));
    }

    if (kind === 'service') {
      setServices((x) => x.filter((p) => p.id !== id));
    }

    notify('Deleted');
  };

  return (
    <main className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <img src={A + 'venus-logo.png'} />
          <span>
            VENUS
            <br />
            <small>STUDIO ADMIN</small>
          </span>
        </div>

        <nav>
          {menu.map(([id, label, Icon]) => (
            <button
              className={tab === id ? 'active' : ''}
              onClick={() => setTab(id)}
              key={id}
            >
              <Icon size={18} />
              {label}
            </button>
          ))}
        </nav>

        <div className="admin-user">
          <div className="avatar">VC</div>
          <div>
            <b>Studio Admin</b>
            <small>Administrator</small>
          </div>
          <button
            onClick={() => {
              setAdmin(false);
              notify('Signed out');
            }}
          >
            <LogOut size={17} />
          </button>
        </div>

              </aside>

      <section className="admin-main">
        <div className="admin-top">
          <div>
            <span className="section-tag">
              VENUS CREATIONS / CONTROL CENTER
            </span>
            <h1>{menu.find((x) => x[0] === tab)?.[1]}</h1>
          </div>

          <div className="admin-top-actions">
            <button
              className="btn btn-outline"
              onClick={() => go('/')}
            >
              View Website <ArrowUpRight />
            </button>
            <div className="admin-avatar">VC</div>
          </div>
        </div>

        {tab === 'overview' && (
          <>
            <div className="stat-cards">
              {stats.map(([n, v, Icon]) => (
                <div className="admin-stat" key={n}>
                  <div className="stat-icon">
                    <Icon />
                  </div>
                  <span>{n}</span>
                  <strong>{v}</strong>
                  <small>Current records</small>
                </div>
              ))}
            </div>

            <div className="admin-columns">
              <div className="admin-panel">
                <div className="panel-head">
                  <h3>Recent bookings</h3>
                  <button onClick={() => setTab('bookings')}>
                    View all <ArrowRight />
                  </button>
                </div>

                {bookings.slice(0, 5).map((b) => (
                  <div className="list-row" key={b.id}>
                    <div className="list-avatar">
                      {b.name?.slice(0, 1) || 'B'}
                    </div>

                    <div className="list-info">
                      <b>{b.name}</b>
                      <small>
                        {b.service} · {b.date || 'Date not set'}
                      </small>
                    </div>

                    <span
                      className={
                        'status ' + (b.status || 'Pending').toLowerCase()
                      }
                    >
                      {b.status || 'Pending'}
                    </span>
                  </div>
                ))}

                {bookings.length === 0 && (
                  <div className="empty">
                    New booking requests will appear here.
                  </div>
                )}
              </div>

              <div className="admin-panel">
                <div className="panel-head">
                  <h3>Quick actions</h3>
                </div>

                <div className="quick-actions">
                  <button onClick={() => addOrEdit('product')}>
                    <Plus /> Add digital product
                  </button>
                  <button onClick={() => addOrEdit('project')}>
                    <Plus /> Add portfolio project
                  </button>
                  <button onClick={() => setTab('bookings')}>
                    <ClipboardList /> Review bookings
                  </button>
                  <button onClick={() => setTab('messages')}>
                    <MessageSquare /> Check messages
                  </button>
                </div>

                <div className="panel-note">
                  <ChartNoAxesCombined />
                  <div>
                    <b>Dashboard overview</b>
                    <p>
                      Records are stored locally in this browser. Export /
                      backup can be added with a production backend.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {tab === 'bookings' && (
          <AdminTable
            title="Booking enquiries"
            search={query}
            setSearch={setQuery}
            columns={['Customer', 'Service', 'Date', 'Location', 'Status']}
            rows={bookings
              .filter((b) =>
                `${b.name} ${b.service} ${b.phone}`
                  .toLowerCase()
                  .includes(query.toLowerCase())
              )
              .map((b) => ({
                id: b.id,
                cells: [
                  <>
                    <b>{b.name}</b>
                    <small>{b.phone} · {b.email}</small>
                  </>,
                  b.service,
                  b.date || '—',
                  b.location || '—',
                  <select
                    className="status-select"
                    value={b.status || 'Pending'}
                    onChange={(e) =>
                      setBookings((x) =>
                        x.map((y) =>
                          y.id === b.id
                            ? { ...y, status: e.target.value }
                            : y
                        )
                      )
                    }
                  >
                    <option>Pending</option>
                    <option>Contacted</option>
                    <option>Confirmed</option>
                    <option>Completed</option>
                    <option>Cancelled</option>
                  </select>
                ],
                actions: (
                  <button
                    className="table-action"
                    onClick={() => setModal({ type: 'booking', data: b })}
                  >
                    <Eye />
                  </button>
                )
              }))}
            empty="No booking requests yet."
          />
        )}

        {tab === 'products' && (
          <AdminTable
            title="Digital products"
            search={query}
            setSearch={setQuery}
            add={() => addOrEdit('product')}
            columns={['Product', 'Category', 'Price', 'Actions']}
            rows={products
              .filter((p) =>
                `${p.title} ${p.category}`
                  .toLowerCase()
                  .includes(query.toLowerCase())
              )
              .map((p) => ({
                id: p.id,
                cells: [
                  <>
                    <b>{p.title}</b>
                    <small>{p.desc}</small>
                  </>,
                  p.category,
                  money(p.price)
                ],
                actions: (
                  <>
                    <button
                      className="table-action"
                      onClick={() => addOrEdit('product', p)}
                    >
                      <Edit />
                    </button>
                    <button
                      className="table-action danger"
                      onClick={() => remove('product', p.id)}
                    >
                      <Trash2 />
                    </button>
                  </>
                )
              }))}
            empty="No products."
          />
        )}

        {tab === 'portfolio' && (
          <AdminTable
            title="Portfolio projects"
            search={query}
            setSearch={setQuery}
            add={() => addOrEdit('project')}
            columns={['Project', 'Category', 'Year', 'Actions']}
            rows={projects
              .filter((p) =>
                `${p.title} ${p.category}`
                  .toLowerCase()
                  .includes(query.toLowerCase())
              )
              .map((p) => ({
                id: p.id,
                cells: [
                  <>
                    <b>{p.title}</b>
                    <small>{p.image}</small>
                  </>,
                  p.category,
                  p.year
                ],
                actions: (
                  <>
                    <button
                      className="table-action"
                      onClick={() => addOrEdit('project', p)}
                    >
                      <Edit />
                    </button>
                    <button
                      className="table-action danger"
                      onClick={() => remove('project', p.id)}
                    >
                      <Trash2 />
                    </button>
                  </>
                )
              }))}
            empty="No portfolio projects."
          />
        )}

        {tab === 'services' && (
          <AdminTable
            title="Services"
            search={query}
            setSearch={setQuery}
            add={() => addOrEdit('service')}
            columns={['Service', 'Description', 'Actions']}
            rows={services
              .filter((p) =>
                `${p.name} ${p.desc}`
                  .toLowerCase()
                  .includes(query.toLowerCase())
              )
              .map((p) => ({
                id: p.id,
                cells: [<b>{p.name}</b>, p.desc],
                actions: (
                  <>
                    <button
                      className="table-action"
                      onClick={() => addOrEdit('service', p)}
                    >
                      <Edit />
                    </button>
                    <button
                      className="table-action danger"
                      onClick={() => remove('service', p.id)}
                    >
                      <Trash2 />
                    </button>
                  </>
                )
              }))}
            empty="No services."
          />
        )}

        {tab === 'messages' && (
          <AdminTable
            title="Contact messages"
            search={query}
            setSearch={setQuery}
            columns={['Sender', 'Subject', 'Message', 'Status']}
            rows={messages
              .filter((m) =>
                `${m.name} ${m.subject} ${m.message}`
                  .toLowerCase()
                  .includes(query.toLowerCase())
              )
              .map((m) => ({
                id: m.id,
                cells: [
                  <>
                    <b>{m.name}</b>
                    <small>{m.email}</small>
                  </>,
                  m.subject || '—',
                  m.message,
                  <select
                    className="status-select"
                    value={m.status || 'Unread'}
                    onChange={(e) =>
                      setMessages((x) =>
                        x.map((y) =>
                          y.id === m.id
                            ? { ...y, status: e.target.value }
                            : y
                        )
                      )
                    }
                  >
                    <option>Unread</option>
                    <option>Read</option>
                    <option>Replied</option>
                  </select>
                ],
                actions: (
                  <button
                    className="table-action danger"
                    onClick={() =>
                      setMessages((x) => x.filter((y) => y.id !== m.id))
                    }
                  >
                    <Trash2 />
                  </button>
                )
              }))}
            empty="No messages yet."
          />
        )}

        {tab === 'orders' && (
          <AdminTable
            title="Digital orders"
            columns={['Order', 'Items', 'Total', 'Status']}
            rows={orders.map((o) => ({
              id: o.id,
              cells: [
                <b>{o.id}</b>,
                o.items?.map((x) => `${x.title} ×${x.qty}`).join(', '),
                money(o.total),
                <select
                  className="status-select"
                  value={o.status}
                  onChange={(e) =>
                    setOrders((x) =>
                      x.map((y) =>
                        y.id === o.id
                          ? { ...y, status: e.target.value }
                          : y
                      )
                    )
                  }
                >
                  <option>Pending</option>
                  <option>Paid</option>
                  <option>Fulfilled</option>
                  <option>Cancelled</option>
                </select>
              ]
            }))}
            empty="No orders yet."
          />
        )}

        {tab === 'settings' && (
          <div className="admin-panel settings-panel">
            <h3>Website settings</h3>
            <p>
              Demo website uses browser-local storage. You can reset seeded
              demo records below.
            </p>

            <div className="settings-grid">
              <div>
                <b>Administrator access</b>
                <span>
                  Demo-only authentication, not secure for deployment.
                </span>
                <button
                  className="btn btn-outline"
                  onClick={() => {
                    setAdmin(false);
                    notify('Signed out');
                  }}
                >
                  Sign out
                </button>
              </div>

              <div>
                <b>Reset demo data</b>
                <span>
                  Restore seeded products, services and portfolio items.
                  Booking/message/order records will be cleared.
                </span>

                <button
                  className="btn btn-dark"
                  onClick={() => {
                    if (confirm('Reset all local demo data?')) {
                      setProducts(seedProducts);
                      setServices(seedServices);
                      setProjects(seedProjects);
                      setBookings([]);
                      setMessages([]);
                      setOrders([]);
                      notify('Demo data reset');
                    }
                  }}
                >
                  Reset demo data
                </button>
              </div>
            </div>
          </div>
        )}

        {modal && typeof modal === 'string' && (
          <AdminEditModal
            kind={modal}
            item={editing}
            onClose={() => setModal(null)}
            onSave={(v) => saveItem(modal, v)}
          />
        )}

        {modal &&
          typeof modal === 'object' &&
          modal.type === 'booking' && (
            <div
              className="modal-back"
              onClick={() => setModal(null)}
            >
              <div
                className="modal"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  className="modal-close"
                  onClick={() => setModal(null)}
                >
                  <X />
                </button>

                <h2>Booking details</h2>

                <div className="booking-details">
                  {Object.entries(modal.data).map(([k, v]) => (
                    <div key={k}>
                      <small>{k}</small>
                      <b>
                        {typeof v === 'object' ? JSON.stringify(v) : v || '—'}
                      </b>
                    </div>
                  ))}
                </div>

                <button
                  className="btn btn-dark"
                  onClick={() =>
                    setBookings((x) =>
                      x.filter((y) => y.id !== modal.data.id)
                    )
                  }
                >
                  Delete request
                </button>
              </div>
            </div>
          )}
      </section>
    </main>
  );
}

function AdminTable({
  title,
  columns,
  rows,
  search,
  setSearch,
  add,
  empty
}) {
  return (
    <div className="admin-panel table-panel">
      <div className="panel-head">
        <h3>{title}</h3>

        {add && (
          <button className="btn btn-dark" onClick={add}>
            <Plus /> Add New
          </button>
        )}
      </div>

      {search !== undefined && (
        <div className="table-search">
          <Search />
          <input
            placeholder="Search records…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      )}

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              {columns.map((c) => (
                <th key={c}>{c}</th>
              ))}
              {rows.some((r) => r.actions) && <th>Actions</th>}
            </tr>
          </thead>

          <tbody>
            {rows.map((r) => (
              <tr key={r.id}>
                {r.cells.map((c, i) => (
                  <td key={i}>{c}</td>
                ))}
                {r.actions && (
                  <td className="actions-cell">{r.actions}</td>
                )}
              </tr>
            ))}
          </tbody>
        </table>

        {rows.length === 0 && <div className="empty">{empty}</div>}
      </div>
    </div>
  );
}

function AdminEditModal({ kind, item, onClose, onSave }) {
  const isProduct = kind === 'product';
  const isProject = kind === 'project';

  const initial = isProduct
    ? {
        title: '',
        category: 'LUTs',
        desc: '',
        price: '',
        image: '',
        count: '',
        badge: ''
      }
    : isProject
    ? {
        title: '',
        category: 'Wedding',
        image: '',
        year: new Date().getFullYear() + ''
      }
    : {
        name: '',
        desc: '',
        icon: 'camera'
      };

  const [v, setV] = useState(item || initial);

  const fields = isProduct
    ? [
        ['title', 'Product name'],
        ['category', 'Category'],
        ['desc', 'Description'],
        ['price', 'Price'],
        ['image', 'Image URL'],
        ['count', 'Included items'],
        ['badge', 'Badge']
      ]
    : isProject
    ? [
        ['title', 'Project title'],
        ['category', 'Category'],
        ['image', 'Image URL'],
        ['year', 'Year']
      ]
    : [
        ['name', 'Service name'],
        ['desc', 'Description'],
        ['icon', 'Icon key']
      ];

  return (
    <div className="modal-back" onClick={onClose}>
      <div
        className="modal edit-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose}>
          <X />
        </button>

        <h2>{item ? 'Edit' : 'Add'} {kind}</h2>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSave({
              ...v,
              price: isProduct ? Number(v.price) : v.price
            });
          }}
        >
          {fields.map(([k, label]) => (
            <label key={k}>
              {label}

              {k === 'category' && (isProduct || isProject) ? (
                <select
                  value={v[k]}
                  onChange={(e) => setV({ ...v, [k]: e.target.value })}
                >
                  {(isProduct
                    ? [
                        'LUTs',
                        'SFX',
                        'Overlays',
                        'Presets',
                        'Transitions',
                        'Other Assets'
                      ]
                    : ['Wedding', 'Pre-Wedding', 'Event', 'Commercial']
                  ).map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
              ) : (
                <input
                  required={k === 'title' || k === 'name'}
                  value={v[k] || ''}
                  onChange={(e) => setV({ ...v, [k]: e.target.value })}
                  type={k === 'price' ? 'number' : 'text'}
                  step={k === 'price' ? '0.01' : undefined}
                />
              )}
            </label>
          ))}

          <button className="btn btn-dark full">
            Save changes <CheckCircle />
          </button>
        </form>
      </div>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App/>);