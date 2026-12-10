import React, { useState } from 'react';
import { CheckCircle2, Gift, Minus, Plus, ShieldCheck, Trash2, X } from 'lucide-react';
import { formatEUR, type CartItem } from '../data/products';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClearCart,
}) => {
  const [orderCompleted, setOrderCompleted] = useState<string | null>(null);

  const subtotal = items.reduce((acc, item) => acc + item.size.price * item.quantity, 0);

  const handleCheckout = () => {
    const orderId = `KHP-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderCompleted(orderId);
    onClearCart();
  };

  const handleClose = () => {
    setOrderCompleted(null);
    onClose();
  };

  return (
    <>
      <div
        className={`drawer-overlay ${open ? 'open' : ''}`}
        onClick={handleClose}
        aria-hidden={!open}
      />

      <aside className={`cart-drawer ${open ? 'open' : ''}`} aria-label="Warenkorb">
        <div className="cart-header">
          <div>
            <span className="eyebrow">Maison Khepri Boutique</span>
            <h2 className="font-serif" style={{ fontSize: '1.6rem', fontWeight: 400, marginTop: '0.2rem' }}>
              Ihr Warenkorb
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Warenkorb schließen"
            style={{
              background: 'transparent',
              border: '1px solid var(--hairline)',
              width: 36,
              height: 36,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: 'var(--text-champagne)',
            }}
          >
            <X size={16} />
          </button>
        </div>

        <div className="cart-body">
          {orderCompleted ? (
            <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
              <CheckCircle2
                size={44}
                color="#00C2A8"
                strokeWidth={1.6}
                style={{ margin: '0 auto 1.2rem' }}
              />
              <p className="eyebrow">Bestellung bestätigt</p>
              <h3 className="font-serif" style={{ fontSize: '2rem', fontWeight: 800, margin: '0.6rem 0' }}>
                Vielen Dank für Ihr Vertrauen.
              </h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-sandstone)', lineHeight: 1.7 }}>
                Ihre Reservierung <strong style={{ color: '#ffffff' }}>{orderCompleted}</strong>{' '}
                wurde an unser Pariser Gravur-Atelier übermittelt. Ihr Travertin-Coffret wird
                innerhalb von 48 Stunden versichert zugestellt.
              </p>
              <button
                type="button"
                className="btn-outline"
                style={{ marginTop: '2rem' }}
                onClick={handleClose}
              >
                Weiter entdecken
              </button>
            </div>
          ) : items.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
              <p className="font-serif" style={{ fontSize: '1.5rem', color: 'var(--text-champagne)' }}>
                Ihr Warenkorb ist noch leer.
              </p>
              <p style={{ fontSize: '0.84rem', color: 'var(--text-sandstone)', marginTop: '0.6rem' }}>
                Entdecken Sie unsere nummerierten Extrait-de-Parfum-Kreationen oder gravieren Sie
                Ihren Flakon im 3D-Atelier.
              </p>
              <button
                type="button"
                className="btn-gold"
                style={{ marginTop: '1.8rem' }}
                onClick={handleClose}
              >
                Zur Kollektion
              </button>
            </div>
          ) : (
            <>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.7rem',
                  padding: '0.85rem 1rem',
                  background: 'rgba(255, 255, 255, 0.06)',
                  border: '1px solid var(--hairline)',
                  fontSize: '0.76rem',
                  color: '#ffffff',
                }}
              >
                <Gift size={16} color="#00C2A8" />
                <span>Inkl. handgefertigtem Gizeh-Coffret &amp; zwei 2 ml Extrait-Proben.</span>
              </div>

              {items.map((item) => (
                <div key={item.key} className="cart-item">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="cart-item-img"
                  />
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                      <h4 className="font-serif" style={{ fontSize: '1.3rem', fontWeight: 700 }}>
                        {item.product.name}
                      </h4>
                      <span className="font-serif" style={{ fontSize: '1.2rem', fontWeight: 700, color: '#ffffff' }}>
                        {formatEUR(item.size.price * item.quantity)}
                      </span>
                    </div>

                    <div style={{ fontSize: '0.72rem', color: 'var(--text-sandstone)' }}>
                      Extrait de Parfum · {item.size.label}
                    </div>

                    {item.engraving && (
                      <div
                        style={{
                          fontSize: '0.68rem',
                          fontWeight: 700,
                          color: item.product.palette.accent,
                          letterSpacing: '0.12em',
                          textTransform: 'uppercase',
                        }}
                      >
                        Gravur: „{item.engraving}“
                      </div>
                    )}

                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginTop: 'auto',
                        paddingTop: '0.5rem',
                      }}
                    >
                      <div
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          border: '1px solid var(--hairline)',
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, -1)}
                          aria-label="Menge verringern"
                          style={{
                            width: 28,
                            height: 28,
                            background: 'transparent',
                            border: 'none',
                            cursor: 'pointer',
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <Minus size={12} />
                        </button>
                        <span style={{ padding: '0 0.7rem', fontSize: '0.78rem' }}>
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, 1)}
                          aria-label="Menge erhöhen"
                          style={{
                            width: 28,
                            height: 28,
                            background: 'transparent',
                            border: 'none',
                            cursor: 'pointer',
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <Plus size={12} />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemove(item.key)}
                        aria-label="Artikel entfernen"
                        style={{
                          background: 'transparent',
                          border: 'none',
                          color: 'var(--text-sandstone)',
                          cursor: 'pointer',
                          padding: 4,
                        }}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>

        {items.length > 0 && !orderCompleted && (
          <div className="cart-footer">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '0.76rem',
                color: 'var(--text-sandstone)',
                marginBottom: '0.45rem',
              }}
            >
              <span>Versicherter Express-Kurier</span>
              <span style={{ color: '#00C2A8', fontWeight: 700 }}>Kostenfrei</span>
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'baseline',
                marginBottom: '1.25rem',
              }}
            >
              <span style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase' }}>
                Zwischensumme
              </span>
              <span className="font-serif" style={{ fontSize: '1.95rem', fontWeight: 800, color: '#ffffff' }}>
                {formatEUR(subtotal)}
              </span>
            </div>

            <button
              type="button"
              className="btn-gold"
              style={{ width: '100%' }}
              onClick={handleCheckout}
            >
              <span>Jetzt exklusiv bestellen</span>
            </button>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.45rem',
                marginTop: '0.85rem',
                fontSize: '0.68rem',
                color: 'var(--text-muted)',
              }}
            >
              <ShieldCheck size={13} />
              <span>Echtheitszertifikat &amp; verschlüsselte Abwicklung</span>
            </div>
          </div>
        )}
      </aside>
    </>
  );
};
