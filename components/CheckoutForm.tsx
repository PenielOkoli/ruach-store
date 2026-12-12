'use client';

import { useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

import { contents, money, type BowlSet } from '@/app/sets';

export default function CheckoutForm({ selected, design }: { selected: BowlSet; design: string }) {
  const [quantity, setQuantity] = useState(1);
  const total = selected.price * quantity;
  const description = selected.name + ' (' + selected.count + ' bowls)';
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [showModal, setShowModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!showModal || !dialog) return;

    dialog.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [showModal]);

  const handleInitialSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setShowModal(true);
  };

  const confirmAndSubmit = async () => {
    if (!formRef.current) return;

    setShowModal(false);
    setIsSubmitting(true);

    const formData = new FormData(formRef.current);
    const selectedOrder = { value: total, quantity };
    if (design) formData.set('1-litre bowl design', design);
    formData.set('Quantity', quantity + (quantity === 1 ? ' set of ' : ' sets of ') + description + ' · ' + contents(selected) + ' per set' + (design ? ' · 1 L: ' + design : '') + ' · ' + money(total));
    const eventId = crypto.randomUUID();

    if (selectedOrder) {
      window.fbq?.('track', 'InitiateCheckout', {
        currency: 'NGN',
        value: selectedOrder.value,
        num_items: selectedOrder.quantity,
        content_name: description,
        content_type: 'product',
      });
    }

    try {
      const response = await fetch('/api/order', {
        method: 'POST',
        body: JSON.stringify({
          set: selected.id,
          formData: Object.fromEntries(formData.entries()),
          value: selectedOrder?.value,
          quantity: selectedOrder?.quantity,
          phone: formData.get('Phone Number'),
          eventId,
        }),
        headers: { 'Content-Type': 'application/json' },
      });

      if (response.ok) {
        const params = new URLSearchParams({
          value: String(total),
          set: selected.id,
          quantity: String(selectedOrder?.quantity ?? 1),
          eventId,
        });
        router.push(`/thank-you?${params.toString()}`);
      } else {
        alert('There was a problem submitting your order. Please try again.');
        setIsSubmitting(false);
      }
    } catch (error) {
      console.error('Order submission failed:', error);
      alert('There was a problem submitting your order. Please try again.');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="checkout-form">

      {/* Confirmation Modal */}
      <dialog ref={dialogRef} className="order-confirmation" aria-labelledby="confirm-order-title" onCancel={() => setShowModal(false)} onClose={() => setShowModal(false)}>
            <h2 id="confirm-order-title" className="text-2xl font-extrabold text-center mb-4">Confirm Your Order</h2>
            <div className="space-y-4 text-sm md:text-base text-gray-700 text-center">
              <p>We spend a lot of money packaging orders and delivering products across Nigeria.</p>
              <p>To help us serve our customers better, we kindly ask that you only submit this order if you are ready to receive and pay for your {description} order for {money(total)} upon delivery.</p>
              <p className="text-red-600 font-semibold">If you are not ready to complete your purchase at this time, please click No and cancel your order.</p>
              <p className="text-green-600 font-semibold">If you are ready to receive and pay for your glass container set upon delivery, click Yes to continue.</p>
            </div>
            <div className="flex gap-4 mt-8">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="cancel-order w-1/2 py-3 rounded-lg border border-gray-300 text-gray-700 font-bold hover:bg-gray-50 transition-colors"
              >
                No
              </button>
              <button
                type="button"
                onClick={confirmAndSubmit}
                className="w-1/2 py-3 rounded-lg bg-orange-600 text-white font-bold hover:bg-orange-700 transition-colors shadow-md"
              >
                Yes, Submit
              </button>
            </div>
      </dialog>

      <form ref={formRef} onSubmit={handleInitialSubmit}>
        {/* Contact Info */}
        <div>
          <label htmlFor="full-name" className="block text-sm text-gray-700 mb-1">Your name</label>
          <input type="text" id="full-name" autoComplete="name" name="Full Name" required placeholder="Your Name" className="w-full p-3 border border-orange-300 rounded-lg focus:ring-2 focus:ring-orange-600 outline-none" />
        </div>

        <div>
          <label htmlFor="phone-number" className="block text-sm text-gray-700 mb-1">Your phone number</label>
          <input type="tel" id="phone-number" autoComplete="tel" name="Phone Number" required placeholder="08012345678" className="w-full p-3 border border-orange-300 rounded-lg focus:ring-2 focus:ring-orange-600 outline-none" />
        </div>

        <div>
          <label htmlFor="alternative-phone" className="block text-sm text-gray-700 mb-1">Alternative phone number (Optional)</label>
          <input type="tel" id="alternative-phone" autoComplete="off" name="Alternative Phone" placeholder="08012345678" className="w-full p-3 border border-orange-300 rounded-lg focus:ring-2 focus:ring-orange-600 outline-none" />
        </div>

        {/* Location Info */}
        <div>
          <label htmlFor="delivery-state" className="block text-sm text-gray-700 mb-1">Your state of delivery</label>
          <select id="delivery-state" autoComplete="address-level1" name="State" required className="w-full p-3 border border-orange-300 rounded-lg focus:ring-2 focus:ring-orange-600 outline-none bg-white">
            <option value="">Select your state</option>
            <option value="Abia">Abia</option>
            <option value="Adamawa">Adamawa</option>
            <option value="Akwa Ibom">Akwa Ibom</option>
            <option value="Anambra">Anambra</option>
            <option value="Bauchi">Bauchi</option>
            <option value="Bayelsa">Bayelsa</option>
            <option value="Benue">Benue</option>
            <option value="Borno">Borno</option>
            <option value="Cross River">Cross River</option>
            <option value="Delta">Delta</option>
            <option value="Ebonyi">Ebonyi</option>
            <option value="Edo">Edo</option>
            <option value="Ekiti">Ekiti</option>
            <option value="Enugu">Enugu</option>
            <option value="FCT - Abuja">FCT - Abuja</option>
            <option value="Gombe">Gombe</option>
            <option value="Imo">Imo</option>
            <option value="Jigawa">Jigawa</option>
            <option value="Kaduna">Kaduna</option>
            <option value="Kano">Kano</option>
            <option value="Katsina">Katsina</option>
            <option value="Kebbi">Kebbi</option>
            <option value="Kogi">Kogi</option>
            <option value="Kwara">Kwara</option>
            <option value="Lagos">Lagos</option>
            <option value="Nasarawa">Nasarawa</option>
            <option value="Niger">Niger</option>
            <option value="Ogun">Ogun</option>
            <option value="Ondo">Ondo</option>
            <option value="Osun">Osun</option>
            <option value="Oyo">Oyo</option>
            <option value="Plateau">Plateau</option>
            <option value="Rivers">Rivers</option>
            <option value="Sokoto">Sokoto</option>
            <option value="Taraba">Taraba</option>
            <option value="Yobe">Yobe</option>
            <option value="Zamfara">Zamfara</option>
          </select>
        </div>

        <div>
          <label htmlFor="delivery-city" className="block text-sm text-gray-700 mb-1">Your city</label>
          <input type="text" id="delivery-city" autoComplete="address-level2" name="City" required placeholder="Your city" className="w-full p-3 border border-orange-300 rounded-lg focus:ring-2 focus:ring-orange-600 outline-none" />
        </div>

        <div>
          <label htmlFor="delivery-address" className="block text-sm text-gray-700 mb-1">Detailed delivery address</label>
          <input type="text" id="delivery-address" autoComplete="street-address" name="Address" required placeholder="House number, street, landmark..." className="w-full p-3 border border-orange-300 rounded-lg focus:ring-2 focus:ring-orange-600 outline-none" />
        </div>

        <div>
          <strong>{description}</strong>
          <p>Each set includes {contents(selected)}.</p>
          {design && <p>1-litre bowls: {design} · <a href="#bowl-style" style={{textDecoration:'underline'}}>Change</a></p>}
          <a className="underline" href="#sizes">Change set</a>
          <label htmlFor="set-count" className="block mt-4">Number of sets</label>
          <select id="set-count" name="Quantity" className="w-full p-3" value={quantity}
            onChange={event => setQuantity(Number(event.target.value))}>
            {[1, 2, 3, 4].map(count => (
              <option key={count} value={count}>{count} {count === 1 ? 'set' : 'sets'} · {money(count * selected.price)}</option>
            ))}
          </select>
        </div>

        <button type="submit" disabled={isSubmitting} className="w-full bg-orange-600 text-white font-bold py-4 rounded-lg hover:bg-orange-700 transition-colors disabled:opacity-70 mt-6 shadow-md">
          {isSubmitting ? 'Processing Order...' : 'Order now · ' + money(total)}
        </button>
      </form>
    </div>
  );
}
