import React, { useEffect, useRef, useState } from 'react';
import { Copy, MessageCircle, Send, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { ORDER_CONTACTS } from '../config/contacts';
import { cartLineKey, formatPackageQuantity, formatVND, lineTotal } from '../utils/format';
import { formatOrderMessage } from '../utils/orderMessage';

type OrderChannel = keyof typeof ORDER_CONTACTS;
type CopyResult = { status: 'copied' | 'manual'; text: string; channel?: OrderChannel };

export const CheckoutModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const { language, t } = useLanguage();
  const { items, totalPrice } = useCart();
  const [name, setName] = useState('');
  const [comment, setComment] = useState('');
  const [copyResult, setCopyResult] = useState<CopyResult | null>(null);
  const [isCopying, setIsCopying] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  const orderText = formatOrderMessage({ items, language, name, comment, totalPrice });
  const currentResult = copyResult?.text === orderText ? copyResult : null;

  const copyOrder = async (channel?: OrderChannel) => {
    if (isCopying || items.length === 0) return;
    setIsCopying(true);
    setCopyResult(null);
    try {
      if (!window.isSecureContext || !navigator.clipboard?.writeText) {
        throw new Error('Clipboard unavailable');
      }
      await navigator.clipboard.writeText(orderText);
    } catch {
      setCopyResult({ status: 'manual', text: orderText, channel });
      return;
    } finally {
      setIsCopying(false);
    }
    setCopyResult({ status: 'copied', text: orderText });
    if (channel) window.location.assign(ORDER_CONTACTS[channel]);
  };

  const channelButton = (channel: OrderChannel, label: string, openLabel: string, icon: React.ReactNode) => {
    const className = 'print-button w-full min-h-12 px-4 py-3 bg-warm-chocolate hover:bg-warm-espresso text-cream-25 font-semibold rounded-lg flex items-center justify-center gap-2 transition-colors disabled:opacity-50';
    if (currentResult?.status === 'manual' && currentResult.channel === channel) {
      return <a href={ORDER_CONTACTS[channel]} className={className}>{icon}{openLabel}</a>;
    }
    return (
      <button type="button" onClick={() => void copyOrder(channel)}
        disabled={isCopying || items.length === 0} className={className}>
        {icon}{label}
      </button>
    );
  };

  return (
    <dialog ref={dialogRef} aria-labelledby="order-dialog-title"
      onCancel={(event) => {
        event.preventDefault();
        if (!isCopying) onClose();
      }}
      className="m-auto w-[calc(100%-1.5rem)] max-w-lg max-h-[94dvh] sm:max-h-[90dvh] overflow-hidden bg-cream-25 rounded-xl shadow-2xl border border-warm-border backdrop:bg-warm-dark/60 open:flex flex-col">
        <div className="flex shrink-0 items-center justify-between gap-3 px-5 sm:px-6 py-4 border-b border-warm-border/60 bg-cream-100/50">
          <div>
            <h2 id="order-dialog-title" className="font-serif text-2xl font-bold text-warm-dark">{t.checkoutTitle}</h2>
            <p className="text-xs text-warm-muted mt-1">{t.checkoutSubtitle}</p>
          </div>
          <button type="button" onClick={onClose} disabled={isCopying} autoFocus aria-label={t.closeCheckout}
            className="w-11 h-11 flex shrink-0 items-center justify-center rounded-full bg-cream-200/80 text-warm-muted hover:text-warm-dark disabled:opacity-50">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 sm:p-6 min-h-0 overflow-y-auto overscroll-contain space-y-4">
          <section aria-label={t.yourOrder} className="rounded-xl border border-warm-border bg-cream-25 p-4">
            <h3 className="font-serif text-xl font-bold text-warm-dark mb-3">{t.yourOrder}</h3>
            {items.length > 0 ? (
              <div className="divide-y divide-warm-border/55">
                {items.map((item) => {
                  const { product, variant, quantity } = item;
                  return (
                    <div key={cartLineKey(product.id, variant.id)} className="flex flex-wrap justify-between gap-x-4 gap-y-1 py-2.5 text-sm">
                      <div className="min-w-0">
                        <p className="font-semibold text-warm-dark">{product.name[language]}</p>
                        <p className="text-xs text-warm-muted">{variant.label[language]}</p>
                        <p className="text-xs text-warm-muted tabular-nums">
                          {formatPackageQuantity(quantity, language)} × {formatVND(variant.price)}
                        </p>
                      </div>
                      <span className="font-semibold text-warm-dark whitespace-nowrap tabular-nums">{formatVND(lineTotal(item))}</span>
                    </div>
                  );
                })}
              </div>
            ) : <p className="text-sm text-warm-muted">{t.cartEmpty}</p>}
            <div className="flex justify-between gap-3 border-t border-warm-border pt-3 mt-1 text-sm font-bold text-warm-dark tabular-nums">
              <span>{t.orderSummary}</span><span className="whitespace-nowrap">{formatVND(totalPrice)}</span>
            </div>
            <p className="text-xs text-warm-muted leading-relaxed mt-3">{t.deliveryNotice}</p>
          </section>

          <div>
            <label htmlFor="order-name" className="block text-xs font-semibold text-warm-dark mb-1.5">{t.nameLabel}</label>
            <input id="order-name" value={name} maxLength={120} autoComplete="name" disabled={isCopying}
              onChange={(event) => setName(event.target.value)} placeholder={t.namePlaceholder}
              className="w-full px-4 py-3 rounded-xl bg-cream-25 border border-warm-border focus:outline-none focus:ring-2 focus:ring-caramel-500 text-sm text-warm-dark" />
          </div>
          <div>
            <label htmlFor="order-comment" className="block text-xs font-semibold text-warm-dark mb-1.5">{t.commentLabel}</label>
            <textarea id="order-comment" rows={2} value={comment} maxLength={1000} disabled={isCopying}
              onChange={(event) => setComment(event.target.value)} placeholder={t.commentPlaceholder}
              className="w-full px-4 py-3 rounded-xl bg-cream-25 border border-warm-border focus:outline-none focus:ring-2 focus:ring-caramel-500 text-sm text-warm-dark resize-y" />
          </div>

          <div className="space-y-2.5">
            <p className="text-xs text-warm-muted">{t.telegramOrderHint}</p>
            <p className="text-xs text-warm-muted">{t.instagramOrderHint}</p>

            {currentResult?.status === 'manual' && (
              <div>
                <p id="order-copy-hint" role="status" className="text-xs text-warm-muted mb-2">{t.manualCopyHint}</p>
                <label htmlFor="order-copy-text" className="block text-xs font-semibold text-warm-dark mb-1.5">{t.orderTextLabel}</label>
                <textarea id="order-copy-text" readOnly rows={6} value={orderText} autoFocus aria-describedby="order-copy-hint"
                  onFocus={(event) => event.currentTarget.select()}
                  className="w-full px-4 py-3 rounded-xl bg-cream-25 border border-warm-border text-sm text-warm-dark resize-y" />
              </div>
            )}

            {channelButton('telegram', t.orderViaTelegram, t.openTelegram, <Send className="w-4 h-4" aria-hidden="true" />)}
            {channelButton('instagram', t.orderViaInstagram, t.openInstagram, <MessageCircle className="w-4 h-4" aria-hidden="true" />)}
            <button type="button" onClick={() => void copyOrder()} disabled={isCopying || items.length === 0}
              className="print-button w-full min-h-12 px-4 py-3 bg-caramel-700 hover:bg-caramel-600 text-cream-25 font-semibold rounded-lg flex items-center justify-center gap-2 transition-colors disabled:opacity-50">
              <Copy className="w-4 h-4" aria-hidden="true" />
              {t.copyOrder}
            </button>
            <p role="status" className="text-xs text-warm-dark">
              {currentResult?.status === 'copied' ? t.copiedToClipboard : ''}
            </p>
          </div>
        </div>
    </dialog>
  );
};
