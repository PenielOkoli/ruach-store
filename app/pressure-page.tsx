'use client';

import { useState } from 'react';
import { sets, bowls, money, contents, type BowlSet } from './sets';

import CheckoutForm from '@/components/CheckoutForm';
import PayOnDelivery from '@/components/PayOnDelivery';

const features = [
  ['BPA-free glass', 'Your food rests against glass, which contains no BPA.'],
  ['Easy to wash', 'Smooth, non-porous glass makes it easy to wash away food residue.'],
  ['Odour resistance', 'Glass won’t absorb the smell of yesterday’s stew or pass it on to fresh fruit.'],
  ['Less food handling', 'See what’s inside without opening each bowl or touching the food.'],
  ['Prevent cross-contamination', 'Keep ready-to-eat meals covered and above raw meat in the fridge.'],
  ['Cool leftovers quickly', 'Divide a big pot of soup into shallow portions and refrigerate promptly.'],
];

const specs = [
  ['Set options', '6, 8 or 12 bowls'],
  ['6-bowl sets', '1.5 L, 2 L, 2.6 L or mixed sizes'],
  ['8-bowl sets', '1 L or mixed sizes'],
  ['Available large sizes', '1 L, 1.5 L, 2 L and 2.6 L'],
  ['12-bowl set', '150 ml to 1,040 ml'],
  ['Included', 'One lid per bowl'],
  ['Delivery', 'Pay on delivery across Nigeria'],
];

function CheckIcon() {
  return <svg className="h-6 w-6 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" strokeWidth="1.8" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="m8 12 2.5 2.5L16 9" /></svg>;
}

const imagePath = (id: number) => '/bowls/' + id + '.webp';

export default function PressurePage() {
  const [selected, setSelected] = useState(sets[0]);
  const [photo, setPhoto] = useState(0);
  function choose(item: BowlSet) {
    setSelected(item);
    setPhoto(0);
  }

  const photos = selected.mix.length
    ? bowls.flatMap((bowl, size) => selected.mix[size] ? bowl.photos.map((id, index) => ({
        src: imagePath(id), size, alt: bowl.name + ' · ' + bowl.size + ', photo ' + (index + 1),
      })) : []).sort((a, b) => Number(b.size === 3) - Number(a.size === 3))
    : [
        { src: '/glass-set-scale.webp', size: -1, alt: 'Round, square and rectangular bowls stacked on a kitchen counter for size comparison. Video caption reads “It’s on a huge sale now”.' },
        { src: '/glass-set-stack.jpg', size: -1, alt: 'Kitchen Classics · stack' },
        { src: '/glass-set-box.jpg', size: -1, alt: 'Kitchen Classics · box' },
      ];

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
                <div className="sizes-included">
                  {selected.mix.map((qty, i) => qty > 0 && (
                    <button key={i} onClick={() => setPhoto(photos.findIndex(item => item.size === i))}>
                      <img style={{objectFit: 'contain'}} src={imagePath(bowls[i].photos[0])} alt={bowls[i].name} />
                      {qty} bowls<br />{bowls[i].size} each
                    </button>
                  ))}
                </div>
                <p><strong>{money(selected.price)}</strong> {selected.regular > selected.price && <><del>{(selected.id === 'batch' || selected.id === 'bulk') && 'Reference price '}{money(selected.regular)}</del>
                  <span>Save {money(selected.regular - selected.price)}</span></>}
                </p>
                <a href="#order" className="primary-button">Order {selected.count} bowls →</a>
              </div>
            </div>
          </div>
        </section>
        <section id="features" className="product-video-section product-video-secondary"><div className="shell"><div className="section-intro centered"><p className="eyebrow">A closer look</p><h2>Fresh food, <em>less waste.</em></h2><p>See how the glass containers fit into everyday meal prep, leftovers, and a more organized kitchen.</p></div><video className="product-video" controls playsInline preload="metadata"><source src="/glass-storage-video-2.mp4" type="video/mp4" />Your browser does not support the video element.</video></div></section>
        <section className="feature-band"><div className="shell"><div className="section-intro"><p className="eyebrow">Food safety</p><h2>How glass helps you <em>store food safely.</em></h2><p>From sliced fruit to Sunday stew, here’s how to keep meals clean and covered.</p></div><div className="feature-grid">{features.map(([title, description]) => <article className="feature-card" key={title}><div className="feature-icon"><CheckIcon /></div><div><h3>{title}</h3><p>{description}</p></div></article>)}</div></div></section>
        <section className="specs-section shell"><div className="section-intro"><p className="eyebrow">Compare the sets</p><h2>Glass that fits<br /><em>real life.</em></h2><p>Choose six or eight larger bowls for full meals, or twelve smaller bowls for snacks, sauces and sides.</p></div><div className="specs-table">{specs.map(([label, value]) => <div className="spec-row" key={label}><span>{label}</span><strong>{value}</strong></div>)}</div></section>
        <section id="how-it-works" className="how-section shell"><div className="section-intro centered"><p className="eyebrow">Simple from the first use</p><h2>From fridge to table<br /><em>in three steps.</em></h2></div><div className="steps-grid"><article><span>01</span><h3>Prep and store</h3><p>Choose the shape and size that fits your meal, then snap the lid closed.</p></article><article><span>02</span><h3>Reheat with ease</h3><p>Check the care instructions for your bowl before reheating.</p></article><article><span>03</span><h3>Clean and stack</h3><p>Wash and dry the bowls, then stack them for the next meal.</p></article></div></section>
        <section className="video-feature video-feature-light">
          <div className="shell video-feature-inner">
            <div className="video-feature-copy">
              <p className="eyebrow">Everyday glass storage</p>
              <h2>Cook today.<br /><em>Pack tomorrow’s lunch.</em></h2>
              <p>Keep fruit ready for breakfast, portion out jollof rice for work and save the rest of the stew for dinner.</p>
            </div>
            <img src="/glass-kitchen-four.webp" width="1152" height="768" loading="lazy" style={{width:'100%',height:'auto'}} alt="Four glass bowls with fruit, jollof rice and chicken, stew, and beans in the 2.6 L bowl" />
          </div>
        </section>
        <section className="health-section">
          <div className="shell">
            <div className="section-intro centered">
              <p className="eyebrow">Explore our 6, 8 and 12-piece sets</p>
              <h2>Which size <em>fits your meals?</em></h2>
            </div>
            <div className="health-grid">
              {bowls.map((bowl, i) => (
                <article key={bowl.size}>
                  <img loading="lazy" style={{objectFit:'contain'}} src={imagePath([3,1,2,14][i])} alt={bowl.name} />
                  <h3>{bowl.size} · {['Fruit and snacks','Lunch and leftovers','Soups and stews','Bulk cooking'][i]}</h3>
                  <p>{bowl.name}</p>
                </article>
              ))}
            </div>
            {sets.filter(item => item.id === 'classic').map(item => (
              <a key={item.id} href="#sizes" onClick={() => choose(item)}
                style={{display:'flex', flexWrap:'wrap', alignItems:'center', justifyContent:'center', gap:24, marginTop:24, padding:20, background:'white', border:'1px solid var(--line)', color:'var(--ink)'}}>
                <img loading="lazy" src="/glass-set-scale.webp" alt="Kitchen Classics glass bowls stacked by shape" width="190" height="172" style={{maxWidth:'100%',height:'auto'}} />
                <div style={{flex:'1 1 260px'}}>
                  <h3 style={{fontSize:'clamp(1.3rem, 3vw, 2rem)',fontWeight:800,lineHeight:1.15}}>Or the Classic 12-piece combo</h3>
                  <p style={{marginBlock:10,color:'var(--muted)'}}>{contents(item)}</p>
                  <strong style={{color:'var(--green)'}}>{money(item.price)} · View set →</strong>
                </div>
              </a>
            ))}
            <p style={{textAlign:'center',marginTop:32}}><a className="primary-button" href="#sizes">Compare all sets ↑</a></p>
          </div>
        </section>
        {selected.count === 12 && (
          <details className="classic-info" id="kitchen-classics">
            <summary>Kitchen Classics · Watch the 12-bowl demo</summary>
            <section className="product-video-section">
              <div className="shell">
                <video className="product-video" controls playsInline preload="none" poster="/glass-set-scale.webp">
                  <source src="/glass-storage-video.mp4" type="video/mp4" />
                </video>
              </div>
            </section>
          </details>
        )}
        <section className="review-section shell"><div className="section-intro centered"><p className="eyebrow">Reviews</p><h2>Loved by families across <em>Nigeria.</em></h2></div><div className="review-grid"><article><p>“My soups and stews stay fresh for days without leaking or smelling up the fridge. My kitchen finally looks organized.”</p><strong>Mrs. Funke Adeyemi</strong><span>Busy mum, Lagos</span></article><article><p>“I pack my kids&apos; lunches in them, reheat food straight in the microwave, and clean up takes seconds.”</p><strong>Mr. Emeka Okonkwo</strong><span>Father of three, Abuja</span></article><article><p>“They keep food fresh and stack neatly in my fridge. This set has become one of the best upgrades in my kitchen.”</p><strong>Mrs. Adaora Chukwu</strong><span>Port Harcourt</span></article></div></section>
        <section className="trust-section"><div className="shell"><div className="section-intro centered"><p className="eyebrow">Why order from us now?</p><h2>A safer, simpler way to <em>store food.</em></h2></div><div className="trust-grid"><article><strong>01</strong><h3>Trusted support</h3><p>Our customer care team stays available to guide and support you after you order.</p></article><article><strong>02</strong><h3>Free doorstep delivery</h3><p>We deliver straight to your doorstep at no extra cost across Nigeria.</p></article><article><strong>03</strong><h3>1-year warranty</h3><p>Your purchase is risk-free. Factory defects are covered by our warranty policy.</p></article><article><strong>04</strong><h3>Fast nationwide delivery</h3><p>Your set can arrive within 3 to 5 business days depending on your location.</p></article></div></div></section>
        <PayOnDelivery />
        <section id="order" className="order-section"><div className="shell"><div className="order-heading"><p className="eyebrow">Order your glass containers today</p><h2>Place your order and enjoy<br /><em>free delivery nationwide.</em></h2><p>Pay only when it arrives. We&apos;ll call to confirm your delivery details.</p></div><div className="order-card"><CheckoutForm selected={selected} /></div></div></section>
      </main>
      <footer><div className="shell footer-inner"><a className="logo" href="#top">Ruach <span>Store</span></a><p>© 2026 Ruach Store Ltd · Pay on delivery across Nigeria</p></div></footer>
    </div>
  );
}
