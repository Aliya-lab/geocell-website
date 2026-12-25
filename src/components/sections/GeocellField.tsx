const examples = {
  face: {
    image: '/images/case-5.webp',
    title: 'Layered geocell face',
    caption: 'Soil-filled geocell courses step back from the edge of a paved corridor.',
    check: 'Does the drawing show stacked courses or a single layer over a slope? For stacked work, send a section with the depth and number of courses. The visible face alone gives no panel quantity.',
    action: 'Ask about a layered face',
  },
  bend: {
    image: '/images/case-3.webp',
    title: 'Channel bend',
    caption: 'Green geocells follow the outside of a bend. Stone-filled cells are visible on the opposite bank.',
    check: 'Mark each bank separately on the plan. For a curved reach, give the length along each bank and show the limits of the lining on a cross section.',
    action: 'Discuss a channel section',
  },
  edge: {
    image: '/images/case-6.webp',
    title: 'Bank at the waterline',
    caption: 'Rows of open geocells are visible below the exposed soil bank, just above the water.',
    check: 'A waterline in a photo captures one moment. Include the expected water levels, flow conditions and toe detail so the designer can check the full extent of protection.',
    action: 'Discuss bank protection',
  },
}

type FieldKey = keyof typeof examples

export function FieldPhoto({ example }: { example: FieldKey }) {
  const item = examples[example]
  return (
    <figure itemScope itemType="https://schema.org/ImageObject">
      <img src={item.image} width={720} height={540} alt={item.caption} itemProp="contentUrl"
        loading="lazy" decoding="async" className="block w-full h-auto rounded-card" />
      <figcaption itemProp="caption" className="mt-3 text-sm leading-relaxed text-slate-rock-600">{item.caption}</figcaption>
    </figure>
  )
}

export function GeocellFieldGallery() {
  return (
    <section className="my-10 scroll-mt-24" id="geocell-field" aria-labelledby="field-heading">
      <h3 id="field-heading" className="font-heading text-2xl font-bold text-slate-rock-700">Geocell field photos and measurement notes</h3>
      <p className="mt-3 mb-6 max-w-3xl leading-relaxed text-slate-rock-600">These site photographs from the SylvaGeo application archive show how panel layouts vary. Use the notes to identify which dimensions to send with your drawing. Each project needs its own material specification and design review.</p>
      <div className="grid md:grid-cols-3 gap-6">
        {(Object.keys(examples) as FieldKey[]).map(key => {
          const item = examples[key]
          return <article key={key} id={'field-' + key} className="flex flex-col scroll-mt-24">
            <FieldPhoto example={key} />
            <h4 className="mt-4 font-heading text-xl font-semibold text-slate-rock-700">{item.title}</h4>
            <p className="my-2 leading-relaxed flex-1">{item.check}</p>
            <a href={'/contact?product=geocell&field=' + key} className="inline-flex min-h-[44px] items-center text-eco-forest-800 font-medium underline underline-offset-4">{item.action} →</a>
          </article>
        })}
      </div>
    </section>
  )
}

const archive = {
  aggregate: 'Crushed stone fills black geocells up to the exposed panel edge.',
  slope: 'Expanded geocells follow the slope from the crest toward the toe.',
  bank: 'Black geocell panels run along a bank between the water and the earthworks.',
  cells: 'Perforations are visible in the geocell walls above the soil infill.',
  pin: 'A hooked pin is positioned at a junction between geocell walls.',
  packing: 'Collapsed geocell panels are strapped in bundles on wooden supports.',
}

// Static export uses pre-sized derivatives. The smaller pin photograph has no enlarged variant.
export function ArchivePhoto({ name }: { name: keyof typeof archive }) {
  const path = '/images/geocell-field/' + name
  return (
    <figure itemScope itemType="https://schema.org/ImageObject">
      <img itemProp="contentUrl" src={path + '-480.webp'}
        srcSet={name === 'pin' ? undefined : path + '-480.webp 480w, ' + path + '-960.webp 960w'}
        sizes={name === 'pin' ? undefined : '(max-width: 767px) 92vw, (max-width: 1199px) 45vw, 530px'}
        width={480} height={360} alt={archive[name]} loading="lazy" decoding="async"
        className="block w-full h-auto rounded-card" />
      <figcaption itemProp="caption" className="mt-3 text-sm leading-relaxed text-slate-rock-600">{archive[name]}</figcaption>
    </figure>
  )
}
