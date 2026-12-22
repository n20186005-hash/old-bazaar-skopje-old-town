import { useTranslations, useMessages, useLocale } from 'next-intl';

export default function InfoSection() {
  const t = useTranslations('knowledge');
  const english = useLocale() === 'en';
  const messages = useMessages() as any;
  const sections = (messages?.knowledge?.sections || []) as Array<{ id: string; title: string; content: string }>;

  return (
    <section className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
      <div className="max-w-4xl mx-auto">
        <h2
          className="font-display text-3xl sm:text-4xl font-semibold mb-6 text-center"
          style={{ color: 'var(--text-primary)' }}
        >
          {t('title')}
        </h2>
        <div className="w-12 h-0.5 mb-12 mx-auto" style={{ background: 'var(--accent)' }} />

        <div className="space-y-12">
          {sections.map((section, index) => (
            <div 
              key={section.id} 
              className={`flex flex-col md:flex-row gap-6 items-start ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
            >
              <div className="flex-1 w-full bg-white/5 p-8 rounded-2xl border border-white/10 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg" style={{ background: 'var(--accent)', color: 'white' }}>
                    {index + 1}
                  </div>
                  <h3
                    className="font-display text-2xl font-semibold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {section.title}
                  </h3>
                </div>
                <p
                  className="text-lg leading-relaxed ml-14"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {section.content}
                </p>
              </div>
            </div>
          ))}
          {english && (
            <section
              id="skopje-guided-walk"
              aria-labelledby="walk-title"
              className="rounded-2xl border border-[var(--border-color)] bg-[var(--card-bg)] p-5 sm:p-8 shadow-sm"
            >
              <h3 id="walk-title" className="font-display text-2xl font-semibold">
                Optional paid tour · Skopje with a local guide
              </h3>
              <p className="mt-4 leading-relaxed text-[var(--text-secondary)]">
                The Old Bazaar is free to enter. Follow the route above on your own if you want
                time to browse the shops or linger in the courtyards.
              </p>
              <p className="mt-3 leading-relaxed text-[var(--text-secondary)]">
                Prefer a city overview? This guided walk in English takes about two hours. You’ll spend
                around 30 minutes in the bazaar and also visit Kale Fortress and the Mother Teresa Memorial House.
                Meet under Gate Macedonia on 11th October Street and finish at the same gate.
                Transport is not included.
              </p>
              <p id="walk-disclosure" className="mt-5 text-sm leading-relaxed text-[var(--text-secondary)]">
                Affiliate link. We may earn a commission if you book this guided walk on Viator.
              </p>
              <a
                href="https://www.viator.com/tours/Skopje/Skopje-Walking-Tour/d26711-25954P1?pid=P00339361&amp;mcid=42383&amp;medium=link&amp;campaign=skopjeoldbazaar-city-walk"
                rel="sponsored noopener noreferrer"
                aria-describedby="walk-disclosure"
                className="mt-3 inline-flex min-h-[48px] w-full items-center justify-center rounded-xl bg-[#00665f] px-4 py-3 text-center font-semibold text-white hover:bg-[#004f4a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--text-primary)] sm:w-auto sm:px-6"
              >
                Check tour dates and prices on Viator
              </a>
            </section>
          )}
          <p className="text-[var(--text-secondary)] leading-relaxed">
            {english ? 'Walking to Kale? ' : '准备步行去斯科普里要塞？'}
            <a
              href="https://uhmr.gov.mk/prognoza-za-denes/"
              rel="noreferrer"
              className="font-medium underline underline-offset-4 text-[var(--text-primary)]"
            >
              {english ? 'Check today’s official forecast' : '查看北马其顿气象部门的当日预报'}
            </a>
            {english
              ? ' before the climb. Look for “Во Скопје” on the Macedonian forecast page.'
              : '。页面为马其顿语，找到“Во Скопје”即可查看斯科普里的天气。'}
          </p>
        </div>
      </div>
    </section>
  );
}
