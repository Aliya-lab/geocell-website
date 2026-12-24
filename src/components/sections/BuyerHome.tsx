import Image from 'next/image'

export function BuyerHome() {
  return (
    <div className="buyer">
      <section className="bh-hero">
        <Image src="/images/hero-bg.webp" alt="" width={1920} height={1080} priority />
        <div className="bh-wrap">
          <p className="bh-label">Cellular confinement systems</p>
          <h1>PCA Geocell for roads and slopes</h1>
          <p className="bh-intro">Compare panel sizes and material grades for road base stabilization, access roads and slope protection.</p>
          <div className="bh-actions">
            <a className="bh-button" href="/contact?product=geocell">Request a geocell quote</a>
            <a className="bh-button bh-outline" href="/products/geocell/specifications">View specifications</a>
          </div>
          <a className="bh-plain" href="/products/concrete-blanket">Concrete Blanket (GCCM) for drainage <span aria-hidden="true">→</span></a>
        </div>
      </section>

      <nav id="cases" aria-label="Geocell project guides" className="bh-wrap bh-routes">
        <a href="/products/geocell/road-base">
          <strong>Road base &amp; access roads</strong>
          <span>Identify the traffic, subgrade and aggregate details needed for a quote.</span>
        </a>
        <a href="/products/geocell/slope-protection">
          <strong>Slope protection</strong>
          <span>Check slope dimensions, infill and anchorage requirements.</span>
        </a>
        <a href="/products/geocell">
          <strong>PCA Geocell range</strong>
          <span>Compare material properties and weld strengths across grades A to D.</span>
        </a>
      </nav>

      <section id="products" className="bh-light">
        <div className="bh-wrap bh-split">
          <Image src="/images/product-showcase.webp" width={960} height={720} alt="Expanded green geocell panels with perforated walls and aggregate infill" />
          <div>
            <p className="bh-label">Geocell specifications</p>
            <h2>Which panel does your project specify?</h2>
            <p>Material grade and panel geometry are separate choices. Check both against your drawings before comparing quotes.</p>
            <dl>
              <div><dt>Reference grades</dt><dd>A, B, C, D</dd></div>
              <div><dt>Cell heights</dt><dd>100, 120, 150, 200 mm</dd></div>
              <div><dt>Also specify</dt><dd>Weld spacing and expanded size</dd></div>
            </dl>
            <p className="bh-note">Reference sizes only. Confirm availability and project suitability separately.</p>
            <a className="bh-plain" href="/products/geocell#specifications">Compare grades side by side <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </section>

      <section id="features" className="bh-wrap bh-review">
        <div>
          <p className="bh-label">Supplier review</p>
          <h2>What to check before ordering</h2>
          <p>SylvaGeo is a China-based supplier working with manufacturing partners. Tell us which documents your project requires so we can check availability for the specified grade.</p>
          <a className="bh-plain" href="/about">About SylvaGeo <span aria-hidden="true">→</span></a>
        </div>
        <div>
          <h3>Technical documents</h3>
          <p>Send the required test method, acceptance criteria or specification reference.</p>
          <a className="bh-plain" href="/contact?product=geocell&amp;intent=documents">Request geocell documents <span aria-hidden="true">→</span></a>
          <h3>Pricing and delivery</h3>
          <p>Include the application, quantity with units, destination ZIP or postal code and target date. Flag any packing or delivery constraints.</p>
          <div className="bh-actions">
            <a className="bh-button" href="/contact?product=geocell">Request a geocell quote</a>
            <a className="bh-plain" href="/support#project-brief">Project checklist <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </section>

      <section id="concrete-blanket" className="bh-light">
        <div className="bh-wrap bh-split bh-gccm">
          <Image src="/images/concrete-blanket/concrete-blanket-roll-v3.jpg" alt="End view of a rolled Concrete Blanket" width={1600} height={1279} />
          <div>
            <p className="bh-label">Civil drainage</p>
            <h2>Concrete Blanket (GCCM)</h2>
            <p>Review 6, 10 and 15 mm thicknesses for channel and ditch lining. The standard uncoated mat has no membrane.</p>
            <a className="bh-plain" href="/products/concrete-blanket/channel-lining">Channel lining guide <span aria-hidden="true">→</span></a>
            <div className="bh-actions">
              <a className="bh-button" href="/products/concrete-blanket">Explore GCCM</a>
              <a className="bh-plain" href="/contact?product=concrete-blanket">Request a GCCM quote <span aria-hidden="true">→</span></a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
