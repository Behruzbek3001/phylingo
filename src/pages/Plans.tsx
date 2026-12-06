import { useEffect, useState } from 'react';
import { checkTutor } from '../services/tutor';
import { Link, useSearchParams } from 'react-router-dom';
import { Check, CreditCard, Gem, X } from 'lucide-react';
import { COMPARISON, PLANS, PLAN_ORDER, usePlan, type ComparisonRow, type PlanId } from '../services/plans';
import { call, liveToken } from '../services/liveApi';
import { useLang, useT, type TFn } from '../i18n';

/** A comparison cell, filled from the shared plan definition (lib/plans.json). */
export const planCell = (row: ComparisonRow, id: PlanId, t: TFn) => (row.limit ? t(row[id], { n: PLANS[id][row.limit] }) : t(row[id]));

/**
 * /plans — v8: one comparison table at the top. Each column is a plan with its price and a button;
 * each row is a real, enforced difference with figures, ✓ or ✗. Payment is by card on Stripe's own
 * checkout page (Visa, Mastercard, UnionPay, Discover): PhyLingo never sees card numbers.
 */
export function Plans() {
  const t = useT();
  const lang = useLang();
  const p = usePlan();
  const [params] = useSearchParams();
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState<PlanId | null>(null);
  const checkout = async (plan: PlanId) => {
    setError(null);
    setBusy(plan);
    try {
      const r = await call<{ url: string }>('POST', 'checkout', { plan, lang });
      if (!r.url) throw new Error('');
      location.href = r.url;
    } catch (e) {
      // v9: say why (Stripe's reason, from the server), right where the student is looking.
      const code = (e as { code?: string }).code;
      const why = code === 'signed-out' ? t('Sign in to choose a plan.') : (e as Error).name === 'TimeoutError' ? t('Stripe took too long to answer. Try again.') : (e as Error).message;
      setError(`${t('Checkout could not start. Try again later.')}${why ? ` (${why})` : ''}`);
      setBusy(null);
      requestAnimationFrame(() => document.querySelector('[data-checkout-error]')?.scrollIntoView({ behavior: 'smooth', block: 'center' }));
    }
  };
  // v11: AI requests are not offered while the AI tutor is down (they would be sold but unusable).
  const [aiUp, setAiUp] = useState<boolean | null>(null);
  useEffect(() => {
    void checkTutor().then((h) => setAiUp(h.ok && h.configured));
  }, []);
  const rows = COMPARISON.filter((row) => row.limit !== 'aiRequestsPerDay' || aiUp === true);
  const signedIn = !!liveToken();
  const result = params.get('checkout');
  const cell = (row: ComparisonRow, id: PlanId) => {
    const v = row[id];
    if (v === 'yes') return <Check size={20} className="plan-yes" aria-label={t('Included')} />;
    if (v === 'no') return <X size={20} className="plan-no" aria-label={t('Not included')} />;
    return <span>{planCell(row, id, t)}</span>;
  };
  const price = (id: PlanId) => {
    if (id === 'free') return t('No cost');
    const pr = p.prices?.[id];
    if (p.billing && pr?.monthly) return t('{price} a month', { price: pr.monthly });
    if (p.billing && pr?.yearly) return t('{price} a year', { price: pr.yearly });
    return t('Coming soon');
  };

  return (
    <div className="page plans-page" data-plans={p.billing ? 'billing' : 'preparing'}>
      <div className="page-header">
        <div>
          <h1 className="row" style={{ gap: 10 }}>
            <Gem size={26} color="var(--primary)" /> {t('Plans')}
          </h1>
          <p className="muted">{t('Compare what each plan gives you. Every plan has every lesson.')}</p>
        </div>
        <span className="badge primary" data-current-plan={p.plan}>
          {t('Your plan: {plan}', { plan: t(PLANS[p.plan].name) })}
        </span>
      </div>
      {result === 'success' && (
        <div className="viz-note" role="status" data-checkout="success">
          <Check size={18} /> {t('Payment received. Your plan updates as soon as Stripe confirms it (usually within a minute).')}
        </div>
      )}
      {result === 'payme' && (
        <div className="viz-note" role="status" data-checkout="payme">
          <Check size={18} /> {t('Thank you! If the payment went through, your plan is already on. It lasts 30 days; pay again any time to add another month.')}
        </div>
      )}
      {result === 'cancelled' && (
        <div className="viz-note" role="status" data-checkout="cancelled">
          {t('Checkout was cancelled. Nothing was charged.')}
        </div>
      )}

      <div className="card plan-compare plan-compare-top">
        <div className="plan-table-wrap">
          <table className="plan-table plan-table-main">
            <thead>
              <tr>
                <th scope="col" className="plan-feature-head">{t('What you get')}</th>
                {PLAN_ORDER.map((id) => {
                  const [photon, rest] = t(PLANS[id].name).split(' · ');
                  return (
                    <th key={id} scope="col" className={`plan-col-head ${p.plan === id ? 'current' : ''} ${id === 'plus' ? 'featured' : ''}`} data-plan={id}>
                      <span className="plan-name">{photon}</span>
                      {rest && <span className="plan-tier">{rest}</span>}
                      <span className="plan-price" data-price={id}>{price(id)}</span>
                      {p.plan === id ? (
                        <span className="badge success">{t('Current plan')}</span>
                      ) : id !== 'free' && p.billing && signedIn ? (
                        <button className="btn btn-primary btn-sm" disabled={busy !== null} onClick={() => void checkout(id)} data-choose={id}>
                          {busy === id ? t('Opening checkout…') : t('Choose')}
                        </button>
                      ) : id !== 'free' && p.billing ? (
                        <Link className="btn btn-secondary btn-sm" to={`/account?next=${encodeURIComponent('/plans')}`}>
                          {t('Sign in to choose')}
                        </Link>
                      ) : null}
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.feature}>
                  <th scope="row">{t(row.feature)}</th>
                  {PLAN_ORDER.map((id) => (
                    <td key={id} data-plan-name={t(PLANS[id].name)} className={p.plan === id ? 'current' : ''}>
                      {cell(row, id)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {error && (
          <p className="small" role="alert" style={{ marginTop: 10, color: 'var(--danger-strong, #b91c1c)', fontWeight: 600 }} data-checkout-error>
            {error}
          </p>
        )}
        <div className="plan-pay row-wrap" data-payment-methods>
          <CreditCard size={18} />
          <span className="small">
            {p.provider === 'payme'
              ? t('Pay with Payme: Humo, Uzcard or a Visa or Mastercard card. You pay on Payme’s secure page; PhyLingo never sees your card. Each payment gives you 30 days and nothing renews automatically; pay again to add another month.')
              : t('Pay by card: Visa, Mastercard, UnionPay or Discover. You enter the card number, expiry date and CVC on Stripe’s secure page; PhyLingo never sees them. Cancel any time; you keep the plan until the end of the paid month.')}
          </span>
        </div>
        {aiUp === false && (
          <p className="small muted" data-ai-paused>
            {t('The AI tutor is paused for now, so no plan includes AI requests until it is back. Piko still answers from PhyLingo’s lessons and formulas on every plan.')}
          </p>
        )}
        {!p.billing && <p className="small muted">{t('Paid plans open as soon as payments are switched on. Until then everyone is on {plan}.', { plan: t(PLANS.free.name) })}</p>}
        <p className="tiny faint" style={{ marginTop: 10 }}>
          {t('Plans never add XP or change leaderboard scores. If a paid plan ends, your progress, certificates and achievements stay. Answers from the physics solver, and requests that fail because the AI is unavailable, never use up AI requests.')}
        </p>
      </div>

      <div className="plan-grid plan-audiences">
        {PLAN_ORDER.map((id) => (
          <div key={id} className="card plan-card" data-plan={id}>
            <strong>{t(PLANS[id].name)}</strong>
            <p className="small plan-audience">{t(PLANS[id].audience)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
