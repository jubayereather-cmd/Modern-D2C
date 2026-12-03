import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Copy,
  Minus,
  Plus,
  RotateCcw,
  ChevronDown,
  ChevronUp,
  AlertCircle,
} from 'lucide-react';
import {
  FINISH_OPTIONS,
  PRODUCT_TIERS,
  SHIPPING_OPTIONS,
  type FinishId,
  type ShippingId,
  type TierId,
} from '../data/products';

interface ExpressCheckoutProps {
  selectedTierId: TierId;
  onSelectTier: (tierId: TierId) => void;
}

interface ConfirmedOrder {
  orderNumber: string;
  createdAt: string;
  product: string;
  packageName: string;
  finishName: string;
  quantity: number;
  unitPrice: number;
  shippingLabel: string;
  shippingCost: number;
  subtotal: number;
  total: number;
  customerName: string;
  contact: string;
  address: string;
  webhookDispatched: boolean;
}

export function ExpressCheckout({
  selectedTierId,
  onSelectTier,
}: ExpressCheckoutProps) {
  const [finishId, setFinishId] = useState<FinishId>('obsidian');
  const [quantity, setQuantity] = useState<number>(1);
  const [shippingId, setShippingId] = useState<ShippingId>('us-ca');

  const [customerName, setCustomerName] = useState('');
  const [contact, setContact] = useState('');
  const [address, setAddress] = useState('');

  const [showWebhookConfig, setShowWebhookConfig] = useState(false);
  const [webhookUrl, setWebhookUrl] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(null);
  const [copiedReceipt, setCopiedReceipt] = useState(false);

  const selectedTier =
    PRODUCT_TIERS.find((t) => t.id === selectedTierId) ?? PRODUCT_TIERS[0];
  const selectedFinish =
    FINISH_OPTIONS.find((f) => f.id === finishId) ?? FINISH_OPTIONS[0];
  const selectedShipping =
    SHIPPING_OPTIONS.find((s) => s.id === shippingId) ?? SHIPPING_OPTIONS[0];

  const subtotal = selectedTier.price * quantity;
  const bundleSavings = selectedTier.compareAtPrice
    ? (selectedTier.compareAtPrice - selectedTier.price) * quantity
    : 0;
  const total = subtotal + selectedShipping.cost;

  const handleQuantityChange = (delta: number) => {
    setQuantity((prev) => Math.min(5, Math.max(1, prev + delta)));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const trimmedName = customerName.trim();
    const trimmedContact = contact.trim();
    const trimmedAddress = address.trim();

    if (trimmedName.length < 2) {
      setFormError('Please enter your full name for delivery.');
      return;
    }
    if (trimmedContact.length < 5) {
      setFormError('Please enter a valid email address or phone number.');
      return;
    }
    if (trimmedAddress.length < 8) {
      setFormError('Please enter a complete street address, city, and postal code.');
      return;
    }

    setIsSubmitting(true);

    const orderNum = `KC-${Math.floor(1000 + Math.random() * 9000)}`;
    const payload = {
      orderNumber: orderNum,
      product: 'KovaCarry Magnetic Dock',
      package: selectedTier.shortName,
      finish: selectedFinish.name,
      quantity,
      delivery: selectedShipping.label,
      name: trimmedName,
      phone: trimmedContact,
      address: trimmedAddress,
      total: `$${total.toFixed(2)}`,
    };

    let webhookDispatched = false;
    const cleanWebhook = webhookUrl.trim();
    if (cleanWebhook.startsWith('https://') || cleanWebhook.startsWith('http://')) {
      try {
        await fetch(cleanWebhook, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        webhookDispatched = true;
      } catch {
        webhookDispatched = false;
      }
    }

    setConfirmedOrder({
      orderNumber: orderNum,
      createdAt: new Date().toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
      }),
      product: 'KovaCarry Magnetic Modular Dock',
      packageName: selectedTier.name,
      finishName: selectedFinish.name,
      quantity,
      unitPrice: selectedTier.price,
      shippingLabel: selectedShipping.label,
      shippingCost: selectedShipping.cost,
      subtotal,
      total,
      customerName: trimmedName,
      contact: trimmedContact,
      address: trimmedAddress,
      webhookDispatched,
    });

    setIsSubmitting(false);
  };

  const handleReset = () => {
    setConfirmedOrder(null);
    setCustomerName('');
    setContact('');
    setAddress('');
    setQuantity(1);
    setFormError(null);
    setCopiedReceipt(false);
  };

  const handleCopyReceipt = async () => {
    if (!confirmedOrder) return;
    try {
      await navigator.clipboard.writeText(JSON.stringify(confirmedOrder, null, 2));
      setCopiedReceipt(true);
      setTimeout(() => setCopiedReceipt(false), 2000);
    } catch {
      setCopiedReceipt(false);
    }
  };

  return (
    <section id="order" className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="mb-10">
          <p className="text-xs font-medium tracking-wide text-zinc-400 mb-2">
            Direct Checkout · Ships Worldwide
          </p>
          <h2
            className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white"
            style={{ textWrap: 'balance' }}
          >
            Express Order Checkout
          </h2>
        </div>

        {confirmedOrder ? (
          <div className="rounded-2xl bg-zinc-900/70 border border-zinc-800 p-6 sm:p-10 max-w-3xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-800">
              <div className="flex items-start gap-3.5">
                <CheckCircle2
                  className="w-6 h-6 text-indigo-400 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    Order #{confirmedOrder.orderNumber} Confirmed — Preparing Shipment
                  </h3>
                  <p className="text-sm text-zinc-400 mt-1">
                    Captured {confirmedOrder.createdAt}
                    {confirmedOrder.webhookDispatched
                      ? ' · Synced to Google Sheets CRM webhook'
                      : ' · Express D2C order receipt generated'}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-8 py-6 border-b border-zinc-800 text-sm">
              <div className="space-y-2">
                <div className="text-xs font-medium text-zinc-400">
                  Configuration
                </div>
                <div className="font-semibold text-white">
                  {confirmedOrder.packageName}
                </div>
                <div className="text-zinc-300">
                  Finish: {confirmedOrder.finishName} · Qty {confirmedOrder.quantity}
                </div>
                <div className="text-zinc-400">
                  {confirmedOrder.shippingLabel}
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-medium text-zinc-400">
                  Recipient &amp; Destination
                </div>
                <div className="font-semibold text-white">
                  {confirmedOrder.customerName}
                </div>
                <div className="text-zinc-300">{confirmedOrder.contact}</div>
                <div className="text-zinc-400">{confirmedOrder.address}</div>
              </div>
            </div>

            <div className="py-6 space-y-2 text-sm">
              <div className="flex justify-between text-zinc-400">
                <span>
                  Subtotal ({confirmedOrder.quantity} × $
                  {confirmedOrder.unitPrice.toFixed(2)})
                </span>
                <span className="font-mono tabular-nums text-zinc-200">
                  ${confirmedOrder.subtotal.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>Shipping</span>
                <span className="font-mono tabular-nums text-zinc-200">
                  ${confirmedOrder.shippingCost.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between pt-3 border-t border-zinc-800 text-base font-semibold text-white">
                <span>Total (USD)</span>
                <span className="font-mono text-lg tabular-nums">
                  ${confirmedOrder.total.toFixed(2)}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-2 bg-indigo-500 hover:bg-indigo-400 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors duration-150 cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Place Another Order</span>
              </button>

              <button
                type="button"
                onClick={handleCopyReceipt}
                className="inline-flex items-center gap-2 bg-zinc-950 hover:bg-zinc-900 border border-zinc-700 text-zinc-200 text-sm font-medium px-4 py-2.5 rounded-xl transition-colors duration-150 cursor-pointer whitespace-nowrap"
              >
                <Copy className="w-4 h-4" aria-hidden="true" />
                <span>{copiedReceipt ? 'Copied Receipt JSON' : 'Copy Order JSON'}</span>
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start"
          >
            <div className="lg:col-span-7 space-y-8">
              <div>
                <label className="block text-sm font-semibold text-white mb-3">
                  1. Select Hardware Bundle
                </label>
                <div className="grid sm:grid-cols-3 gap-3">
                  {PRODUCT_TIERS.map((tier) => {
                    const isChecked = tier.id === selectedTierId;
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => onSelectTier(tier.id)}
                        className={`p-4 rounded-xl border text-left transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                          isChecked
                            ? 'bg-indigo-500/10 border-indigo-500 text-white'
                            : 'bg-zinc-900/60 border-zinc-800 text-zinc-300 hover:border-zinc-700'
                        }`}
                      >
                        <div className="text-xs text-zinc-400 mb-1 truncate">
                          {tier.savingsLabel ?? 'Standard Pack'}
                        </div>
                        <div className="font-display font-semibold text-sm text-white truncate">
                          {tier.shortName}
                        </div>
                        <div className="font-mono text-base font-semibold text-indigo-400 mt-2 tabular-nums">
                          ${tier.price}.00
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-white mb-3">
                    2. Anodized Finish
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {FINISH_OPTIONS.map((finish) => {
                      const active = finish.id === finishId;
                      return (
                        <button
                          key={finish.id}
                          type="button"
                          onClick={() => setFinishId(finish.id)}
                          className={`flex items-center gap-2.5 px-3.5 py-3 rounded-xl border text-left transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                            active
                              ? 'bg-zinc-900 border-indigo-500 text-white'
                              : 'bg-zinc-900/50 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                          }`}
                        >
                          <span
                            className={`w-4 h-4 rounded-full border shrink-0 ${finish.swatchClass}`}
                            aria-hidden="true"
                          />
                          <span className="text-xs font-medium truncate">
                            {finish.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-white mb-3">
                    3. Quantity
                  </label>
                  <div className="inline-flex items-center rounded-xl border border-zinc-800 bg-zinc-900/60 p-1">
                    <button
                      type="button"
                      onClick={() => handleQuantityChange(-1)}
                      disabled={quantity <= 1}
                      aria-label="Decrease quantity"
                      className="w-10 h-10 flex items-center justify-center rounded-lg text-zinc-300 hover:bg-zinc-800 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span
                      className="w-12 text-center font-mono text-sm font-semibold text-white tabular-nums"
                      aria-live="polite"
                    >
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleQuantityChange(1)}
                      disabled={quantity >= 5}
                      aria-label="Increase quantity"
                      className="w-10 h-10 flex items-center justify-center rounded-lg text-zinc-300 hover:bg-zinc-800 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="space-y-4 pt-2 border-t border-zinc-800/80">
                <div className="text-sm font-semibold text-white">
                  4. Shipping Destination &amp; Contact
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="tName"
                      className="block text-xs font-medium text-zinc-400 mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="tName"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Jordan Taylor"
                      className="w-full rounded-xl bg-zinc-900/80 border border-zinc-800 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 px-4 py-3 text-sm text-white placeholder:text-zinc-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="tContact"
                      className="block text-xs font-medium text-zinc-400 mb-1.5"
                    >
                      Email or Phone
                    </label>
                    <input
                      id="tContact"
                      type="text"
                      required
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="jordan@studio.co or +1 (415) 555-0148"
                      className="w-full rounded-xl bg-zinc-900/80 border border-zinc-800 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 px-4 py-3 text-sm text-white placeholder:text-zinc-500"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="tRegion"
                      className="block text-xs font-medium text-zinc-400 mb-1.5"
                    >
                      Shipping Region
                    </label>
                    <select
                      id="tRegion"
                      value={shippingId}
                      onChange={(e) => setShippingId(e.target.value as ShippingId)}
                      className="w-full rounded-xl bg-zinc-900/80 border border-zinc-800 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 px-4 py-3 text-sm text-white cursor-pointer"
                    >
                      {SHIPPING_OPTIONS.map((option) => (
                        <option key={option.id} value={option.id}>
                          {option.label} ($
                          {option.cost.toFixed(2)})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="tAddress"
                      className="block text-xs font-medium text-zinc-400 mb-1.5"
                    >
                      Street Address, City &amp; Postal Code
                    </label>
                    <input
                      id="tAddress"
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="410 Pine St, Seattle, WA 98101"
                      className="w-full rounded-xl bg-zinc-900/80 border border-zinc-800 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 px-4 py-3 text-sm text-white placeholder:text-zinc-500"
                    />
                  </div>
                </div>

                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => setShowWebhookConfig((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-zinc-200 transition-colors cursor-pointer"
                  >
                    <span>Optional: Connect Google Sheets Apps Script Webhook</span>
                    {showWebhookConfig ? (
                      <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                  </button>

                  {showWebhookConfig && (
                    <div className="mt-3">
                      <input
                        type="url"
                        value={webhookUrl}
                        onChange={(e) => setWebhookUrl(e.target.value)}
                        placeholder="https://script.google.com/macros/s/.../exec"
                        aria-label="Google Apps Script Web App URL"
                        className="w-full rounded-xl bg-zinc-900/80 border border-zinc-800 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 px-4 py-2.5 text-xs font-mono text-zinc-200 placeholder:text-zinc-500"
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-zinc-900/70 border border-zinc-800 p-6 sm:p-8 sticky top-24">
                <h3 className="font-display text-lg font-semibold text-white pb-4 border-b border-zinc-800">
                  Order Summary
                </h3>

                <div className="py-5 space-y-3 text-sm border-b border-zinc-800">
                  <div className="flex items-baseline justify-between gap-4">
                    <div>
                      <div className="font-semibold text-white">
                        {selectedTier.name}
                      </div>
                      <div className="text-xs text-zinc-400 mt-0.5">
                        {selectedFinish.name} · Qty {quantity}
                      </div>
                    </div>
                    <span className="font-mono text-white tabular-nums">
                      ${subtotal.toFixed(2)}
                    </span>
                  </div>

                  {bundleSavings > 0 && (
                    <div className="flex items-baseline justify-between text-xs text-indigo-300">
                      <span>Bundle Discount Applied</span>
                      <span className="font-mono tabular-nums">
                        -${bundleSavings.toFixed(2)}
                      </span>
                    </div>
                  )}

                  <div className="flex items-baseline justify-between text-zinc-400">
                    <div>
                      <div>{selectedShipping.label}</div>
                      <div className="text-xs text-zinc-500">
                        Est. delivery: {selectedShipping.eta}
                      </div>
                    </div>
                    <span className="font-mono text-zinc-200 tabular-nums shrink-0">
                      {selectedShipping.cost === 0
                        ? '$0.00'
                        : `$${selectedShipping.cost.toFixed(2)}`}
                    </span>
                  </div>
                </div>

                <div className="py-5 flex items-baseline justify-between">
                  <span className="text-sm font-medium text-zinc-300">
                    Total (USD)
                  </span>
                  <span className="font-mono text-2xl font-bold text-white tabular-nums">
                    ${total.toFixed(2)}
                  </span>
                </div>

                {formError && (
                  <div
                    role="alert"
                    className="mb-4 flex items-start gap-2.5 rounded-xl bg-red-950/60 border border-red-800/80 px-4 py-3 text-xs text-red-200"
                  >
                    <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                    <span>{formError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-indigo-500 hover:bg-indigo-400 disabled:opacity-60 text-white font-semibold py-3.5 px-6 rounded-xl transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-900"
                >
                  {isSubmitting
                    ? 'Processing Order…'
                    : `Place Demo Order — $${total.toFixed(2)}`}
                </button>

                <p className="text-xs text-zinc-500 mt-4 leading-relaxed">
                  30-day risk-free return window and 2-year replacement warranty
                  included on every order.
                </p>
              </div>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
