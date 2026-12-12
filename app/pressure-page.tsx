'use client';

import { useState } from 'react';
import { sets, bowls, amberBowl, money, contents, type BowlSet } from './sets';

import CheckoutForm from '@/components/CheckoutForm';
import PayOnDelivery from '@/components/PayOnDelivery';

const features = [
  ['Airtight & leak-proof seal', 'Secure locking lids keep air out and freshness in, so soups, sauces, and liquids stay put.'],
  ['12-piece complete set', 'Four square, four round, and four rectangular containers cover meal prep, leftovers, snacks, and family meals.'],
  ['Premium borosilicate glass', 'A clean, non-porous surface does not absorb food smells or stain over time.'],
  ['Microwave, oven & freezer safe', 'Go straight from storage to reheating or cooking without switching containers.'],
  ['Save money on food waste', 'Keep meals fresher for longer instead of throwing away spoiled leftovers.'],
  ['BPA-free & food-safe', 'Store and reheat your food with confidence, without the concerns of plastic containers.'],
  ['Space-saving stackable design', 'The pieces stack neatly in your fridge, freezer, or cabinets to save space.'],
  ['Dishwasher safe & easy to clean', 'No staining, no lingering odors, and no scrubbing required after every meal.'],
];

const boxItems = ['4 square containers', '4 round containers', '4 rectangular containers', '12 airtight locking lids', 'Borosilicate glass', 'Freezer safe', 'Microwave safe', 'Dishwasher safe'];
const specs = [
  ['Set size', '12 pieces'],
  ['Sizes', '4 square, 4 round, 4 rectangular'],
  ['Material', 'Borosilicate glass'],
  ['Lid style', 'Four-clip airtight seal'],
  ['Use', 'Freezer, microwave, and dishwasher safe'],
  ['Capacity range', '150 ml to 1040 ml'],
  ['Delivery', 'Pay on delivery across Nigeria'],
];

function CheckIcon() {
  return <svg className="h-6 w-6 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" strokeWidth="1.8" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="m8 12 2.5 2.5L16 9" /></svg>;
}

const imagePath = (id: number) => '/bowls/' + id + '.webp' + (id === 9 ? '?v=rhombus' : '');

export default function PressurePage() {
  const [selected, setSelected] = useState(sets[0]);
  const [photo, setPhoto] = useState(0);
  const [amber, setAmber] = useState(false);
  const designs = [bowls[0], amberBowl];
  const visibleBowls = amber ? [amberBowl, ...bowls.slice(1)] : bowls;
  const design = selected.mix[0] ? visibleBowls[0].name : '';
  function choose(item: BowlSet) {
    setSelected(item);
    setPhoto(0);
  }

  const alternative = amber ? bowls[0] : amberBowl;
  const photos = selected.mix.length
    ? visibleBowls.flatMap((bowl, size) => selected.mix[size] ? bowl.photos.map((id, index) => ({
        src: imagePath(id), size, alt: bowl.name + ' · ' + bowl.size + ', photo ' + (index + 1),
      })) : [])
    : [
        { src: '/glass-set-scale.webp', size: -1, alt: 'Round, square and rectangular bowls stacked on a kitchen counter for size comparison. Video caption reads “It’s on a huge sale now”.' },
        { src: '/glass-set-stack.jpg', size: -1, alt: 'Kitchen Classics · stack' },
        { src: '/glass-set-box.jpg', size: -1, alt: 'Kitchen Classics · box' },
      ];

  if (selected.mix[0]) {
    photos.splice(1, 0, {
      src: imagePath(alternative.photos[0]), size: 0,
      alt: alternative.name + ' · 1 L option',
    });
  }

  return (
    <div className="storefront">
      <header className="site-header"><div className="shell header-inner"><a className="logo" href="#top">Ruach <span>Store</span></a><nav className="site-nav" aria-label="Main navigation"><a href="#sizes">Browse sets</a><a href="#order">Order now</a></nav><a className="header-cta" href="#sizes">Get yours <span aria-hidden="true">↗</span></a></div></header>
      <main id="top">
        <section className="shell catalogue" id="sizes">
          <div className="catalogue-title">
            <div>
              <p className="eyebrow">Glass food storage sets</p>
              <h1>What’s cooking <em>this week?</em></h1>
            </div>
            <p>Free nationwide delivery · Pay on delivery</p>
          </div>
          <div className="set-tabs" aria-label="Choose bowl count">
            {[6, 8, 12].map(count => (
              <button key={count} aria-pressed={selected.count === count}
                onClick={() => choose(sets.find(item => item.count === count)!)}>
                {count} bowls
              </button>
            ))}
          </div>
          <div className="shop-grid">
            <div className="gallery">
              <img className="main-photo" src={photos[photo].src} alt={photos[photo].alt} />
              <div className="photo-strip">
                {photos.map((item, index) => (
                  <button key={item.src} aria-pressed={photo === index} aria-label={item.alt}
                    onClick={() => setPhoto(index)}>
                    <img src={item.src} alt="" style={{objectFit: 'contain'}} />
                  </button>
                ))}
              </div>
            </div>
            <div>
              <div className="set-list">
                {sets.filter(item => item.count === selected.count).map(item => (
                  <button key={item.id} aria-pressed={item === selected} onClick={() => choose(item)}>
                    <strong>{item.name}</strong><b>{money(item.price)}</b>
                    <small>{contents(item).split(' · ').map(line => <span key={line} style={{display: 'block'}}>{line}</span>)}</small>
                  </button>
                ))}
              </div>
              <div className="summary" aria-live="polite">
                <p>{selected.use}</p>
                {Boolean(selected.mix[0]) && (
                  <fieldset id="bowl-style" className="bowl-choice">
                    <legend>Choose your 1-litre bowls</legend>
                    {designs.map((option, i) => (
                      <label key={option.name}>
                        <input type="radio" name="bowl-design" checked={amber === (i === 1)}
                          onChange={() => { setPhoto(0); setAmber(i === 1); }} />
                        <img src={imagePath(option.photos[0])} alt="" />
                        <span>{i ? 'Rhombus' : 'Ribbed'}<br />{i ? 'Amber lid' : 'Coral lid'}</span>
                      </label>
                    ))}
                  </fieldset>
                )}
                <div className="sizes-included">
                  {selected.mix.map((qty, i) => qty > 0 && (
                    <button key={i} onClick={() => setPhoto(photos.findIndex(item => item.size === i))}>
                      <img style={{objectFit: 'contain'}} src={imagePath(visibleBowls[i].photos[0])} alt={visibleBowls[i].name} />
                      {qty} bowls<br />{bowls[i].size} each
                    </button>
                  ))}
                </div>
                <p><strong>{money(selected.price)}</strong> <del>{money(selected.regular)}</del>
                  <span>Save {money(selected.regular - selected.price)}</span>
                </p>
                <a href="#order" className="primary-button">Order {selected.count} bowls →</a>
              </div>
            </div>
          </div>
        </section>
        <details className="classic-info" id="features">
          <summary>Explore the original 12-piece set · Sizes, features and videos</summary>
        <section className="product-video-section"><div className="shell"><div className="section-intro centered"><p className="eyebrow">See the set in your kitchen</p><h2>Organized storage, <em>made simple.</em></h2><p>See why these 12 pieces are the sizes you will actually reach for every day.</p></div><video className="product-video" controls playsInline preload="metadata"><source src="/glass-storage-video.mp4" type="video/mp4" />Your browser does not support the video element.</video></div></section>
        <section className="product-video-section product-video-secondary"><div className="shell"><div className="section-intro centered"><p className="eyebrow">A closer look</p><h2>Fresh food, <em>less waste.</em></h2><p>See how the glass containers fit into everyday meal prep, leftovers, and a more organized kitchen.</p></div><video className="product-video" controls playsInline preload="metadata"><source src="/glass-storage-video-2.mp4" type="video/mp4" />Your browser does not support the video element.</video></div></section>
        <section className="feature-band"><div className="shell"><div className="section-intro"><p className="eyebrow">Features</p><h2>Everything your kitchen needs for <em>better storage.</em></h2><p>Save money, eat healthier, and enjoy a beautifully organized kitchen with less effort every day.</p></div><div className="feature-grid">{features.map(([title, description]) => <article className="feature-card" key={title}><div className="feature-icon"><CheckIcon /></div><div><h3>{title}</h3><p>{description}</p></div></article>)}</div></div></section>


        <section className="specs-section shell"><div className="section-intro"><p className="eyebrow">Vital kitchen information</p><h2>Glass that fits<br /><em>real life.</em></h2><p>Store leftovers, prep lunches, and reheat meals in the same durable containers without stains, trapped smells, or a cupboard full of mismatched pieces.</p></div><div className="specs-table">{specs.map(([label, value]) => <div className="spec-row" key={label}><span>{label}</span><strong>{value}</strong></div>)}</div></section>
        <section id="how-it-works" className="how-section shell"><div className="section-intro centered"><p className="eyebrow">Simple from the first use</p><h2>From fridge to table<br /><em>in three steps.</em></h2></div><div className="steps-grid"><article><span>01</span><h3>Prep and store</h3><p>Choose the shape and size that fits your meal, then snap the lid closed.</p></article><article><span>02</span><h3>Reheat with ease</h3><p>Move the glass from freezer to microwave without transferring food to another dish.</p></article><article><span>03</span><h3>Clean and stack</h3><p>Put the set in the dishwasher, then stack the pieces neatly for the next meal.</p></article></div><div className="diagram-wrap"><img src="/glass-set-hero.jpg" alt="12-piece borosilicate glass food storage container set" /><div><p className="eyebrow">A closer look</p><h3>Clear, clean, and ready<br />for every meal.</h3><p>The non-porous glass surface helps keep food tasting fresh while the locking lids help prevent leaks.</p></div></div></section>
        <section className="video-feature video-feature-dark"><div className="shell video-feature-inner"><div className="video-feature-copy"><p className="eyebrow">Made for everyday storage</p><h2>Fresh food,<br /><em>less clutter.</em></h2><p>Three useful shapes give you a reliable place for leftovers, snacks, sauces, and full meals.</p></div><div className="video-card"><img src="/glass-set-lifestyle.jpg" alt="Glass food storage containers organized in a kitchen" /></div></div></section>
        <section className="box-section shell"><div className="box-image"><img src="/glass-set-box.jpg" alt="Complete 12-piece glass food storage set" /></div><div className="box-copy"><p className="eyebrow">Please check the sizes</p><h2>Here&apos;s what<br /><em>you receive.</em></h2><p>Our set contains practical sizes for storing family meals, leftovers, and snacks.</p><ul>{boxItems.map((item) => <li key={item}><span>+</span>{item}</li>)}</ul></div></section>
        <section className="health-section"><div className="shell"><div className="section-intro centered"><p className="eyebrow">Vital health information</p><h2>Why glass belongs in your kitchen, <em>not plastic.</em></h2></div><div className="health-grid"><article><img src="/glass-set-box.jpg" alt="Clean glass containers with food" /><h3>No BPA, no hidden chemicals</h3><p>Borosilicate glass is a clean, non-porous material for storing and reheating meals with confidence.</p></article><article><img src="/glass-set-lifestyle.jpg" alt="Glass containers arranged in a kitchen" /><h3>No microplastics in your meals</h3><p>Glass does not break down or shed particles into food over time, even with repeated use.</p></article><article><img src="/glass-set-stack.jpg" alt="Stackable glass storage containers" /><h3>No stains, no trapped bacteria</h3><p>The smooth surface cleans completely every time, with no lingering odors from yesterday&apos;s meals.</p></article></div></div></section>
        <section className="video-feature video-feature-light"><div className="shell video-feature-inner"><div className="video-feature-copy"><p className="eyebrow">One more look</p><h2>Every piece<br /><em>has a place.</em></h2><p>Stack the shapes together, keep your fridge calm, and find the right container when you need it.</p></div><div className="video-card"><img src="/glass-set-stack.jpg" alt="Stacked glass food storage containers with lids" /></div></div></section>
        </details>
        <section className="review-section shell"><div className="section-intro centered"><p className="eyebrow">Reviews</p><h2>Loved by families across <em>Nigeria.</em></h2></div><div className="review-grid"><article><p>“My soups and stews stay fresh for days without leaking or smelling up the fridge. My kitchen finally looks organized.”</p><strong>Mrs. Funke Adeyemi</strong><span>Busy mum, Lagos</span></article><article><p>“I pack my kids&apos; lunches in them, reheat food straight in the microwave, and clean up takes seconds.”</p><strong>Mr. Emeka Okonkwo</strong><span>Father of three, Abuja</span></article><article><p>“They keep food fresh and stack neatly in my fridge. This set has become one of the best upgrades in my kitchen.”</p><strong>Mrs. Adaora Chukwu</strong><span>Port Harcourt</span></article></div></section>
        <section className="trust-section"><div className="shell"><div className="section-intro centered"><p className="eyebrow">Why order from us now?</p><h2>A safer, simpler way to <em>store food.</em></h2></div><div className="trust-grid"><article><strong>01</strong><h3>Trusted support</h3><p>Our customer care team stays available to guide and support you after you order.</p></article><article><strong>02</strong><h3>Free doorstep delivery</h3><p>We deliver straight to your doorstep at no extra cost across Nigeria.</p></article><article><strong>03</strong><h3>1-year warranty</h3><p>Your purchase is risk-free. Factory defects are covered by our warranty policy.</p></article><article><strong>04</strong><h3>Fast nationwide delivery</h3><p>Your set can arrive within 3 to 5 business days depending on your location.</p></article></div></div></section>
        <PayOnDelivery />
        <section id="order" className="order-section"><div className="shell"><div className="order-heading"><p className="eyebrow">Order your glass containers today</p><h2>Place your order and enjoy<br /><em>free delivery nationwide.</em></h2><p>Pay only when it arrives. We&apos;ll call to confirm your delivery details.</p></div><div className="order-card"><CheckoutForm selected={selected} design={design} /></div></div></section>
      </main>
      <footer><div className="shell footer-inner"><a className="logo" href="#top">Ruach <span>Store</span></a><p>© 2026 Ruach Store Ltd · Pay on delivery across Nigeria</p></div></footer>
    </div>
  );
}
