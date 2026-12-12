import Link from 'next/link';
import type { Locale } from '@/i18n/routing';
import { localizedPath, placeDetails } from '@/lib/nearby';

const stops = [
  ['skanderbeg-square', '在骑马像旁集合，再从广场走进旧巴扎。', 'Meet at the equestrian statue and use the square as an entrance to the bazaar.'],
  ['isa-bey-mosque', '从苏丹穆拉德清真寺一带往北，留意门廊碑铭。', 'Walk north from Sultan Murad Mosque and look for the porch inscription.'],
  ['natural-history-museum', '将展览和城市公园安排成独立的西线；周一闭馆。', 'Pair the exhibitions with City Park on a separate westward outing. The museum closes Mondays.'],
  ['stone-bridge', '从马其顿广场过河。在北桥头辨认古浴场的圆顶，再进入市场。', 'Cross from Macedonia Square. At the north landing, look for the bathhouse domes before entering the market.'],
  ['st-demetrius-church', '先看院外钟楼和南入口；有礼拜时把停留放在室外。', 'Look for the bell tower and south entrance. Keep this an exterior stop during services.'],
  ['daut-pasha-hammam', '从市场南入口进展馆；出发前先看国家美术馆的当期展览。', 'Enter from the southern bazaar approach. Check the National Gallery programme before planning time inside.'],
  ['murat-pasha-mosque', '沿商铺街巷找宣礼塔，在通道一侧观察清真寺与商业街的距离。', 'Follow the shop lanes to the minaret and pause to see how close the mosque sits to the trading streets.'],
  ['mustafa-pasha-mosque', '从市集向要塞方向走上坡，入口以现场礼拜安排为准。', 'Walk uphill toward Kale and follow the visitor arrangements at the mosque gate.'],
  ['skopje-fortress', '把登坡安排在白天；若城门关闭，可把时间留给北岸的博物馆。', 'Make the climb in daylight. If the gate is closed, spend the time at a north-bank museum.'],
  ['bridge-of-civilizations', '从考古博物馆前过河。想拍完整桥身，先沿岸走到桥侧。', 'Cross in front of the Archaeological Museum. For a full bridge photo, walk along the quay first.'],
  ['porta-macedonia', '从马其顿广场沿十月十一日街找拱门，在入口一侧退开看浮雕。', 'Follow 11 October Street from Macedonia Square. Step back from the opening to look at the reliefs.'],
  ['woman-warrior-park', '用人行横道过街，在园路上找女战士纪念雕塑。', 'Use the pedestrian crossing to reach the park and follow its paths to the Woman Fighter monument.'],
  ['st-clement-cathedral', '从中心广场向西走，把前庭当作独立的建筑观察点。', 'Walk west from the central square and use the forecourt as a separate architecture stop.'],
] as const;

export default function BazaarWalkingGuide({ locale }: { locale: Locale }) {
  const zh = locale === 'zh';
  const choose = (chinese: string, english: string) => zh ? chinese : english;
  const photo = placeDetails('stone-bridge', locale).picture;
  const sections = [
    ['当地体验', 'Local experiences', '在商铺巷里给茶歇留时间；想看日常交易，可往北走到比特巴扎。进市场后把拍照停留放在通道一侧，靠近摊位前先问摊主。', 'Leave time for tea in the shop lanes. For everyday food shopping, continue north to Bit Pazar. Step aside to take photos and ask before photographing a stall up close.'],
    ['半日与一日路线', 'Half-day and full-day itineraries', '半日走石桥、圣德米特里教堂、达乌特帕夏浴场、穆拉特帕夏清真寺和卡莱要塞，选一家室内场馆。一日可在下午沿文明桥回南岸，接马其顿门、女战士公园和圣克莱门特主教座堂。', 'For half a day, walk from Stone Bridge to St Demetrius, Daut Pasha Hammam, Murat Pasha Mosque and Kale, choosing one indoor venue. With a full day, return to the south bank over the Bridge of Civilizations and continue to Porta Macedonia, Woman Warrior Park and St Clement Cathedral.'],
    ['什么时候去', 'Best time to visit', '把需要看清台阶和石板路的登坡段放在白天。以展览为主时，先查场馆开放，再以入馆时间倒推步行路线。', 'Keep the uphill stretch in daylight so you can see the steps and cobbles clearly. If a gallery is your main stop, check its opening schedule first and plan the walk around entry.'],
    ['到达与区内交通', 'Getting there and getting around', '从市中心的马其顿广场出发，过石桥就是旧巴扎南入口。想少爬坡，可以把步行范围控制在石桥、古浴场和河岸；卡莱要塞单独安排。', 'Start at Macedonia Square in the city centre and use Stone Bridge to reach the southern bazaar entrance. To limit climbing, keep to the bridge, the lower bathhouse area and the quay, and treat Kale as a separate visit.'],
    ['行前准备', 'Practical tips', '穿抓地力好的鞋。古浴场的外观与展馆入场分别安排；清真寺、教堂和要塞各看各的入口告示。', 'Wear shoes with good grip. Plan the bathhouse exterior separately from exhibition entry and check the notices at each mosque, church and fortress entrance.'],
    ['建议留多久', 'How long to spend', '只有 90 分钟时，保留过桥、古浴场外观和一段市场街巷。想进展馆再登要塞，留半日，并把跨河的公园与教堂排到下午。', 'With 90 minutes, keep the river crossing, the bathhouse exterior and a short market walk. Allow half a day for an exhibition and the fortress climb, with the south-bank park and cathedral in the afternoon.'],
    ['这条路线适合谁', 'Is this walk right for you?', '第一次到斯科普里、想在一条路线里看古桥、市集和宗教建筑，选北岸半日线。带孩子或希望少走石板坡，可把主要停留放在河岸和南岸公园。', 'Choose the north-bank half-day if this is your first visit and you want a historic bridge, market streets and religious architecture in one outing. With children or if you prefer to avoid uphill cobbles, spend more time on the quays and in the south-bank park.'],
  ];
  const faq = [
    ['从旧巴扎住宿出发怎么走？', 'Where should I start if I am staying in the bazaar?', '先走到达乌特帕夏浴场，再到石桥北桥头看河景；过桥可留到返程。', 'Start at Daut Pasha Hammam and go to the north end of Stone Bridge for the river view. Save the crossing for the return.'],
    ['下雨时可以改去哪？', 'What works in the rain?', '优先选达乌特帕夏浴场的展览或考古博物馆，保留一小段连接两处的河边步行。', 'Choose the exhibition at Daut Pasha Hammam or the Archaeological Museum and keep outdoor walking to a short riverside segment.'],
    ['两座古浴场能一起参观吗？', 'Can I visit both former baths on the same walk?', '可以沿市场巷道走到奇夫泰双浴场，再分别看国家美术馆的展期和入口。', 'Walk through the market to Čifte Hammam and check the National Gallery programme and entrance for each building separately.'],
    ['哪座桥最方便去考古博物馆？', 'Which bridge leads to the Archaeological Museum?', '走文明桥；从南岸朝博物馆立面过河，到北桥头后再找场馆入口。', 'Use the Bridge of Civilizations. Cross from the south bank toward the museum façade, then look for the entrance on the north bank.'],
    ['要拍要塞外景也要登顶吗？', 'Do I have to climb Kale to photograph it?', '可先在旧巴扎南侧抬头找山脊上的城墙，把登坡留给想进城门的人。', 'Look for the ridge walls from the southern bazaar approach first. Save the climb for a visit through the gate.'],
    ['怎样控制游览预算？', 'How can I keep the walk inexpensive?', '以公共桥梁、街道和公园为主，选一处付费室内场馆，提前核对当期门票。', 'Make the public bridges, streets and park the core of the route. Pick one paid indoor venue and check its current admission first.'],
  ];
  return (
    <article className="section-padding bg-[var(--bg-primary)]">
      <div className="mx-auto max-w-4xl space-y-9 leading-relaxed">
        {photo && <img className="w-full max-h-[65svh] rounded-xl object-contain bg-[var(--bg-tertiary)]" src={photo.src} alt={photo[locale]} />}
        <div>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold">{choose('斯科普里旧巴扎怎么玩', 'Things to do around Skopje Old Bazaar')}</h1>
          <p className="mt-4 text-lg">{choose('第一次来，从石桥进旧巴扎。半天看古浴场、市场街巷和山上要塞；有一天，再沿瓦尔达尔河走到南岸的公园和教堂。', 'On your first visit, enter the bazaar over Stone Bridge. Spend half a day on historic baths, market lanes and the fortress, or add the south-bank park and cathedral for a full day.')}</p>
          <a className="mt-3 inline-block text-[var(--accent)] hover:underline" href={placeDetails('stone-bridge', locale).map}>{choose('打开石桥起点地图', 'Find the Stone Bridge starting point')}</a>
        </div>
        <section>
          <h2 className="font-display text-2xl font-semibold mb-3">{choose('为什么值得去', 'Why go')}</h2>
          <p>{choose('瓦尔达尔河两侧适合放在同一趟步行里看。北岸可以在几条街巷中辨认奥斯曼古浴场、驿站和礼拜建筑，南岸则可沿广场和河岸观察近现代城市地标。', 'The two sides of the Vardar work well as one walk. The north-bank lanes bring Ottoman baths, inns and places of worship close together, while the south-bank squares and quay connect newer civic landmarks.')}</p>
        </section>
        <section>
          <h2 className="font-display text-2xl font-semibold mb-4">{choose('必看景点', 'Essential stops')}</h2>
          <ol className="list-decimal ps-6 space-y-5">
            {stops.map(([slug, chinese, english]) => (
              <li key={slug}>
                <h3 className="text-lg font-semibold"><Link className="text-[var(--accent)] hover:underline" href={localizedPath(locale, '/nearby/' + slug)}>{placeDetails(slug, locale).title}</Link></h3>
                <p>{choose(chinese, english)}</p>
              </li>
            ))}
          </ol>
        </section>
        {sections.map(([zhTitle, enTitle, chinese, english]) => (
          <section key={enTitle}>
            <h2 className="font-display text-2xl font-semibold mb-3">{choose(zhTitle, enTitle)}</h2>
            <p>{choose(chinese, english)}</p>
          </section>
        ))}
        <section>
          <h2 className="font-display text-2xl font-semibold mb-3">{choose('常见问题', 'Frequently asked questions')}</h2>
          {faq.map(([zhQuestion, enQuestion, chinese, english]) => (
            <details key={enQuestion} className="mb-3 rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] p-4">
              <summary className="cursor-pointer font-semibold">{choose(zhQuestion, enQuestion)}</summary>
              <p className="mt-3">{choose(chinese, english)}</p>
            </details>
          ))}
        </section>
        <a className="text-[var(--accent)] hover:underline" href="#nearby">{choose('继续浏览全部独立景点', 'Browse all individual visitor guides')}</a>
      </div>
    </article>
  );
}
