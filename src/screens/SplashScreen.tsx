import { Sdg16DoveGavelEmblem } from '../components/BrandEmblem';

interface SplashScreenProps {
  onComplete: () => void;
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  return (
    <div className="min-h-screen bg-[#00689D] text-white flex flex-col items-center justify-between px-7 py-10 sm:py-14">
      <div className="w-full max-w-sm flex flex-col items-center text-center mt-4 sm:mt-8">
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-wide uppercase leading-tight text-center">
          PEACE, JUSTICE
          <br />
          AND STRONG
          <br />
          INSTITUTIONS
        </h1>

        <div className="font-display text-7xl sm:text-8xl font-extrabold tracking-tight leading-none mt-4 mb-2 tabular-nums">
          16
        </div>

        <Sdg16DoveGavelEmblem className="w-56 h-48 sm:w-64 sm:h-52 my-2" />

        <div className="w-full max-w-[260px] text-left mt-3 space-y-0.5 font-display text-base sm:text-lg font-semibold leading-snug">
          <p>Build Peace.</p>
          <p>Uphold Justice.</p>
          <p>Strengthen Institutions.</p>
        </div>
      </div>

      <div className="w-full max-w-sm mt-8">
        <button
          type="button"
          onClick={onComplete}
          className="w-full min-h-[54px] px-6 rounded-full bg-white hover:bg-slate-100 text-slate-950 font-display text-lg font-medium transition-colors shadow-lg shadow-sky-950/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          Get Started
        </button>
      </div>
    </div>
  );
}
