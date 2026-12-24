'use client'

import Image from 'next/image'
import { useState } from 'react'

type Product = 'geocell' | 'gccm'

export function BuyerHero() {
  const [product, setProduct] = useState<Product>('geocell')
  const isGeocell = product === 'geocell'

  return (
    <section className={`bh-hero ${isGeocell ? 'bh-hero-geocell' : 'bh-hero-gccm'}`} aria-label="Product highlights">
      {isGeocell && (
        <Image key="geocell" src="/images/hero-bg.webp" alt="" width={1920} height={1080} priority />
      )}

      <div className="bh-wrap">
        <div className="bh-switch" role="group" aria-label="Choose featured product">
          <button type="button" aria-controls="bh-geocell" aria-pressed={isGeocell} onClick={() => setProduct('geocell')}>PCA Geocell</button>
          <button type="button" aria-controls="bh-gccm" aria-pressed={!isGeocell} onClick={() => setProduct('gccm')}>Concrete Blanket (GCCM)</button>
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
            <figure className="bh-installation">
              {isGeocell ? null : (
                <Image
                  src="/images/concrete-blanket/drainage-1.jpg"
                  alt="A worker unrolling Concrete Blanket along a drainage ditch"
                  width={1080}
                  height={1080}
                  loading="eager"
                />
              )}
              <figcaption>Application illustration</figcaption>
            </figure>
            <p className="bh-label">Channel and ditch lining</p>
            <h2>Concrete Blanket (GCCM) for civil drainage</h2>
            <p className="bh-intro">Explore standard uncoated GCCM in 6, 10 and 15 mm for channel and ditch lining.</p>
            <div className="bh-actions">
              <a className="bh-button" href="/contact?product=concrete-blanket&amp;application=Channel+Lining">Request a GCCM quote</a>
              <a className="bh-button bh-outline" href="/products/concrete-blanket#specifications">View specifications</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
