import { Blob } from "@/components/ui/Blob";
import { Button, Arrow } from "@/components/ui/Button";

export function FinalCta() {
  return (
    <section className="pb-24">
      <div className="container-soft">
        <div className="relative overflow-hidden rounded-5xl bg-gradient-to-r from-shell via-lavender/60 to-blush px-8 py-16 sm:px-14">
          <Blob tone="rose" shape="lotus" blur={7} className="absolute -right-10 -top-6 h-80 w-80 opacity-90 sm:right-10" />
          <div className="relative max-w-lg">
            <h2 className="text-4xl leading-[1.05] sm:text-5xl">Your softest chapter starts today</h2>
            <p className="mt-4 text-[15px] text-muted">Two minutes to your personal plan. No card needed for the quiz.</p>
            <Button to="/quiz" className="mt-8">
              Find my Soft Plan <Arrow />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
