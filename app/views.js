// Pure client-side view renderer with reactive filtering and detail modals
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const fmtNum = (n) => Number(n).toLocaleString();

export function countryCard(c) {
  return `
  <div class="stat-card" data-slug="${esc(c.slug)}">
    <div class="card-header">
      <span class="region-badge">${esc(c.region)}</span>
      <span class="hdi-badge">HDI ${c.hdi}</span>
    </div>
    <h3 class="country-name"><a href="#/country/${esc(c.slug)}">${esc(c.name)}</a></h3>
    <div class="capital-sub">${esc(c.capital)}</div>
    
    <div class="metrics-grid">
      <div class="metric">
        <span class="m-label">Nominal GDP</span>
        <span class="m-val highlight">$${c.gdp_nominal_trillion}T</span>
      </div>
      <div class="metric">
        <span class="m-label">GDP Per Capita</span>
        <span class="m-val">$${fmtNum(c.gdp_per_capita)}</span>
      </div>
      <div class="metric">
        <span class="m-label">Population</span>
        <span class="m-val">${(c.population / 1e6).toFixed(1)}M</span>
      </div>
      <div class="metric">
        <span class="m-label">Clean Energy</span>
        <span class="m-val green">${c.renewables_share_pct}%</span>
      </div>
      <div class="metric">
        <span class="m-label">Inflation</span>
        <span class="m-val ${c.inflation_rate > 3.0 ? 'amber' : 'green'}">${c.inflation_rate}%</span>
      </div>
      <div class="metric">
        <span class="m-label">Life Expectancy</span>
        <span class="m-val">${c.life_expectancy} yrs</span>
      </div>
    </div>
    
    <div class="card-footer">
      <a href="#/country/${esc(c.slug)}" class="btn-inspect">View Full National Profile &rarr;</a>
    </div>
  </div>`;
}

export function list(countries, query = '', region = 'All') {
  const filtered = countries.filter(c => {
    const q = query.toLowerCase();
    const matchQ = c.name.toLowerCase().includes(q) || c.capital.toLowerCase().includes(q);
    const matchR = region === 'All' || c.region === region;
    return matchQ && matchR;
  });

  const regions = ['All', 'North America', 'Europe', 'Asia', 'South America', 'Oceania'];
  const filterPills = regions.map(r => `
    <button class="pill ${r === region ? 'active' : ''}" data-region="${r}">${r}</button>
  `).join('');

  return `
  <div class="hero-banner">
    <h1>Global Sovereign Statistics Observatory</h1>
    <p class="subtitle">Standardized national macroeconomic indicators, energy transition shares, and demographic profiles for informed cross-border intelligence.</p>
    <div class="hero-stats">
      <div class="h-stat"><span class="h-num">${countries.length}</span><span class="h-lbl">Sovereigns Tracked</span></div>
      <div class="h-stat"><span class="h-num">$77.3T</span><span class="h-lbl">Aggregate GDP</span></div>
      <div class="h-stat"><span class="h-num">3.9B</span><span class="h-lbl">Total Population</span></div>
      <div class="h-stat"><span class="h-num">100%</span><span class="h-lbl">Offline Available</span></div>
    </div>
  </div>

  <div class="filter-controls">
    <div class="search-wrap">
      <input type="text" id="stats-search" placeholder="Search country, capital, or metric..." value="${esc(query)}" />
    </div>
    <div class="region-pills" id="region-pills">
      ${filterPills}
    </div>
  </div>

  <div class="results-meta">
    Showing <strong>${filtered.length}</strong> of ${countries.length} sovereign states
  </div>

  <div class="countries-grid">
    ${filtered.map(countryCard).join('')}
  </div>
  `;
}

export function detail(c) {
  const exportsList = c.exports.map(e => `<li>${esc(e)}</li>`).join('');
  return `
  <div class="detail-container">
    <div class="detail-top-nav">
      <a href="#/" class="back-link">&larr; Back to National Overview</a>
    </div>

    <div class="detail-hero">
      <div class="detail-headline">
        <span class="region-tag">${esc(c.region)}</span>
        <h2>${esc(c.name)}</h2>
        <span class="cap-name">Capital: ${esc(c.capital)} | Currency: ${esc(c.currency)}</span>
      </div>
      <div class="hdi-box">
        <span class="hdi-val">${c.hdi}</span>
        <span class="hdi-desc">Human Dev Index (Very High)</span>
      </div>
    </div>

    <div class="summary-callout">
      <p>${esc(c.summary)}</p>
    </div>

    <div class="kpi-dashboard">
      <div class="kpi-card">
        <span class="kpi-t">Nominal GDP</span>
        <span class="kpi-v">$${c.gdp_nominal_trillion} Trillion</span>
        <span class="kpi-s">World Rank: Top Tier</span>
      </div>
      <div class="kpi-card">
        <span class="kpi-t">GDP Per Capita</span>
        <span class="kpi-v">$${fmtNum(c.gdp_per_capita)}</span>
        <span class="kpi-s">Per person annual economic output</span>
      </div>
      <div class="kpi-card">
        <span class="kpi-t">Population</span>
        <span class="kpi-v">${fmtNum(c.population)}</span>
        <span class="kpi-s">Total registered residents</span>
      </div>
      <div class="kpi-card">
        <span class="kpi-t">Renewables Grid Share</span>
        <span class="kpi-v green">${c.renewables_share_pct}%</span>
        <span class="kpi-s">Clean energy share in generation</span>
      </div>
      <div class="kpi-card">
        <span class="kpi-t">Inflation Rate</span>
        <span class="kpi-v">${c.inflation_rate}%</span>
        <span class="kpi-s">Annual CPI change</span>
      </div>
      <div class="kpi-card">
        <span class="kpi-t">Unemployment Rate</span>
        <span class="kpi-v">${c.unemployment_rate}%</span>
        <span class="kpi-s">Civilian labor force actively seeking</span>
      </div>
      <div class="kpi-card">
        <span class="kpi-t">Life Expectancy</span>
        <span class="kpi-v">${c.life_expectancy} yrs</span>
        <span class="kpi-s">Average life expectancy at birth</span>
      </div>
      <div class="kpi-card">
        <span class="kpi-t">Government Debt / GDP</span>
        <span class="kpi-v ${c.debt_to_gdp_pct > 100 ? 'amber' : 'green'}">${c.debt_to_gdp_pct}%</span>
        <span class="kpi-s">Gross general debt ratio</span>
      </div>
    </div>

    <div class="breakdown-section">
      <div class="breakdown-card">
        <h4>Key Export Categories</h4>
        <ul class="clean-list">${exportsList}</ul>
      </div>
      <div class="breakdown-card">
        <h4>Data Verification & Sources</h4>
        <p class="source-p">${esc(c.sources)}</p>
        <p class="verify-hash">Verification Tag: stat-obs-2026-${esc(c.slug)}-iso3166</p>
      </div>
    </div>
  </div>`;
}

export function compare(countries) {
  const sortedGdp = [...countries].sort((a,b) => b.gdp_nominal_trillion - a.gdp_nominal_trillion);
  const sortedClean = [...countries].sort((a,b) => b.renewables_share_pct - a.renewables_share_pct);

  return `
  <div class="compare-container">
    <h2>Global Comparative Leaderboards</h2>
    <p class="subtitle">Direct macro comparisons across sovereign entities.</p>
    
    <div class="tables-split">
      <div class="tbl-panel">
        <h3>Top Economies by Nominal GDP</h3>
        <table class="stat-tbl">
          <thead><tr><th>#</th><th>Country</th><th>GDP</th><th>Per Capita</th></tr></thead>
          <tbody>
            ${sortedGdp.slice(0, 8).map((c, i) => `
              <tr>
                <td><strong>${i + 1}</strong></td>
                <td><a href="#/country/${esc(c.slug)}">${esc(c.name)}</a></td>
                <td>$${c.gdp_nominal_trillion}T</td>
                <td>$${fmtNum(c.gdp_per_capita)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>

      <div class="tbl-panel">
        <h3>Renewable Energy Grid Share Leaders</h3>
        <table class="stat-tbl">
          <thead><tr><th>#</th><th>Country</th><th>Clean Share</th><th>Region</th></tr></thead>
          <tbody>
            ${sortedClean.slice(0, 8).map((c, i) => `
              <tr>
                <td><strong>${i + 1}</strong></td>
                <td><a href="#/country/${esc(c.slug)}">${esc(c.name)}</a></td>
                <td><strong class="green">${c.renewables_share_pct}%</strong></td>
                <td>${esc(c.region)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  </div>`;
}

export function missing() {
  return `<div class="empty-view"><h2>404 - Country Not Found</h2><p><a href="#/">Return to Country Overview</a></p></div>`;
}
