import { useNavigate } from "react-router-dom";
import { useFunnel } from "@/context/FunnelContext";
import { FunnelLayout } from "@/components/layout/FunnelLayout";
import { Button, Arrow } from "@/components/ui/Button";
import { Blob } from "@/components/ui/Blob";
import { UPSELL, planById } from "@/data/plans";
import { track } from "@/lib/analytics";

/** One-click upsell shown after purchase: monthly → yearly. */
export default function Upgrade() {
  const navigate = useNavigate();
  const { update } = useFunnel();
  const yearly = planById("yearly");

  const accept = () => {
    update({ plan: "yearly", upsellAccepted: true });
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
      <div className="animate-fade-up text-center">
        <p className="eyebrow">Wait — one last thing</p>
        <h1 className="mx-auto mt-4 max-w-lg text-4xl leading-tight sm:text-5xl">Make it a softer year</h1>
        <p className="mx-auto mt-4 max-w-md text-muted">
          Real change takes a few seasons. Switch to yearly now and keep your founding price for good.
        </p>

        <div className="relative mx-auto mt-10 max-w-md overflow-hidden rounded-5xl bg-white p-8 shadow-soft">
          <Blob tone="lilac" shape="lotus" blur={7} className="absolute inset-x-0 -top-10 mx-auto h-64 w-64 opacity-90" />
          <div className="relative pt-36">
            <span className="rounded-full bg-blush px-3 py-1 text-xs">{UPSELL.saving}</span>
            <p className="mt-4 text-5xl">
              €{yearly.price}
              <span className="text-lg text-muted">{yearly.period}</span>
            </p>
            <p className="mt-1 text-sm text-muted">
              {yearly.perDay} · {yearly.note}
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center gap-4">
          <Button onClick={accept}>
            Yes, switch me to yearly <Arrow />
          </Button>
          <button onClick={decline} className="text-sm text-muted underline-offset-4 hover:underline">
            No thanks, keep monthly
          </button>
        </div>
      </div>
    </FunnelLayout>
  );
}
