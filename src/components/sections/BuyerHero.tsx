'use client'

import { useEffect, useRef, useState } from 'react'

type Product = 'geocell' | 'gccm'

const bannerRoot = '/images/banners/'
const phone = '(max-width: 540px)'

function BannerPicture({ product, active, onLoad }: { product: Product; active: boolean; onLoad?: () => void }) {
  const isChannel = product === 'gccm'
  const base = bannerRoot + (isChannel ? 'gccm-channel' : 'geocell')
  return (
    <picture className={`bh-picture bh-picture-${product}${active ? ' bh-picture-active' : ''}`} aria-hidden={!active}>
      <source media={phone} type="image/avif" srcSet={`${base}-mobile-480.avif 480w, ${base}-mobile-800.avif 800w`} sizes="100vw" />
      <source media={phone} type="image/webp" srcSet={base + (isChannel ? '-mobile.webp' : '-mobile-fallback.webp')} />
      {isChannel ? (
        // Use the original WebP on wide or high-density displays to retain fabric detail.
        <source media="(max-width: 1200px) and (max-resolution: 1dppx)" type="image/avif" srcSet={base + '-1200.avif'} />
      ) : (
        <source type="image/avif" srcSet={`${base}-960.avif 960w, ${base}-1600.avif 1600w`} sizes="100vw" />
      )}
      {/* The static export serves pre-compressed assets without an image optimization server. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={base + (isChannel ? '-1920.webp' : '-fallback.webp')}
        alt={product === 'gccm' ? 'Crew installing Concrete Blanket along a drainage channel on a vegetated slope' : ''}
        width={isChannel ? 1920 : 1200}
        height={isChannel ? 1084 : 675}
        loading="eager"
        decoding="async"
        fetchPriority={active ? 'high' : 'low'}
        onLoad={onLoad}
      />
    </picture>
  )
}

export function BuyerHero() {
  const [product, setProduct] = useState<Product>('geocell')
  const [prepareGccm, setPrepareGccm] = useState(false)
  const heroRef = useRef<HTMLElement>(null)
  const isGeocell = product === 'geocell'

  function warmGccm() {
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection
    if (!connection?.saveData && !/2g/.test(connection?.effectiveType ?? '')) setPrepareGccm(true)
  }

  // A cached first image can finish before hydration. Only warm the secondary
  // photo after the primary has loaded, and respect data-saving connections.
  useEffect(() => {
    const primary = heroRef.current?.querySelector<HTMLImageElement>('.bh-picture-geocell img')
    if (primary?.complete && primary.naturalWidth > 0) warmGccm()
  }, [])

  function selectProduct(next: Product) {
    if (next === 'gccm') setPrepareGccm(true)
    setProduct(next)
  }

  return (
    <section ref={heroRef} className={`bh-hero ${isGeocell ? 'bh-hero-geocell' : 'bh-hero-gccm'}`} aria-label="Product highlights">
      <BannerPicture product="geocell" active={isGeocell} onLoad={warmGccm} />
      {prepareGccm && <BannerPicture product="gccm" active={!isGeocell} />}

      <div className="bh-wrap">
        <div className="bh-switch" role="group" aria-label="Choose featured product">
          <button type="button" aria-controls="bh-geocell" aria-pressed={isGeocell} onClick={() => selectProduct('geocell')}>PCA Geocell</button>
          <button type="button" aria-controls="bh-gccm" aria-pressed={!isGeocell} onClick={() => selectProduct('gccm')}>Concrete Blanket (GCCM)</button>
        </div>
        <div className="bh-slides">
          <div className="bh-slide" id="bh-geocell" aria-hidden={!isGeocell} inert={!isGeocell}>
            <p className="bh-label">Cellular confinement systems</p>
            <h1>PCA Geocell for roads and slopes</h1>
            <p className="bh-intro">Compare panel sizes and material grades for road base stabilization, access roads and slope protection.</p>
            <div className="bh-actions">
              <a className="bh-button" href="/contact?product=geocell">Request a geocell quote</a>
              <a className="bh-button bh-outline" href="/products/geocell/specifications">View specifications</a>
            </div>
          </div>
          <div className="bh-slide" id="bh-gccm" aria-hidden={isGeocell} inert={isGeocell}>
            <p className="bh-label">Channel and ditch lining</p>
            <h2>Concrete Blanket (GCCM) for civil drainage</h2>
            <p className="bh-intro">Explore standard uncoated GCCM in 6, 10 and 15 mm for channel and ditch lining.</p>
            <div className="bh-actions">
              <a className="bh-button" href="/contact?product=concrete-blanket&amp;application=Channel+Lining">Request a GCCM quote</a>
              <a className="bh-button bh-outline" href="/products/concrete-blanket#specifications">View specifications</a>
            </div>
            <p className="bh-image-note">Application illustration</p>
          </div>
        </div>
      </div>
    </section>
  )
}
