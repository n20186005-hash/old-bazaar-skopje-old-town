import walks from '@/data/stop-walks.json';
import type { ReactNode } from 'react';
import Link from 'next/link';
import type { Locale } from '@/i18n/routing';
import { r5Details } from '@/data/bazaar-r5-details';
import { bazaarStopQuestions } from '@/data/bazaar-stop-questions';
import { localizedPath, placeDetails } from '@/lib/nearby';

const routes = {
  'skanderbeg-square': ['macedonian-philharmonic', 'cifte-hammam'],
  'isa-bey-mosque': ['sultan-murad-mosque', 'ishak-bey-mosque'],
  'natural-history-museum': ['macedonia-square', 'city-park'],
  'st-demetrius-church': ['stone-bridge', 'daut-pasha-hammam'],
  'bridge-of-civilizations': ['stone-bridge', 'archaeological-museum'],
  'murat-pasha-mosque': ['cifte-hammam', 'mustafa-pasha-mosque'],
  'porta-macedonia': ['macedonia-square', 'woman-warrior-park'],
  'woman-warrior-park': ['porta-macedonia', 'mother-teresa-memorial-house'],
  'st-clement-cathedral': ['macedonia-square', 'stone-bridge'],
} as const;

export function isBazaarStop(slug: string): slug is keyof typeof routes {
  return Object.hasOwn(routes, slug);
}

const experiences = {
  'skanderbeg-square': { zh: '绕雕像基座看不同角度，再从广场边沿拍下骑士与周围街景。', en: 'Walk around the base for a side view, then photograph the rider and surrounding streets from the edge of the plaza.' },
  'isa-bey-mosque': { zh: '从公共进路观察门廊和屋顶，不堵住门口。', en: 'Look at the porch and roofline from the public approach while keeping the entrance clear.' },
  'natural-history-museum': { zh: '带孩子选择两组不同的标本，比较大小、外形和展签中的栖息地。', en: 'With children, choose two groups of specimens and compare size, form and the habitats described on the labels.' },
  'st-demetrius-church': {
    zh: '从石桥北岸的开阔处走到教堂围墙，再转往旧巴扎入口，可以在一小段步行里看到河岸、教堂和市集三种街景。',
    en: 'Walk from the open north landing of Stone Bridge to the church enclosure, then turn toward the bazaar entrance. The river, church and market make three distinct streetscapes on one short walk.',
  },
  'bridge-of-civilizations': {
    zh: '从河岸把桥和博物馆拍进同一画面，再上桥观察雕像如何把视线引向北岸。留意行人，拍照时让出桥面通道。',
    en: 'Frame the bridge and museum together from the quay, then cross to see how the statues lead your eye toward the north bank. Leave room for people passing on the bridge.',
  },
  'murat-pasha-mosque': {
    zh: '走进商铺巷道时抬头找宣礼塔，再往回转身看街巷怎样围住清真寺。逛完可在巴扎的茶馆歇脚。',
    en: 'Look up for the minaret as you enter the shop lanes, then turn back to see how the market wraps around the mosque. A bazaar tea shop makes a natural pause afterward.',
  },
  'porta-macedonia': {
    zh: '从马其顿广场一侧接近时先看整座拱门，再走近辨认浮雕。过街后可以从公园方向回看它与道路的关系。',
    en: 'Take in the whole arch on the approach from Macedonia Square, then move closer to read the reliefs. From the park side, look back at how the arch sits across the street.',
  },
  'woman-warrior-park': {
    zh: '把公园安排成南岸路线的步行休息站。先停在女战士纪念雕塑前，再走一段园路，最后从靠近下一站的一侧离开。',
    en: 'Use the park as a break on the south-bank walk. Pause at the Woman Fighter monument, follow a short stretch of path and leave from the side nearest your next stop.',
  },
  'st-clement-cathedral': {
    zh: '从前庭正面看中央穹顶，再移动到侧面观察曲面的重叠。两处机位都在室外，适合用一组照片比较建筑轮廓。',
    en: 'Face the central dome from the forecourt, then move to one side to see how the curved volumes overlap. Both viewpoints are outdoors and work well as a pair of photographs.',
  },
} as const;

const timing = {
  'skanderbeg-square': { zh: ['白天来辨认骑马像与街巷入口。', '第一次走旧巴扎东侧，把这里当作识路和集合的一站。'], en: ['Come in daylight to locate the equestrian statue and the entrances to the lanes.', 'On a first walk along the eastern edge of the bazaar, use it as a meeting and orientation point.'] },
  'isa-bey-mosque': { zh: ['白天看碑铭和穹顶；礼拜时在公共进路看外观。', '适合已经看过市场中心，想继续走访奥斯曼建筑的游客。'], en: ['Use daylight for the inscription and domes. During prayers, remain on the public approach.', 'It suits visitors who have seen the main market lanes and want to continue exploring Ottoman architecture.'] },
  'natural-history-museum': { zh: ['优先安排周二至周日的上午，给闭馆前的展览和公园步行留出时间。', '亲子游或想在雨天安排室内活动时可优先考虑。'], en: ['Choose a Tuesday-to-Sunday morning for time in the galleries before closing and a walk in the park afterward.', 'It is a good fit for families or for an indoor visit on a rainy day.'] },
  'st-demetrius-church': {
    zh: ['白天看南门镶嵌画和钟楼。若想进堂，先看入口的礼拜和访客安排。', '适合从石桥进旧巴扎时看一处宗教建筑。赶美术馆入场时，可只在院外短停。'],
    en: ['Go in daylight for the south-door mosaic and bell tower. To see inside, check the service and visitor notices at the entrance.', 'This fits a walk into the Old Bazaar from Stone Bridge. If you are heading to a timed gallery visit, make it a short exterior stop.'],
  },
  'bridge-of-civilizations': {
    zh: ['白天更容易看清雕像。若还想进考古博物馆，按馆方开放日和最后入场时间倒推过桥时间。', '想比较瓦尔达尔河的几座桥，值得在此停留。只想从马其顿广场进旧巴扎，走石桥更直接。'],
    en: ['Daylight makes the statues easier to see. If you are visiting the Archaeological Museum, work back from its opening days and last admission.', 'Stop here to compare the Vardar crossings. If you simply want to reach the Old Bazaar from Macedonia Square, Stone Bridge is more direct.'],
  },
  'murat-pasha-mosque': {
    zh: ['白天沿市场街巷看宣礼塔。接近礼拜时段时，从公共巷道看外观即可。', '想感受宗教建筑与日常市集如何相邻，适合在这里短停。想看较开阔的清真寺外景，可继续走向穆斯塔法帕夏清真寺。'],
    en: ['Visit the market lanes in daylight for a view of the minaret. Around prayer times, stay on the public lane for the exterior.', 'Stop here to see how a place of worship sits among everyday shops. For a more open exterior view, continue to Mustafa Pasha Mosque.'],
  },
  'porta-macedonia': {
    zh: ['看浮雕时安排白天前往。先从拱门侧面退开，再沿公共步道看正面。', '适合接在马其顿广场和公园之间。时间有限时，看完拱洞和浮雕便可继续走。'],
    en: ['Go in daylight for the reliefs. Step back to one side first, then use the public path to view the front.', 'The arch fits between Macedonia Square and the park. If time is short, take in the archway and reliefs and continue walking.'],
  },
  'woman-warrior-park': {
    zh: ['白天沿园路找纪念雕塑。在南岸步行中留一个短休息段即可。', '走完广场和拱门，想在绿地里歇一会儿可来这里。计划游览大型公园则可另安排斯科普里城市公园。'],
    en: ['Use daylight for the paths and memorial sculpture. A short break on a south-bank walk is enough.', 'Come here for a green pause after the square and arch. Set aside a separate visit to Skopje City Park if you want a more extensive park outing.'],
  },
  'st-clement-cathedral': {
    zh: ['白天在前庭看穹顶和曲面。想入内时，先看入口的访客和礼拜安排。', '对现代宗教建筑感兴趣，值得从市中心向西走一段。若只留半天给旧巴扎，可把主教座堂留给南岸路线。'],
    en: ['Come in daylight to see the domes and curved forms from the forecourt. Check the visitor and service notices before entering.', 'It is worth the walk west from the centre for modern religious architecture. With only half a day for the Old Bazaar, save the cathedral for a south-bank route.'],
  },
} as const;

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-4">
      <h2 className="font-display text-2xl font-semibold sm:text-3xl">{title}</h2>
      {children}
    </section>
  );
}

export default function BazaarStopGuide({ slug, locale }: { slug: keyof typeof routes; locale: Locale }) {
  const place = placeDetails(slug, locale);
  const [before, after] = routes[slug];
  const [context, route, plan] = r5Details[slug][locale];
  const [bestTime, worth] = timing[slug][locale];
  const copy = (zh: string, en: string) => locale === 'zh' ? zh : en;
  const nearby = localizedPath(locale, '/nearby');
  const linkStyle = 'text-[var(--accent)] underline underline-offset-4';
  const stopLink = (id: string) => <Link className={linkStyle} href={`${nearby}/${id}`}>{placeDetails(id, locale).title}</Link>;
  const photos = place.picture;
  const walk = walks[slug][locale];
  const nextStop = placeDetails(after, locale);
  const faqs = [
    ...walk.questions,
    ...bazaarStopQuestions[slug][locale],
  ];

  return (
    <article className="mx-auto max-w-3xl space-y-10 px-4 py-8 leading-relaxed sm:space-y-12 sm:px-6 sm:py-12">
      <Link className={linkStyle} href={nearby}>{copy('周边游览', 'Explore nearby')}</Link>
      <h1 className="font-display text-3xl font-semibold sm:text-5xl">{copy(`${place.title}怎么玩`, `Things to do at ${place.title}`)}</h1>

      {photos && (
        <figure className="space-y-2">
          <img className="w-full max-h-[65svh] rounded-lg bg-[var(--bg-tertiary)] object-contain" src={photos.src} alt={photos[locale]} />
          {photos.source && <figcaption className="text-sm text-[var(--text-secondary)]"><a className={linkStyle} href={photos.source}>{copy('图片来源', 'Photo source')}</a></figcaption>}
        </figure>
      )}

      <Section title={copy('景点速览与游览指南', 'At a glance and visitor guide')}>
        <p className="text-lg">{place.subtitle}</p>
        <p>{place.duration} · {place.kind}</p>
        <a className={linkStyle} href={place.map}>{copy('打开景点地图', 'Open the attraction map')}</a>
      </Section>

      <Section title={copy('为什么值得去', 'Why visit?')}>

        <p>{context}</p>
        {place.guide.history !== place.subtitle && <p>{place.guide.history}</p>}
        <p>{place.management}</p>
      </Section>

      <Section title={copy('必看与必做', 'Best things to do')}>
        {walk.highlights.map(([title, description], index) => (
          <div key={title} className="space-y-2 pb-3">
            <h3 className="font-display text-xl font-semibold">{index + 1}. {title}</h3>
            <p>{description}</p>
          </div>
        ))}
      </Section>

      <Section title={copy('当地体验与拍摄', 'Local experiences and photography')}>
        <p>{experiences[slug][locale]}</p>
        <p>{place.photo}</p>
      </Section>

      <Section title={copy('建议行程', 'Suggested itinerary')}>
        <p>{stopLink(before)} → {place.title} → {stopLink(after)}</p>
        <p>{route}</p>
        {walk.itineraries.map(([title, description]) => (
          <div key={title} className="border-s-2 border-[var(--accent)] ps-4 space-y-2">
            <h3 className="text-lg font-semibold">{title}</h3>
            <p>{description}</p>
          </div>
        ))}
        {nextStop.picture && (
          <figure className="space-y-2">
            <img src={nextStop.picture.src} alt={nextStop.picture[locale]} loading="lazy" className="w-full max-h-96 rounded-lg object-contain bg-[var(--bg-tertiary)]" />
            <figcaption className="text-sm">
              {copy('沿途景点 · ', 'Along the route · ')}{stopLink(after)}
              {nextStop.picture.source && <> · <a className={linkStyle} href={nextStop.picture.source}>{copy('图片来源', 'Photo source')}</a></>}
            </figcaption>
          </figure>
        )}
      </Section>

      <Section title={copy('最佳到访时间', 'Best time to visit')}>
        <p>{bestTime}</p>
      </Section>

      <Section title={copy('怎么到达与步行', 'Getting there and walking around')}>
        <p><span lang="mk">{place.localName}</span> · {place.address}</p>
        {place.guide.approach !== place.address && <p>{place.guide.approach}</p>}
        <iframe className="h-64 w-full rounded-lg border border-[var(--border-color)]" src={place.mapEmbed} title={place.title} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" />
        <a className={linkStyle} href={place.map}>{copy('在 Google 地图导航', 'Get directions in Google Maps')}</a>
      </Section>

      <Section title={copy('实用提醒', 'Travel tips')}>
        <p>{place.guide.advice}</p>
        <dl className="space-y-2">
          <div><dt className="font-semibold">{copy('开放安排', 'Visiting hours')}</dt><dd>{place.hours}</dd></div>
          <div><dt className="font-semibold">{copy('门票及费用', 'Admission and costs')}</dt><dd>{place.fees}</dd></div>
          <div><dt className="font-semibold">{copy('住宿区位', 'Where to stay')}</dt><dd>{place.guide.stay}</dd></div>
        </dl>
      </Section>

      <Section title={copy('建议停留多久', 'How long do you need?')}>

        <p>{plan}</p>
      </Section>

      <Section title={copy('适合你的行程吗', 'Is it worth adding to your itinerary?')}>
        <p>{worth}</p>
        <a className={linkStyle} href={place.map}>{copy('查看近期游客评价', 'Read recent visitor reviews')}</a>
      </Section>

      <Section title={copy('常见问题', 'Frequently asked questions')}>
        {faqs.map(([question, answer]) => (
          <details className="rounded-lg border border-[var(--border-color)] p-4" key={question}>
            <summary className="cursor-pointer font-semibold">{question}</summary>
            <p className="mt-3">{answer}</p>
          </details>
        ))}
      </Section>

      <Section title={copy('下一步', 'Continue exploring')}>
        <p>{stopLink(place.next)} · <Link className={linkStyle} href={nearby}>{copy('全部周边景点', 'All nearby places')}</Link></p>
        <h3 className="font-semibold">{copy('资料来源', 'Sources')}</h3>
        <ul className="list-disc space-y-2 ps-6">
          {!place.references.some(ref => ref.href === walks[slug].source) && (
            <li><a className={linkStyle} href={walks[slug].source}>{place.title} · {copy('延伸阅读', 'Further reading')}</a></li>
          )}
          {place.references.map(({ href, label }) => <li key={href}><a className={linkStyle} href={href}>{label}</a></li>)}</ul>
      </Section>
    </article>
  );
}
