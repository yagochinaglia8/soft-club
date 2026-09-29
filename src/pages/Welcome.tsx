import { useFunnel } from "@/context/FunnelContext";
import { FunnelLayout } from "@/components/layout/FunnelLayout";
import { Button, Arrow } from "@/components/ui/Button";
import { Blob } from "@/components/ui/Blob";
import { Sparkle } from "@/components/ui/Sparkle";
import { ORDER_BUMP, planById } from "@/data/plans";

const NEXT = [
  "Check your inbox — your login link is on its way.",
  "Open today’s ritual. It takes less than 15 minutes.",
  "Come back tomorrow. Your plan adapts as you go.",
];

export default function Welcome() {
  const { state } = useFunnel();
  const plan = planById(state.plan);

  return (
    <FunnelLayout>
      <div className="animate-fade-up text-center">
        <div className="relative mx-auto h-56 w-56">
          <Blob tone="rose" shape="lotus" blur={7} className="absolute inset-0 animate-breathe" />
          <Sparkle className="absolute right-6 top-6 h-8 w-8 text-white" />
        </div>
        <h1 className="mt-4 text-4xl sm:text-5xl">Welcome to the club{state.name ? `, ${state.name}` : ""}</h1>
        <p className="mx-auto mt-4 max-w-md text-muted">
          Your 7-Day Soft Reset has started. After that, you’re on the {plan.name.toLowerCase()} plan.
          {state.orderBump && ` Your ${ORDER_BUMP.name} is in your library.`}
        </p>

        <ol className="mx-auto mt-10 max-w-md space-y-3 text-left">
          {NEXT.map((n, i) => (
            <li key={n} className="flex items-start gap-4 rounded-3xl bg-white/80 p-5">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-lavender text-sm">{i + 1}</span>
              <span className="text-[15px]">{n}</span>
            </li>
          ))}
        </ol>

        <Button to="/app" className="mt-10">
          Open my Soft Club <Arrow />
        </Button>
      </div>
    </FunnelLayout>
  );
}
