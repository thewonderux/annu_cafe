import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CAFE_CONFIG, buildWhatsAppUrl } from '../data/cafeConfig';

export function VisitFooter() {
  const quickWhatsApp = buildWhatsAppUrl(
    `Hi ${CAFE_CONFIG.name}! I'd like to place an order / enquire about a custom cake.`
  );

  return (
    <>
      <section id="visit-us" className="py-16 sm:py-24" aria-labelledby="visit-heading">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
            {/* Info Column */}
            <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-[#FFF3E0]/12 bg-[#140E10] p-6 sm:p-8 space-y-6">
              <div className="space-y-4">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#FF4D1C]">
                  Visit The Kitchen · {CAFE_CONFIG.city}
                </p>
                <h2
                  id="visit-heading"
                  className="font-display text-3xl sm:text-4xl font-extrabold text-[#FFF3E0]"
                >
                  Drop by or ping us till 2 AM.
                </h2>

                <div className="space-y-4 pt-2 text-sm text-[#FFF3E0]/80">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-[#FFC83D] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <div className="font-semibold text-[#FFF3E0]">Cafe Address</div>
                      <p className="text-[#FFF3E0]/70 mt-0.5">{CAFE_CONFIG.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-[#3DFFC4] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <div className="font-semibold text-[#FFF3E0]">Oven &amp; Delivery Hours</div>
                      <p className="text-[#FFF3E0]/70 mt-0.5">{CAFE_CONFIG.timings}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="h-5 w-5 text-[#FF2E7E] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <div className="font-semibold text-[#FFF3E0]">Direct Order &amp; Cake Desk</div>
                      <a
                        href={`tel:${CAFE_CONFIG.displayPhone}`}
                        className="font-mono text-[#FFC83D] hover:underline mt-0.5 inline-block"
                      >
                        {CAFE_CONFIG.displayPhone}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={quickWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#3DFFC4] px-5 py-3 text-sm font-bold text-[#0A0708] hover:bg-[#66ffd1] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp Us</span>
                </a>
                <a
                  href={CAFE_CONFIG.mapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#FFF3E0]/20 px-5 py-3 text-sm font-semibold text-[#FFF3E0] hover:border-[#FFC83D] transition-colors whitespace-nowrap"
                >
                  <span>Open Directions</span>
                </a>
              </div>
            </div>

            {/* Dark Stylised Google Map */}
            <div className="lg:col-span-7 overflow-hidden rounded-2xl border border-[#FFF3E0]/12 bg-[#140E10] min-h-[340px]">
              <iframe
                title="Annu Cake and Pizza Cafe Location Map"
                src={CAFE_CONFIG.mapEmbedUrl}
                loading="lazy"
                className="h-full w-full min-h-[340px] border-0 grayscale contrast-125 invert-[0.9] hue-rotate-180"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#FFF3E0]/10 bg-[#070506] pt-14 pb-24 sm:pb-12 overflow-hidden">
        <div className="mx-auto max-w-6xl px-4">
          <div className="font-display text-[clamp(2.4rem,9vw,6.8rem)] font-extrabold leading-[0.9] tracking-tight text-stroke-cream select-none">
            ANNU CAKE &amp; PIZZA
          </div>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#FFF3E0]/10 pt-6 text-xs text-[#FFF3E0]/60">
            <p>
              © {new Date().getFullYear()} {CAFE_CONFIG.name}. Made with fire &amp; code.
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <a href="#menu-terminal" className="hover:text-[#FFC83D]">
                Menu
              </a>
              <a href="#pizza-builder" className="hover:text-[#FFC83D]">
                Build Pizza
              </a>
              <a href="#cake-studio" className="hover:text-[#FFC83D]">
                Cake Studio
              </a>
              <a
                href={quickWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#3DFFC4]"
              >
                WhatsApp ({CAFE_CONFIG.displayPhone})
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
