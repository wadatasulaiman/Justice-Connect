import { Scale, Users } from 'lucide-react';
import { useState } from 'react';
import { ImageWithFallback } from '../components/BrandEmblem';
import { APP_IMAGES } from '../data/civicContent';

interface OnboardingScreenProps {
  onFinish: () => void;
}

const SLIDES = [
  {
    id: 'onboard-1',
    title: 'Promote Peace\nand Inclusion',
    subtitle: 'Build a peaceful\nand united society.',
    image: APP_IMAGES.communityPlaza,
    imageAlt: 'Community members uniting together for peace and inclusion',
    showUsersIcon: true,
  },
  {
    id: 'onboard-2',
    title: 'Ensure Justice\nFor All',
    subtitle: 'Equal rights.\nA fair society.',
    image: APP_IMAGES.onboardingPeace,
    imageAlt: 'Scales of justice representing equal rights and a fair society',
    showUsersIcon: false,
  },
];

export function OnboardingScreen({ onFinish }: OnboardingScreenProps) {
  const [step, setStep] = useState(0);
  const current = SLIDES[step];
  const isLast = step === SLIDES.length - 1;

  return (
    <div className="min-h-screen bg-[#EBF3F9] flex items-center justify-center lg:p-8">
      <div className="w-full min-h-screen lg:min-h-[680px] lg:max-w-md bg-white lg:rounded-3xl lg:shadow-xl lg:overflow-hidden flex flex-col justify-between relative">
        {/* Top Skip button */}
        <button
          type="button"
          onClick={onFinish}
          className="absolute top-4 right-4 z-20 min-h-[40px] px-3.5 rounded-full bg-slate-950/40 backdrop-blur-sm text-white text-xs font-semibold hover:bg-slate-950/60 transition-colors"
        >
          Skip
        </button>

        {/* Top Image Section */}
        <div className="relative h-[44vh] min-h-[280px] max-h-[380px] w-full bg-[#00689D] overflow-hidden">
          <ImageWithFallback
            src={current.image}
            alt={current.imageAlt}
            fallbackTitle={current.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/20 via-transparent to-[#00689D]/30" />

          {/* Curved white/blue arc matching Figma wave */}
          <svg
            viewBox="0 0 390 70"
            preserveAspectRatio="none"
            className="absolute bottom-0 left-0 right-0 w-full h-14"
            aria-hidden="true"
          >
            <path
              d="M0,34 C120,4 275,10 390,62 L390,70 L0,70 Z"
              fill="#00689D"
            />
            <path
              d="M0,38 C125,10 265,20 390,70 L0,70 Z"
              fill="#FFFFFF"
            />
          </svg>
        </div>

        {/* Bottom Content Card */}
        <div className="flex-1 bg-white px-7 pt-2 pb-9 flex flex-col items-center justify-between text-center">
          <div className="flex flex-col items-center mt-2">
            <div className="w-16 h-14 flex items-center justify-center text-[#00689D] mb-4">
              {current.showUsersIcon ? (
                <Users className="w-12 h-12 stroke-[2]" />
              ) : (
                <Scale className="w-12 h-12 stroke-[2]" />
              )}
            </div>

            <h1 className="font-display text-3xl font-bold text-[#00689D] leading-tight whitespace-pre-line mb-5">
              {current.title}
            </h1>

            <p className="text-xl font-medium text-[#00689D] leading-snug whitespace-pre-line">
              {current.subtitle}
            </p>
          </div>

          <div className="w-full space-y-7 mt-8">
            {/* Two Pagination Dots */}
            <div className="flex items-center justify-center gap-3" role="tablist" aria-label="Onboarding slides">
              {SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  aria-label={`Slide ${idx + 1}`}
                  aria-selected={idx === step}
                  onClick={() => setStep(idx)}
                  className={`w-3.5 h-3.5 rounded-full transition-colors ${
                    idx === step ? 'bg-[#00689D]' : 'bg-[#9DC3F2]'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => (isLast ? onFinish() : setStep((s) => s + 1))}
              className="w-full min-h-[54px] rounded-2xl bg-[#00689D] hover:bg-[#005582] text-white font-display text-xl font-medium transition-colors shadow-sm"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
