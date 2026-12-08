import { Sdg16DoveGavelEmblem } from '../components/BrandEmblem';

interface SplashScreenProps {
  onComplete: () => void;
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#00689D] text-white flex flex-col items-center justify-between md:justify-center px-6 py-10 sm:py-14">
      <div className="w-full max-w-4xl flex flex-col lg:grid lg:grid-cols-12 lg:gap-12 lg:items-center flex-1 lg:flex-initial justify-between">
        {/* Emblem & Number 16 */}
        <div className="lg:col-span-6 flex flex-col items-center text-center mt-2 lg:mt-0">
          <h1 className="font-display text-2xl sm:text-3xl lg:hidden font-extrabold tracking-wide uppercase leading-tight text-center">
            PEACE, JUSTICE
            <br />
            AND STRONG
            <br />
            INSTITUTIONS
          </h1>

          <div className="font-display text-7xl sm:text-8xl lg:text-9xl font-extrabold tracking-tight leading-none mt-4 lg:mt-0 mb-2 tabular-nums">
            16
          </div>

          <Sdg16DoveGavelEmblem className="w-48 h-40 sm:w-60 sm:h-48 lg:w-72 lg:h-60 my-2" />
        </div>

        {/* Copy & Get Started CTA */}
        <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6 mt-4 lg:mt-0">
          <div className="hidden lg:block">
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-200 mb-2">
              UN Sustainable Development Goal 16
            </p>
            <h1 className="font-display text-4xl font-extrabold tracking-wide uppercase leading-tight">
              PEACE, JUSTICE AND STRONG INSTITUTIONS
            </h1>
          </div>

          <div className="w-full max-w-[280px] lg:max-w-md text-left space-y-1 font-display text-base sm:text-lg lg:text-xl font-semibold leading-snug mx-auto lg:mx-0">
            <p>Build Peace.</p>
            <p>Uphold Justice.</p>
            <p>Strengthen Institutions.</p>
          </div>

          <div className="w-full max-w-sm pt-2">
            <button
              type="button"
              onClick={onComplete}
              className="w-full min-h-[54px] px-8 rounded-full bg-white hover:bg-slate-100 text-slate-950 font-display text-lg font-medium transition-colors shadow-lg shadow-sky-950/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Get Started
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
