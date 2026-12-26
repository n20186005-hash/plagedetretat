import { Link } from "wouter";

import { CoastalNotice } from "@/components/CoastalNotice";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { Card } from "@/components/ui/card";
import { etretatGuide } from "@/lib/etretatGuide";
import type { SupportedLanguageCode } from "@/lib/site";

const sources = [
  "https://etretat.fr/arrete-municipal-de-promenade/",
  "https://etretat.fr/demarche/preparez-votre-sejour-a-etretat/",
  "https://www.lehavre-etretat-tourisme.com/fr/fiche/etretat/le-clos-lupin-maison-maurice-leblanc_TFOPCUNORM00FS0008A/",
  "https://www.lehavre-etretat-tourisme.com/fr/fiche/etretat/ferme-eglise-notre-dame-de-l-assomption_TFOPCUNOR076V51IX4G/",
  "https://www.seine-maritime-tourisme.com/offres/valleuse-dantifer-la-poterie-cap-dantifer-fr-5134934/",
  "https://www.lehavre-etretat-tourisme.com/fr/fiche/etretat/parc-des-roches_TFOLOINOR076FS0006J/",
  "https://etretatgarden.fr/tickets",
  "https://velo-rails-etretat.fr/billetterie/",
  "https://velo-rails-etretat.fr/parcours-horaires-tarifs/",
  "https://maree.shom.fr/",
  "https://lannuaire.service-public.fr/",
] as const;

const circuits = [
  { id: "heritage", color: "#a13267", points: [[222, 194], [258, 217], [310, 207]], refs: [2, 3] },
  { id: "nature", color: "#22704a", points: [[127, 441], [88, 413], [65, 369]], refs: [4] },
  { id: "seafront", color: "#1665a7", points: [[152, 173], [180, 150], [216, 126]], refs: [0, 9] },
  { id: "family", color: "#985500", points: [[222, 194], [290, 117], [269, 87]], refs: [5, 6] },
  { id: "countryside", color: "#6743a0", points: [[402, 368], [375, 317], [334, 259]], refs: [7, 8] },
] as const;

const frenchSeafrontLinks = [
  { href: "/falaises-etretat/", text: "Guide des falaises" },
  { href: "/galets-etretat/", text: "Les galets d’Étretat" },
  { href: "/points-photo-etretat/", text: "Points photo" },
];

function RouteMap({ copy }: { copy: (typeof etretatGuide)[SupportedLanguageCode] }) {
  const [channel, town, southwest, east, aval, amont] = copy.areas;
  return (
    <figure className="my-6 grid gap-4 sm:grid-cols-[minmax(0,23rem)_1fr] sm:items-center">
      <svg viewBox="0 0 450 500" role="img" aria-labelledby="itinerary-map-title" className="block h-auto w-full rounded-3xl border">
        <title id="itinerary-map-title">{copy.map}</title>
        <rect width="450" height="500" fill="#eff0dd" />
        <path d="M0 0H422C387 31 302 21 253 66S228 123 181 148 151 214 108 260 66 314 50 351 25 368 0 421Z" fill="#d2e8ed" />
        <path d="M0 421C25 368 34 388 50 351S64 305 108 260 137 172 181 148 204 111 253 66 380 31 422 0" fill="none" stroke="#85a6a6" strokeWidth="3" strokeLinecap="round" />
        <path d="M80 474Q172 419 199 296T288 149M280 469Q320 406 348 393T441 420M286 279Q324 275 353 207T440 146" fill="none" stroke="#d6dcc2" strokeWidth="2" />
        <g fill="#344d56" fontSize="16" fontWeight="600">
          <text x="20" y="44">{channel}</text><text x="177" y="270">{town}</text>
          <text x="109" y="470">{southwest}</text><text x="339" y="403">{east}</text>
          <text x="100" y="210">{aval}</text><text x="213" y="76">{amont}</text>
        </g>
        <g fill="#344d56" fontSize="14">
          <text x="46" y="145">Place Victor Hugo</text><text x="166" y="223">Les Halles</text>
          <text x="306" y="116">Parc des Roches</text><text x="48" y="348">Valleuse d’Antifer</text>
          <text x="321" y="425">Gare des Loges</text>
        </g>
        {circuits.map(({ id, color, points }) => (
          <g key={id}>
            <polyline points={points.map(([x, y]) => `${x},${y}`).join(" ")}
              fill="none" stroke={color} strokeWidth="4" strokeDasharray="6 6" strokeLinecap="round" />
            {points.map(([x, y], index) => (id !== "heritage" && id !== "family" || index !== 0) && (
              <g key={x}>
                <circle cx={x} cy={y} r="10" fill={color} stroke="#fff" strokeWidth="2" />
                <text x={x} y={y + 4} textAnchor="middle" fontWeight="700" fontSize="11" fill="#fff">{index + 1}</text>
              </g>
            ))}
          </g>
        ))}
        <g>
          <path d="M222 184a10 10 0 0 0 0 20Z" fill="#a13267" />
          <path d="M222 184a10 10 0 0 1 0 20Z" fill="#985500" />
          <circle cx="222" cy="194" r="10" fill="none" stroke="#fff" strokeWidth="2" />
          <text x="222" y="198" textAnchor="middle" fontWeight="700" fontSize="11" fill="#fff">1</text>
        </g>
      </svg>
      <figcaption className="space-y-4 text-sm text-muted-foreground">
        <p>{copy.caption}</p>
        <ul className="grid gap-1">
          {circuits.map(({ id, color }, index) => (
            <li key={id}>
              <a href={`#route-${id}`} className="inline-flex min-h-11 items-center gap-3 rounded px-1 text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-offset-2">
                <span className="w-7 border-t-[3px] border-dashed" style={{ borderColor: color }} aria-hidden="true" />
                {copy.routes[index].name}
              </a>
            </li>
          ))}
        </ul>
      </figcaption>
    </figure>
  );
}

export function EtretatRouteGuide({ language }: { language: SupportedLanguageCode }) {
  const copy = etretatGuide[language];
  const sourceUrls = sources.map((url, index) =>
    language === "en" && index === 6 ? "https://etretatgarden.fr/en/tickets" : url
  );

  return (
    <>
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 pt-4">
        <Link href="/" className="rounded text-sm underline underline-offset-4 focus-visible:outline-2">{copy.home}</Link>
        <LanguageSwitcher />
      </div>
      <section className="mt-4 border-y bg-card/35">
        <div className="mx-auto max-w-5xl space-y-5 px-4 py-10 sm:py-14">
          <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">{copy.h1}</h1>
          <p className="max-w-3xl leading-relaxed text-muted-foreground sm:text-lg">{copy.intro}</p>
        </div>
      </section>
      <div className="mx-auto max-w-5xl space-y-12 px-4 py-8">
        <CoastalNotice />
        <section aria-labelledby="guide-map">
          <h2 id="guide-map" className="text-2xl font-semibold">{copy.map}</h2>
          <RouteMap copy={copy} />
        </section>
        <section className="space-y-4" aria-labelledby="guide-routes">
          <h2 id="guide-routes" className="text-2xl font-semibold">{copy.routesTitle}</h2>
          {circuits.map(({ id, refs }, index) => {
            const { name, duration, summary, stops, advice } = copy.routes[index];
            return (
              <Card id={`route-${id}`} key={id} className="scroll-mt-4 gap-4 rounded-2xl p-4 sm:p-6">
                <h3 className="text-xl font-semibold">{name}</h3>
                <p className="text-sm text-muted-foreground"><strong className="text-foreground">{duration}</strong> · {summary}</p>
                <ol className="list-decimal space-y-3 pl-5 leading-relaxed">
                  {stops.map((stop, stopIndex) => {
                    const related = language === "fr" && id === "seafront" ? frenchSeafrontLinks[stopIndex] : undefined;
                    return <li key={stop}>{stop}{related && <> <Link href={related.href} className="underline">{related.text}</Link></>}</li>;
                  })}
                </ol>
                <p className="text-sm leading-relaxed text-muted-foreground">{advice}</p>
                <ul className="flex flex-wrap gap-2">
                  {refs.map((ref) => (
                    <li key={ref} className="w-full sm:w-auto">
                      <a className="flex min-h-12 items-center justify-center rounded-lg border border-border bg-muted px-4 py-2 text-center text-sm font-medium text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-offset-2" href={sourceUrls[ref]}>{copy.sources[ref]}</a>
                    </li>
                  ))}
                </ul>
              </Card>
            );
          })}
        </section>
        <section className="space-y-4" aria-labelledby="visit-tips">
          <h2 id="visit-tips" className="text-2xl font-semibold">{copy.tipsTitle}</h2>
          <ul className="list-disc space-y-3 pl-5">{copy.tips.map((tip) => <li key={tip}>{tip}</li>)}</ul>
        </section>
        <section className="space-y-4" aria-labelledby="route-faq">
          <h2 id="route-faq" className="text-2xl font-semibold">{copy.faqTitle}</h2>
          <dl className="space-y-4">
            {copy.faq.map(([question, answer]) => (
              <div key={question}><dt className="font-semibold">{question}</dt><dd className="mt-1 text-muted-foreground">{answer}</dd></div>
            ))}
          </dl>
        </section>
        <section className="space-y-4" aria-labelledby="route-sources">
          <h2 id="route-sources" className="text-2xl font-semibold">{copy.sourcesTitle}</h2>
          <ul className="list-disc space-y-2 pl-5">
            {sourceUrls.map((url, index) => <li key={url}><a href={url} className="underline underline-offset-4">{copy.sources[index]}</a></li>)}
          </ul>
        </section>
      </div>
    </>
  );
}
