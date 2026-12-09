import { useNavigate } from "react-router-dom";
import { useFunnel } from "@/context/FunnelContext";
import { FunnelLayout } from "@/components/layout/FunnelLayout";
import { Button, Arrow } from "@/components/ui/Button";
import { Blob } from "@/components/ui/Blob";
import { Accent } from "@/components/ui/Accent";
import { planById } from "@/data/plans";
import { track } from "@/lib/analytics";
import { fmt, useI18n } from "@/i18n";

/** One-click upsell shown after purchase: monthly → lifetime access. */
export default function Upgrade() {
  const navigate = useNavigate();
  const { t, money } = useI18n();
  const { update } = useFunnel();
  const lifetime = planById("lifetime");
  const monthly = planById("monthly");
  const months = Math.ceil(lifetime.price / monthly.price);

  const accept = () => {
    update({ plan: "lifetime", upsellAccepted: true });
    track("upsell_accept");
    navigate("/welcome");
  };
  const decline = () => {
    update({ upsellAccepted: false });
    track("upsell_decline");
    navigate("/welcome");
  };

  return (
    <FunnelLayout>
      <div className="stagger text-center">
        <p className="eyebrow">{t.upgrade.eyebrow}</p>
        <h1 className="mx-auto mt-4 max-w-lg text-4xl leading-tight [text-wrap:balance] sm:text-5xl">
          <Accent>{t.upgrade.title}</Accent>
        </h1>
        <p className="mx-auto mt-4 max-w-md text-muted">{fmt(t.upgrade.text, { months })}</p>

        <div className="relative mx-auto mt-10 max-w-md overflow-hidden rounded-5xl bg-white p-8 shadow-soft">
          <Blob tone="lilac" shape="lotus" blur={6} className="absolute inset-x-0 -top-10 mx-auto h-64 w-64 animate-breathe opacity-90" />
          <div className="relative pt-36">
            <span className="rounded-full bg-blush px-3 py-1 text-xs">{t.upgrade.saving}</span>
            <p className="mt-4 font-display text-5xl font-light">
              {money(lifetime.price)}
              <span className="text-lg text-muted">{t.pricing.once}</span>
            </p>
            <p className="mt-1 text-sm text-muted">{t.pricing.plans.lifetime.note}</p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center gap-4">
          <Button onClick={accept}>
            {t.upgrade.accept} <Arrow />
          </Button>
          <button onClick={decline} className="text-sm text-muted underline-offset-4 hover:underline">
            {t.upgrade.decline}
          </button>
        </div>
      </div>
    </FunnelLayout>
  );
}
