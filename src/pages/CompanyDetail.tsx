import { usePublicCompanies, type PublicCompany } from '@/hooks/use-public-companies';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  CalendarDays,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { CompanyLogo } from '@/components/CompanyLogo';
import { ResponsiveCopy } from '@/components/ResponsiveCopy';
import { AwardIssuerMark } from '@/components/AwardIssuerMark';
import Seo, { SITE_URL } from '@/components/Seo';
import retailImage from '@/assets/optimized/retail-store.webp';
import supunTradersImage from '@/assets/optimized/supun-traders-real-storefront.webp';
import distributorsImage from '@/assets/optimized/supun-traders-storefront-v4.webp';
import area56Image from '@/assets/optimized/area-56-rooftop-night.webp';
import superCenterImage from '@/assets/optimized/supun-super-center-landscape-v1.webp';
import superCenterPortrait from '@/assets/optimized/supun-super-center-enhanced-v1.webp';
import arcadeLandscape from '@/assets/optimized/supun-arcade-landscape-v1.webp';
import manufacturingImage from '@/assets/optimized/sector-manufacturing-v2.webp';
import footwearImage from '@/assets/optimized/ymac-footwear-collection-v2.webp';
import panProductionImage from '@/assets/optimized/aerostar-pan-production-real-v2.webp';
import helmetImage from '@/assets/optimized/camy-cs832-news-workshop-v1.webp';
import rodsonsImage from '@/assets/optimized/rodsons-factory-real-v2.webp';
import acAssemblyImage from '@/assets/optimized/ac-assembly-real-v2.webp';
import ecotempImage from '@/assets/optimized/camy-factory-technician.webp';
import cookwareImage from '@/assets/optimized/cookware-manufacturing.webp';
import './CompanyDetail.css';

const companyImages: Record<string, string> = {
  'united-electricals-engineering': '/images/news/united-electricals-takeover-2026.webp',
  'supun-traders': supunTradersImage,
  'supun-traders-distributors': distributorsImage,
  'supun-super-center': superCenterImage,
  'supun-arcade-residency': arcadeLandscape,
  'area-56': area56Image,
  'supun-aerosoft': footwearImage,
  'aerostar-home-appliances': panProductionImage,
  'camy-smart': helmetImage,
  rodsons: rodsonsImage,
  'new-camy-smart': cookwareImage,
  'fuji-industries': acAssemblyImage,
  ecotemp: ecotempImage,
  'camy-global': retailImage,
};

const CompanyBrandCard = ({ company }: { company: PublicCompany }) => {
  const content = (
    <>
      <CompanyLogo
        companyId={company.id}
        companyName={company.shortName}
        logoUrl={company.logoUrl}
        placement="detail"
        className="company-detail-hero-logo company-brand-art"
        imageClassName="h-full w-full object-contain"
      />
    </>
  );
  return company.website ? (
    <a
      href={company.website}
      target="_blank"
      rel="noopener noreferrer"
      className="company-brand-card"
      aria-label={`Visit ${company.shortName} official website`}
    >
      {content}
    </a>
  ) : (
    <div className="company-brand-card">{content}</div>
  );
};

const CompanyDetail = () => {
  const { companies, isLoading: companiesLoading } = usePublicCompanies();
  const { id } = useParams();
  const company = companies.find((item) => item.id === id);
  if (!company && companiesLoading)
    return <div className="min-h-[60vh] px-6 py-40 text-center">Loading company...</div>;

  if (!company)
    return (
      <section className="flex min-h-[70vh] items-center bg-[#f3f6f8]">
        <Seo
          title="Company Not Found | Supun Group of Companies"
          description="The requested Supun Group company page is unavailable."
          noindex
        />
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-semibold normal-case text-[#102746]">Company not found</h1>
          <p className="mt-4 text-[#637186]">The company page you requested is unavailable.</p>
          <Link
            to="/companies"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#102746] px-6 py-3 font-semibold text-white"
          >
            <ArrowLeft size={17} />
            Our Companies
          </Link>
        </div>
      </section>
    );

  const canonicalPath = `/companies/${company.id}`;
  const heroImage = companyImages[company.id] || manufacturingImage;
  const mobileHeroImage =
    company.id === 'supun-super-center'
      ? superCenterPortrait
      : company.id === 'supun-arcade-residency'
        ? '/images/supun-arcade-exterior-no-signage.webp'
        : undefined;
  const hasContact = company.phone || company.email || company.location || company.website;

  return (
    <div className="min-h-screen bg-[#f3f6f8] text-[#102746]">
      <svg width="0" height="0" aria-hidden="true" className="absolute pointer-events-none">
        <defs>
          <filter id="company-logo-remove-white" colorInterpolationFilters="sRGB">
            <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  -1 -1 -1 0 3" />
            <feComponentTransfer><feFuncA type="linear" slope="2.5" intercept="-0.08" /></feComponentTransfer>
            <feComposite in2="SourceGraphic" operator="in" />
          </filter>
        </defs>
      </svg>
      <Seo
        title={`${company.shortName} | Supun Group of Companies`}
        description={company.description}
        keywords={`${company.shortName}, ${company.industry}, Supun Group of Companies, Sri Lanka`}
        path={canonicalPath}
        image={heroImage}
        jsonLd={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Organization',
              name: company.name,
              url: `${SITE_URL}${canonicalPath}`,
              description: company.description,
              foundingDate: company.established,
              parentOrganization: {
                '@type': 'Organization',
                name: 'Supun Group of Companies',
                url: SITE_URL,
              },
              ...(company.website ? { sameAs: [company.website] } : {}),
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: 'Our Companies',
                  item: `${SITE_URL}/companies`,
                },
                {
                  '@type': 'ListItem',
                  position: 3,
                  name: company.shortName,
                  item: `${SITE_URL}${canonicalPath}`,
                },
              ],
            },
          ],
        }}
      />

      <section
        data-company-id={company.id}
        className="company-profile-hero relative isolate min-h-[520px] overflow-hidden pb-14 pt-32 text-white md:flex md:items-end md:pb-16 md:pt-40"
      >
        <picture>
          {mobileHeroImage && <source media="(max-width: 767px)" srcSet={mobileHeroImage} />}
          <img
            src={heroImage}
            alt={
              company.id === 'supun-super-center'
                ? 'Supun Super Center storefront in Colombo'
                : company.id === 'supun-arcade-residency'
                  ? 'Supun Arcade Residency building in Colombo'
                  : `${company.shortName} business`
            }
            className="company-profile-hero-photo absolute inset-0 -z-20 h-full w-full object-cover"
            fetchPriority="high"
            decoding="async"
          />
        </picture>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#041426]/95 via-[#071d37]/84 to-[#071d37]/62" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#041426]/55 via-transparent to-[#041426]/15" />
        <div className="container mx-auto px-4">
          <div className="mb-7 flex flex-wrap items-center gap-4">
            {company.website && (
              <a
                href={company.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur transition hover:border-[#efbd55] hover:bg-[#efbd55] hover:text-[#071d37]"
              >
                Official website <ExternalLink size={15} />
              </a>
            )}
          </div>
          <div className="company-detail-hero-grid grid items-end gap-7">
            <div className="company-detail-hero-copy max-w-4xl">
              <div className="mb-5 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#071d37]/45 px-4 py-2 text-xs font-semibold backdrop-blur">
                  <BriefcaseBusiness size={15} className="text-[#efbd55]" />
                  {company.industry}
                </span>
                {company.established && (
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#071d37]/45 px-4 py-2 text-xs font-semibold backdrop-blur">
                    <CalendarDays size={15} className="text-[#efbd55]" />
                    Established {company.established}
                  </span>
                )}
              </div>
              <p className="text-sm font-bold uppercase tracking-[.18em] text-[#efbd55]">
                {company.tagline}
              </p>
              <h1 className="mt-4 text-4xl font-semibold normal-case leading-[1.04] tracking-[-.04em] sm:text-5xl">
                {company.name}
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-white/80">
                {company.description}
              </p>
            </div>
            <CompanyBrandCard company={company} />
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="company-detail-content-grid container relative mx-auto grid max-w-7xl items-start gap-8 px-4">
          <div className="company-detail-primary min-w-0 space-y-8">
            <article className="rounded-2xl border border-[#102746]/10 bg-white p-7 shadow-[0_10px_30px_rgba(16,39,70,.06)] sm:p-9">
              <p className="text-xs font-bold uppercase tracking-[.18em] text-[#315f9f]">
                About the company
              </p>
              <h2 className="mt-3 text-3xl font-semibold normal-case tracking-[-.03em] md:text-4xl">
                Our story
              </h2>
              <div className="mt-5 h-0.5 w-14 bg-[#d79a22]" />
              <div className="mt-4 text-base font-medium leading-7 text-[#405268]">
                <ResponsiveCopy summary={company.description}>
                  <p>{company.fullDescription}</p>
                </ResponsiveCopy>
              </div>
            </article>

            <article className="rounded-2xl border border-[#102746]/10 bg-white p-7 sm:p-9">
              <p className="text-xs font-bold uppercase tracking-[.18em] text-[#315f9f]">
                Capabilities
              </p>
              <h2 className="mt-3 text-3xl font-semibold normal-case tracking-[-.025em]">
                Key features
              </h2>
              <ul className="mt-6 divide-y divide-[#102746]/10 border-y border-[#102746]/10">
                {company.features.map((feature) => (
                  <li key={feature} className="py-4 text-base leading-7 text-[#405268]">
                    {feature}
                  </li>
                ))}
              </ul>
            </article>

            {company.awards && company.awards.length > 0 && (
              <article className="grid overflow-hidden rounded-2xl border border-[#102746]/10 bg-white shadow-[0_10px_30px_rgba(16,39,70,.06)] md:grid-cols-[14rem_1fr]">
                <div className="flex flex-col justify-center border-b border-[#dca334]/20 bg-[#fff8e8] p-6 md:border-b-0 md:border-r sm:p-7">
                  <span className="mb-4 h-1 w-10 rounded-full bg-[#d79a22]" />
                  <p className="text-[10px] font-bold uppercase tracking-[.16em] text-[#a66d0d]">
                    Awards &amp; recognition
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold normal-case leading-tight text-[#102746]">
                    Recognised for excellence.
                  </h2>
                </div>

                <div
                  className={`grid gap-px bg-[#102746]/10 ${company.awards.length > 1 ? 'lg:grid-cols-2' : ''}`}
                >
                  {company.awards.map((award) => {
                    const [awardName, issuer = 'Industry recognition'] = award.split(' — ');
                    const isCertification = awardName.toLowerCase().includes('made in sri lanka');
                    return (
                      <div
                        key={award}
                        className="grid items-center gap-5 bg-white p-5 sm:grid-cols-[8rem_1fr] sm:p-6"
                      >
                        <div className="flex h-20 min-w-0 items-center justify-center overflow-hidden rounded-lg border border-[#102746]/8 bg-[#f7f9fb] px-3">
                          <AwardIssuerMark issuer={issuer} certification={isCertification} />
                        </div>
                        <div>
                          <span className="text-[8px] font-bold uppercase tracking-[.18em] text-[#a66d0d]">
                            {isCertification ? 'National certification' : 'Industry recognition'}
                          </span>
                          <h3 className="mt-1.5 text-lg font-semibold normal-case leading-6 text-[#102746]">
                            {awardName}
                          </h3>
                          <p className="mt-2 text-sm text-[#728093]">Awarded by {issuer}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </article>
            )}
          </div>

          <aside className="company-detail-aside min-w-0">
            <div className="sticky top-28 overflow-hidden rounded-2xl bg-[#0b2747] text-white shadow-[0_18px_45px_rgba(11,39,71,.18)]">
              <div className="border-b border-white/10 p-7">
                <p className="text-xs font-bold uppercase tracking-[.16em] text-[#efbd55]">
                  Company information
                </p>
                <h2 className="mt-2 text-2xl font-semibold normal-case">Connect with us</h2>
              </div>
              <div className="space-y-5 p-7 text-sm">
                {company.established && (
                  <div className="flex gap-3">
                    <CalendarDays size={19} className="shrink-0 text-[#efbd55]" />
                    <div>
                      <p className="text-xs uppercase tracking-wider text-white/45">Established</p>
                      <p className="mt-1 font-semibold">{company.established}</p>
                    </div>
                  </div>
                )}
                <div className="flex gap-3">
                  <BriefcaseBusiness size={19} className="shrink-0 text-[#efbd55]" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-white/45">Industry</p>
                    <p className="mt-1 font-semibold">{company.industry}</p>
                  </div>
                </div>
                {company.phone && (
                  <a
                    href={`tel:${company.phone.replace(/[^+\d]/g, '')}`}
                    className="flex gap-3 transition hover:text-[#efbd55]"
                  >
                    <Phone size={19} className="shrink-0 text-[#efbd55]" />
                    <span>{company.phone}</span>
                  </a>
                )}
                {company.email && (
                  <a
                    href={`mailto:${company.email}`}
                    className="flex gap-3 break-all transition hover:text-[#efbd55]"
                  >
                    <Mail size={19} className="shrink-0 text-[#efbd55]" />
                    <span>{company.email}</span>
                  </a>
                )}
                {company.location && (
                  <div className="flex gap-3">
                    <MapPin size={19} className="shrink-0 text-[#efbd55]" />
                    <span className="leading-6">{company.location}</span>
                  </div>
                )}
                {company.website && (
                  <a
                    href={company.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl bg-[#efbd55] px-5 py-4 font-bold text-[#071d37] transition hover:bg-white"
                  >
                    Visit website <ExternalLink size={17} />
                  </a>
                )}
                {!hasContact && (
                  <p className="leading-6 text-white/60">
                    Additional contact details will be published when confirmed.
                  </p>
                )}
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#f3f7fb] px-4 pb-12 sm:pb-14 md:pb-20">
        <div className="relative mx-auto max-w-7xl isolate overflow-hidden rounded-[2rem] bg-[#071b2d] px-7 py-10 text-white shadow-[0_30px_80px_rgba(7,27,45,.20)] sm:px-12 sm:py-12 md:rounded-[3rem] lg:px-20 lg:py-14">
          <div className="absolute inset-y-0 right-0 -z-10 w-full bg-[radial-gradient(circle_at_85%_35%,rgba(217,154,36,.16),transparent_30%),linear-gradient(115deg,transparent_45%,rgba(25,83,132,.38))] lg:w-2/3" />
          <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-4xl font-semibold normal-case leading-none tracking-[-0.04em] text-[#efbd55] sm:text-5xl">
              Explore the Group
            </h2>
            <Link
              to="/companies"
              className="group inline-flex w-fit items-center gap-7 rounded-full bg-[#efbd55] px-6 py-4 font-semibold text-[#071b2d] transition duration-300 hover:bg-white"
            >
              All companies{' '}
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#071b2d] text-white transition duration-300 group-hover:translate-x-1 group-hover:bg-[#78be43]">
                <ArrowRight size={18} />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CompanyDetail;
