import { useState, useEffect, useRef } from "react";

const C = {
  bg: "#E8EFF7",
  bgDeep: "#D8E4F0",
  bgPanel: "#FFFFFF",
  bgCard: "#F2F6FB",
  navy: "#06182A",
  navyMid: "#0D2E4A",
  navyLight: "#1A4566",
  cyan: "#2B7BB5",
  cyanDim: "#5A9FCC",
  cyanBright: "#1A6AA8",
  border: "#9BBAD4",
  borderStrong: "#2B7BB5",
  text: "#06182A",
  textMid: "#0D2E4A",
  textDim: "#2A4E70",
  textFaint: "#456480",
  white: "#FFFFFF",
  scan: "rgba(43,123,181,0.08)",
  glow: "0 0 0 1px rgba(43,123,181,0.4), 0 2px 12px rgba(43,123,181,0.15)",
  glowStrong: "0 0 0 1px rgba(26,106,168,0.6), 0 4px 20px rgba(26,106,168,0.2)",
  sans: "system-ui, -apple-system, 'Segoe UI', sans-serif",
  mono: "'Courier New', 'Courier Prime', monospace",
};

const SOURCES = {
  "DATA-REF-001":{ id:"DATA-REF-001", title:"OECD Global Plastics Outlook 2022", body:"Global plastic production reached 460 Mt in 2019. Only 9% of plastic waste has ever been recycled; 19% is incinerated; 50% goes to landfill; 22% evades waste management entirely.", url:"https://www.oecd.org/environment/plastics/", tag:"OECD · 2022" },
  "DATA-REF-002":{ id:"DATA-REF-002", title:"UNEP: Turning Off the Tap — Plastic Pollution Report", body:"The world produces over 400 million tonnes of plastic per year. At current rates, plastic pollution in aquatic ecosystems could triple by 2040.", url:"https://www.unep.org/resources/report/turning-off-tap-how-world-can-end-plastic-pollution-and-create-circular-economy", tag:"UNEP · 2023" },
  "DATA-REF-003":{ id:"DATA-REF-003", title:"Our World in Data — Plastic Pollution", body:"Comprehensive dataset on global plastic waste generation, recycling rates, mismanaged plastic, and ocean plastic inputs by country.", url:"https://ourworldindata.org/plastic-pollution", tag:"Our World in Data · 2023" },
  "DATA-REF-004":{ id:"DATA-REF-004", title:"PlasticsEurope: Plastics — The Facts 2023", body:"Annual production report covering polymer type breakdowns, application sectors, end-of-life routes, and European recycling infrastructure.", url:"https://plasticseurope.org/knowledge-hub/plastics-the-facts-2023/", tag:"PlasticsEurope · 2023" },
  "DATA-REF-005":{ id:"DATA-REF-005", title:"Science: Production, Use and Fate of All Plastics Ever Made", body:"Roland Geyer et al. (2017): 8.3 billion metric tons of plastic produced since 1950; 6.3 billion Mt became waste; only 9% recycled.", url:"https://www.science.org/doi/10.1126/sciadv.1700782", tag:"Science Advances · 2017" },
  "THEORY-001":{ id:"THEORY-001", title:"Bill Brown — Thing Theory", body:"Critical Inquiry 28(1), 2001. Brown distinguishes 'objects' from 'things' when function fails. Foundational to material culture studies.", url:"https://www.journals.uchicago.edu/doi/10.1086/449030", tag:"Critical Inquiry · 2001" },
  "THEORY-002":{ id:"THEORY-002", title:"Karl Marx — The Fetishism of the Commodity", body:"Capital Vol. I, Chapter 1. The commodity fetish conceals social relations of production behind an apparently natural object-form.", url:"https://www.marxists.org/archive/marx/works/1867-c1/ch01.htm#S4", tag:"Marx · 1867" },
  "THEORY-003":{ id:"THEORY-003", title:"Bruno Latour — Reassembling the Social", body:"Oxford University Press, 2005. Actor-Network Theory frames non-human objects as actors within sociotechnical assemblages.", url:"https://oxford.universitypressscholarship.com/view/10.1093/oso/9780199256044.001.0001/oso-9780199256044", tag:"OUP · 2005" },
  "THEORY-004":{ id:"THEORY-004", title:"Jane Bennett — Vibrant Matter", body:"Duke University Press, 2010. Vital materialism argues non-human matter has agency. Microplastic distribution is a paradigm case.", url:"https://www.dukeupress.edu/vibrant-matter", tag:"Duke UP · 2010" },
  "THEORY-005":{ id:"THEORY-005", title:"Tony Bennett — The Birth of the Museum", body:"Routledge, 1995. Museums are disciplinary apparatuses that classify objects to produce civic subjects.", url:"https://www.routledge.com/The-Birth-of-the-Museum/Bennett/p/book/9780415053006", tag:"Routledge · 1995" },
  "THEORY-006":{ id:"THEORY-006", title:"Sharon Macdonald — Behind the Scenes at the Science Museum", body:"Berg, 2002. Ethnography of curatorial decision-making revealing how exhibitions encode ideological assumptions.", url:"https://www.bloomsbury.com/us/behind-the-scenes-at-the-science-museum-9781859734940/", tag:"Berg · 2002" },
  "OBJ-PET-001":{ id:"OBJ-PET-001", title:"Statista: Global PET Bottle Production 2021", body:"Production of PET bottles reached approximately 583 billion units globally in 2021.", url:"https://www.statista.com/statistics/723191/production-of-polyethylene-terephthalate-bottles-worldwide/", tag:"Statista · 2021" },
  "OBJ-PET-002":{ id:"OBJ-PET-002", title:"Grand View Research: Bottled Water Market Report", body:"Global bottled water market valued at USD 283.01 billion in 2021; projected CAGR of 6.2% through 2030.", url:"https://www.grandviewresearch.com/industry-analysis/bottled-water-market", tag:"Grand View Research · 2022" },
  "OBJ-PET-003":{ id:"OBJ-PET-003", title:"Ellen MacArthur Foundation: The New Plastics Economy", body:"Packaging represents 26% of all plastic end-use. PET packaging use phase is minutes but persists centuries.", url:"https://ellenmacarthurfoundation.org/the-new-plastics-economy-rethinking-the-future-of-plastics", tag:"Ellen MacArthur · 2016" },
  "OBJ-BAG-001":{ id:"OBJ-BAG-001", title:"UNEP: Single-Use Plastics — A Roadmap for Sustainability", body:"5 trillion single-use plastic bags used annually worldwide. Fewer than 1 in 200 are recycled.", url:"https://www.unep.org/resources/report/single-use-plastics-roadmap-sustainability", tag:"UNEP · 2018" },
  "OBJ-BAG-002":{ id:"OBJ-BAG-002", title:"Jambeck et al. — Plastic Waste Inputs from Land into the Ocean", body:"Science 347(6223), 2015. 8 million metric tonnes of plastic enter the ocean annually.", url:"https://www.science.org/doi/10.1126/science.1260352", tag:"Science · 2015" },
  "OBJ-BAG-003":{ id:"OBJ-BAG-003", title:"OECD: Economic Instruments for Plastic Waste", body:"Analysis of 160+ national plastic bag policies. Price differentials between plastic and paper drive adoption.", url:"https://www.oecd.org/environment/waste/economic-instruments-for-plastic-waste.htm", tag:"OECD · 2021" },
  "OBJ-STRAW-001":{ id:"OBJ-STRAW-001", title:"Marine Pollution Bulletin — Plastic Straw Ingestion Study", body:"Review of marine vertebrate ingestion. Seabirds, sea turtles, and fish show elevated microplastic burden from straws.", url:"https://www.sciencedirect.com/science/article/pii/S0025326X18305489", tag:"Marine Pollution Bulletin · 2018" },
  "OBJ-STRAW-002":{ id:"OBJ-STRAW-002", title:"Disability Rights CA — Plastic Straw Bans & Disability Rights", body:"Multiple disability advocacy organisations opposed blanket straw bans, citing essential function for individuals with motor impairments.", url:"https://www.disabilityrightsca.org/publications/the-plastic-straw-ban-and-disability-rights", tag:"Disability Rights CA · 2018" },
  "OBJ-AUTO-001":{ id:"OBJ-AUTO-001", title:"ACEA: Plastics in Automotive — Material Lifecycle", body:"Plastic components account for 50% of vehicle volume but only 10% of weight. Polymer recovery at end-of-life under 5%.", url:"https://www.acea.auto/fact/plastic-materials-make-up-50-of-new-cars-but-account-for-only-10-of-their-weight/", tag:"ACEA · 2022" },
  "OBJ-PVC-001":{ id:"OBJ-PVC-001", title:"VinylPlus: PVC Sustainability Report", body:"Annual report covering ~40 million tonnes/year PVC production, recycling infrastructure, and lifecycle data for pipe applications.", url:"https://vinylplus.eu/progress/sustainability-report/", tag:"VinylPlus · 2023" },
  "LAB-001":{ id:"LAB-001", title:"NOAA Marine Debris Program", body:"Federal program tracking marine plastic debris distribution, species impact, and accumulation zones including the North Pacific Gyre.", url:"https://marinedebris.noaa.gov/", tag:"NOAA" },
  "LAB-002":{ id:"LAB-002", title:"Lebreton et al. — Great Pacific Garbage Patch Accumulation", body:"Scientific Reports 8, 2018. 1.8 trillion plastic pieces, 80,000 metric tonnes in the GPGP.", url:"https://www.nature.com/articles/s41598-018-22939-w", tag:"Scientific Reports · 2018" },
  "LAB-003":{ id:"LAB-003", title:"Ragusa et al. — Plasticenta: Microplastics in Human Placenta", body:"Environment International 146, 2021. First documentation of microplastic particles in human placental tissue.", url:"https://www.sciencedirect.com/science/article/pii/S0160412020322297", tag:"Environment International · 2021" },
  "LAB-004":{ id:"LAB-004", title:"Leslie et al. — Plastic Particle Pollution in Human Blood", body:"Environment International 163, 2022. Microplastic particles detected in 77% of blood donors tested.", url:"https://www.sciencedirect.com/science/article/pii/S0160412022001258", tag:"Environment International · 2022" },
  "LAB-005":{ id:"LAB-005", title:"Barnes et al. — Accumulation and Fragmentation of Plastic Debris", body:"Philosophical Transactions of the Royal Society B, 2009. Foundational study on plastic persistence and fragmentation timelines.", url:"https://royalsocietypublishing.org/doi/10.1098/rstb.2008.0205", tag:"Royal Society · 2009" },
  "ETHICS-001":{ id:"ETHICS-001", title:"ICOM Code of Ethics for Museums", body:"International Council of Museums ethical framework governing collection, display, and interpretation of objects.", url:"https://icom.museum/en/resources/standards-guidelines/code-of-ethics/", tag:"ICOM · 2017" },
  "ETHICS-002":{ id:"ETHICS-002", title:"Hooper-Greenhill — Museums and the Interpretation of Visual Culture", body:"Routledge, 2000. How museum display encodes knowledge hierarchies and produces subject-positions in visitors.", url:"https://www.routledge.com/Museums-and-the-Interpretation-of-Visual-Culture/Hooper-Greenhill/p/book/9780415074827", tag:"Routledge · 2000" },
  "ETHICS-003":{ id:"ETHICS-003", title:"WHO — Plastics and Medical Advances", body:"WHO documentation of plastic's role in sterile medical supplies, vaccine cold chains, and surgical instruments.", url:"https://www.who.int/publications/i/item/9789240046092", tag:"WHO · 2022" },
};

const SOURCE_SETS = {
  landing: ["DATA-REF-001","DATA-REF-002","DATA-REF-003","DATA-REF-004","DATA-REF-005"],
  theory: ["THEORY-001","THEORY-002","THEORY-003","THEORY-004","THEORY-005","THEORY-006"],
  "PC-OBJ-003": ["OBJ-PET-001","OBJ-PET-002","OBJ-PET-003","DATA-REF-003"],
  "PC-OBJ-009": ["OBJ-BAG-001","OBJ-BAG-002","OBJ-BAG-003","DATA-REF-002"],
  "PC-OBJ-011": ["OBJ-STRAW-001","OBJ-STRAW-002"],
  "PC-OBJ-001": ["OBJ-AUTO-001","DATA-REF-001"],
  "PC-OBJ-006": ["OBJ-PVC-001","DATA-REF-001"],
  lab: ["LAB-001","LAB-002","LAB-003","LAB-004","LAB-005"],
  ethics: ["ETHICS-001","ETHICS-002","ETHICS-003","THEORY-004","THEORY-005"],
  default: ["DATA-REF-001","DATA-REF-002","DATA-REF-005"],
};

const ARTIFACTS = [
  {id:"PC-OBJ-001",name:"Car Bumper",mass:"10 kg",massG:10000,material:"Polypropylene (PP)",polymer:"PP",era:"1980–2060",archivalTitle:"Vehicular Impact Mitigation Fascia",description:"A rigid protective exoskeleton affixed to the anterior and posterior terminals of personal transit vessels. In 2126 excavations, these objects constitute some of the largest plastic monoliths recovered from subterranean automotive graves.",historicalContext:"Global automobile production peaked at 95 million units in 2025. Each vehicle contained an estimated 150–200 kg of plastic components. Car bumpers rarely entered recycling streams due to contamination and collection complexity.",theoreticalLens:"Latour's Actor-Network Theory: the bumper is a non-human actor stabilising the entire system of suburban infrastructure — roads, insurance regimes, fuel economies, repair industries. Remove it and the network collapses.",production:"~90 million bumpers/year (2020 est.)",recyclingRate:"< 3% recovery rate",lifespan:"8–15 years active use; 500+ years material persistence",networks:["Petrochemical supply","Auto manufacturing","Road infrastructure","Insurance industry","Scrapyard economy"]},
  {id:"PC-OBJ-002",name:"Plastic Chair",mass:"3.5 kg",massG:3500,material:"Polypropylene (PP)",polymer:"PP",era:"1960–2060",archivalTitle:"Monobloc Seating Apparatus",description:"The Monobloc chair — produced by injection moulding in a single continuous pour — became the most widely distributed plastic object in the 20th century. Its democratic ubiquity and eventual landfill abundance mark it as a totemic artifact of the plastic centuries.",historicalContext:"First produced in the 1940s and achieving mass production by the 1970s, the Monobloc chair sold in the billions globally. Its affordability (under $3 USD) made it accessible across economic strata.",theoreticalLens:"Bill Brown's Thing Theory: the chair ceased to be a functional 'object' the moment it broke. In excavation, broken chairs become visible as 'things' — material presences demanding interpretation rather than use.",production:"~1 billion units produced since 1945",recyclingRate:"~11% recovery",lifespan:"5–20 years functional; 400+ years material persistence",networks:["Global furniture trade","Outdoor hospitality industry","Informal market economy","Landfill archaeology"]},
  {id:"PC-OBJ-003",name:"Two-Litre Water Bottle",mass:"33 g",massG:33,material:"Polyethylene Terephthalate (PET)",polymer:"PET",era:"1970–2060",archivalTitle:"Personal Hydration Vessel",description:"A transparent, petroleum-derived container engineered for single or limited use. Its clarity rendered it paradoxically invisible as a material object while its accumulation rendered it catastrophically visible as waste.",historicalContext:"300 billion PET bottles produced annually by 2020. The global bottled water industry was valued at $283 billion USD in 2021. Municipal water infrastructure decline drove dependency on single-use bottles.",theoreticalLens:"Jane Bennett's Material Ecologies: PET microplastics entered the Vibrant Matter of ocean gyres, soil microbiomes, and human bloodstreams — exceeding their original design function across scales of time and space.",production:"300 billion units/year",recyclingRate:"Only 29% globally collected; 9% recycled into new bottles",lifespan:"Single use (minutes); material persistence 450 years",networks:["Bottled water industry","PET resin manufacturing","Marine pollution systems","Public water infrastructure decline"]},
  {id:"PC-OBJ-004",name:"Smartphone Case",mass:"35 g",massG:35,material:"Thermoplastic Polyurethane (TPU)",polymer:"TPU",era:"2007–2060",archivalTitle:"Personal Device Protective Membrane",description:"A secondary skin designed to protect a primary commodity object. Accumulated in landfills not due to functional failure but due to the obsolescence of the device it encased — a monument to planned obsolescence.",historicalContext:"The global smartphone case market reached $22 billion by 2024. Most cases are replaced every 12–18 months, often before showing wear. Polymer blends make material recovery economically non-viable.",theoreticalLens:"Marxist Commodity Fetishism: The case conceals the extraction chains — coltan from Congo, rare earths from Inner Mongolia — while presenting the iPhone as a seamless object of desire.",production:"~2 billion units/year",recyclingRate:"< 1% — composite materials resist sorting",lifespan:"12–18 months; material persistence 500+ years",networks:["Consumer electronics industry","Fast fashion accessory market","E-waste streams","Coltan mining networks"]},
  {id:"PC-OBJ-005",name:"Kitchen Storage Bin",mass:"450 g",massG:450,material:"High-Density Polyethylene (HDPE)",polymer:"HDPE",era:"1960–2060",archivalTitle:"Domestic Refuse Containment Vessel",description:"An HDPE container designed to collect, sort, and defer disposal of household waste. Archaeologically ironic: an object dedicated to managing waste became one of the most persistent waste objects in landfill stratigraphy.",historicalContext:"The global kitchen bin market was valued at $2.8 billion in 2022. HDPE containers are technically recyclable but rarely collected due to food contamination.",theoreticalLens:"Tony Bennett's Exhibition Theory: the kitchen bin is a curatorial apparatus — it classifies, sorts, and stages domestic waste for collection. Its design encodes assumptions about household material flows.",production:"~300 million units/year globally",recyclingRate:"15% (contamination limits collection)",lifespan:"5–15 years functional; 200+ years persistence",networks:["Domestic appliance market","Waste management infrastructure","HDPE resin supply chain"]},
  {id:"PC-OBJ-006",name:"PVC Pipe",mass:"2 kg (per metre)",massG:2000,material:"Polyvinyl Chloride (PVC)",polymer:"PVC",era:"1940–2060",archivalTitle:"Subterranean Fluid Transmission Conduit",description:"PVC piping became the invisible skeleton of 20th-century infrastructure — channelling water, gas, sewage, and electrical conduits. Its burial means it outlasts the systems it served by centuries.",historicalContext:"By 2020, over 40% of all pipes installed globally were PVC. Legacy pipes continue to leach plasticizers into soil and groundwater.",theoreticalLens:"Actor-Network Theory: PVC pipe is the purest Latourian 'black box' — infrastructure so successfully stabilised it disappears from view. Only leaks or excavation make it visible again.",production:"~40 million tonnes of PVC produced/year",recyclingRate:"< 1% of installed PVC pipe recovered",lifespan:"50–100 years functional; 500+ years material persistence",networks:["Municipal water infrastructure","Construction industry","Chemical additives supply chain"]},
  {id:"PC-OBJ-007",name:"Disposable Diaper",mass:"18 g",massG:18,material:"Polypropylene / Sodium Polyacrylate composite",polymer:"PP/SAP",era:"1960–2060",archivalTitle:"Infant Hygienic Absorbency Apparatus",description:"A composite material structure engineered to manage infant biological waste. Among the most persistent objects in domestic waste streams. Excavated specimens retain synthetic polymer structures after centuries.",historicalContext:"~27.4 billion disposable diapers discarded annually in the US alone. Diaper waste constitutes 2–3% of municipal solid waste by weight.",theoreticalLens:"Jane Bennett's Vibrant Matter: the diaper's sodium polyacrylate persists long after biological matter decomposes, carrying synthetic markers into geological strata.",production:"~300 billion units/year globally",recyclingRate:"< 0.5% — biological contamination prevents recycling",lifespan:"3–4 hours active use; 450–500 years material persistence",networks:["Infant care industry","Hospital supply chains","Sanitation infrastructure","Petrochemical raw material supply"]},
  {id:"PC-OBJ-008",name:"Yogurt Cup",mass:"12 g",massG:12,material:"Polystyrene (PS) or Polypropylene (PP)",polymer:"PS/PP",era:"1960–2060",archivalTitle:"Cultured Dairy Product Containment Vessel",description:"A thin-walled polymer vessel designed to preserve fermented dairy cultures under cold storage. Produced in billions and discarded within minutes of purchase.",historicalContext:"The global yogurt market required ~8 billion cups annually by 2020. Contamination from dairy residue and mixed-polymer lids render most cups unrecoverable in municipal systems.",theoreticalLens:"Commodity Fetishism: The yogurt cup presents itself as natural (pastoral imagery) while concealing its origin in petroleum extraction and destination in landfill geology.",production:"~8 billion units/year",recyclingRate:"8–12% (highly variable by municipality)",lifespan:"~30 days shelf life; material persistence 450 years",networks:["Dairy industry","Cold chain logistics","Municipal recycling systems","Food packaging design industry"]},
  {id:"PC-OBJ-009",name:"Plastic Grocery Bag",mass:"6 g",massG:6,material:"High-Density Polyethylene (HDPE)",polymer:"HDPE",era:"1965–2060",archivalTitle:"Single-Use Retail Goods Conveyance Membrane",description:"A translucent HDPE film designed for a single transit of goods from retail to domestic space. Its ecological career vastly exceeded its functional lifespan.",historicalContext:"~5 trillion plastic bags produced annually by 2019. Over 160 countries enacted partial or full bans between 2002–2030.",theoreticalLens:"Actor-Network Theory: ubiquity was not consumer choice but the outcome of petrochemical lobbying, retail logistics optimisation, and municipal infrastructure under-investment.",production:"5 trillion units/year",recyclingRate:"< 1% globally collected",lifespan:"12–20 minutes active use; 20–1000 years environmental persistence",networks:["Retail logistics","Petrochemical industry","Marine ecology","Municipal waste infrastructure","Legislative bodies"],specialSection:true},
  {id:"PC-OBJ-010",name:"Toothbrush",mass:"18 g",massG:18,material:"Nylon / Polypropylene composite",polymer:"Nylon/PP",era:"1940–2060",archivalTitle:"Dental Hygiene Instrument",description:"A composite instrument combining nylon bristles with a polypropylene handle. The bristle-handle bond renders separation and recycling technically impossible in most systems.",historicalContext:"~4.7 billion toothbrushes discarded globally per year. The composite material structure was never designed for recovery.",theoreticalLens:"Thing Theory: The toothbrush is the most intimate plastic object — it enters the body twice daily — yet its post-use fate is invisible.",production:"~4.7 billion units/year",recyclingRate:"< 0.5% — composite materials not separable",lifespan:"3 months functional; 500 years material persistence",networks:["Oral hygiene industry","Nylon polymer supply chain","Bathroom product retail","Dental health infrastructure"]},
  {id:"PC-OBJ-011",name:"Plastic Straw",mass:"0.4 g",massG:0.4,material:"Polypropylene (PP)",polymer:"PP",era:"1950–2060",archivalTitle:"Beverage Conveyance Tube",description:"A hollow polypropylene cylinder engineered to facilitate liquid consumption. Its mass — less than half a gram — bears no proportion to its cultural and legislative significance.",historicalContext:"~8.3 billion plastic straws discarded annually on US shores alone. Straws constitute less than 0.03% of plastic ocean waste by weight, yet absorbed disproportionate political attention.",theoreticalLens:"Marxist analysis: The straw became a commodity fetish of the environmental movement — fixing systemic critique onto a single object, displacing attention from industrial production.",production:"~500 billion straws/year globally",recyclingRate:"< 0.01% — too light for sorting machinery",lifespan:"~20 minutes; environmental persistence 200 years",networks:["Food service industry","Disability access infrastructure","Marine pollution systems","Petrochemical manufacturing"]},
  {id:"PC-OBJ-012",name:"Bottle Cap",mass:"2 g",massG:2,material:"Polypropylene (PP)",polymer:"PP",era:"1950–2060",archivalTitle:"Beverage Container Closure Mechanism",description:"A threaded polymer disc engineered to create an airtight seal on liquid containers. Among the most frequently recovered plastic objects in marine and coastal environments.",historicalContext:"Bottle caps are routinely removed from collection streams due to size and mixed-polymer composition. Most become ocean and soil contaminants.",theoreticalLens:"Material Ecologies: At 2g each, individual bottle caps are negligible. At 500 billion units per year, they constitute a geological force.",production:"~500 billion units/year",recyclingRate:"~5% (specialty collection programs)",lifespan:"Single use; environmental persistence 400+ years",networks:["Beverage manufacturing","Marine litter systems","Coastal waste archaeology","Recycling infrastructure"]},
];

const glyphs = {"PC-OBJ-001":"◫","PC-OBJ-002":"⊡","PC-OBJ-003":"◻","PC-OBJ-004":"▭","PC-OBJ-005":"⬡","PC-OBJ-006":"⊟","PC-OBJ-007":"◇","PC-OBJ-008":"○","PC-OBJ-009":"△","PC-OBJ-010":"⊣","PC-OBJ-011":"—","PC-OBJ-012":"●"};

const persistenceScore = g => g >= 5000 ? 95 : g >= 1000 ? 85 : g >= 100 ? 70 : g >= 10 ? 55 : 40;

function useFont() {
  useEffect(() => {
    const l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap";
    document.head.appendChild(l);
  }, []);
}

// ─── CHIP ─────────────────────────────────────────────────────────────────────
function Chip({ label, value, color }) {
  return (
    <span style={{display:"inline-flex",alignItems:"center",gap:5,fontFamily:C.mono,fontSize:"0.65em",letterSpacing:"0.08em",background:color||"rgba(26,106,168,0.1)",border:`1px solid ${C.cyanBright}`,color:C.navy,padding:"3px 9px",borderRadius:2}}>
      <span style={{color:C.textDim,fontWeight:500}}>{label}:</span><span style={{fontWeight:700,color:C.navy}}>{value}</span>
    </span>
  );
}

// ─── CITATION TAG ─────────────────────────────────────────────────────────────
function CitationTag({ refId }) {
  const [show, setShow] = useState(false);
  const src = SOURCES[refId];
  if (!src) return null;
  return (
    <span style={{position:"relative",display:"inline-block"}}>
      <span onMouseEnter={()=>setShow(true)} onMouseLeave={()=>setShow(false)}
        style={{fontFamily:C.mono,fontSize:"0.65em",color:C.white,border:`1px solid ${C.cyanBright}`,padding:"2px 7px",cursor:"pointer",letterSpacing:"0.08em",background:C.cyanBright,borderRadius:2,transition:"all 0.2s",fontWeight:600}}>
        {refId}
      </span>
      {show && (
        <div style={{position:"absolute",bottom:"calc(100% + 8px)",left:0,zIndex:999,width:340,background:C.white,border:`1px solid ${C.borderStrong}`,padding:"16px 18px",boxShadow:C.glowStrong,borderRadius:2}}>
          <div style={{fontFamily:C.mono,fontSize:"0.6em",color:C.textDim,letterSpacing:"0.12em",marginBottom:5,textTransform:"uppercase",fontWeight:600}}>{src.tag}</div>
          <div style={{fontFamily:C.sans,fontSize:"0.9em",color:C.navy,marginBottom:7,fontWeight:700,lineHeight:1.3}}>{src.title}</div>
          <div style={{fontFamily:C.sans,fontSize:"0.82em",color:C.textMid,lineHeight:1.6,marginBottom:10}}>{src.body}</div>
          <a href={src.url} target="_blank" rel="noopener noreferrer" style={{fontFamily:C.mono,fontSize:"0.62em",color:C.cyanBright,letterSpacing:"0.1em",textDecoration:"none",borderBottom:`1px solid ${C.cyanBright}`,fontWeight:600}}>↗ ACCESS PRIMARY RECORD</a>
        </div>
      )}
    </span>
  );
}

// ─── SOURCES DRAWER ───────────────────────────────────────────────────────────
function SourcesDrawer({ sourceKeys, label="Archive Sources" }) {
  const [open, setOpen] = useState(false);
  const sources = (sourceKeys||[]).map(k=>SOURCES[k]).filter(Boolean);
  if (!sources.length) return null;
  return (
    <div style={{marginTop:18,border:`1px solid ${C.border}`,borderRadius:2,overflow:"hidden"}}>
      <button onClick={()=>setOpen(!open)} style={{width:"100%",background:open?"rgba(127,179,213,0.08)":"rgba(127,179,213,0.04)",border:"none",cursor:"pointer",padding:"12px 20px",display:"flex",justifyContent:"space-between",alignItems:"center",transition:"background 0.25s"}}>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <span style={{fontFamily:C.mono,fontSize:"0.6em",letterSpacing:"0.15em",color:C.cyanBright,textTransform:"uppercase"}}>ARCHIVE SOURCES</span>
          <span style={{fontFamily:C.sans,fontSize:"0.75em",color:C.textMid,fontWeight:500}}>{label}</span>
          <span style={{fontFamily:C.mono,fontSize:"0.6em",color:C.textFaint,border:`1px solid ${C.border}`,padding:"1px 6px",borderRadius:2}}>{sources.length} records</span>
        </div>
        <span style={{fontFamily:C.mono,fontSize:"0.75em",color:C.textFaint,transform:open?"rotate(45deg)":"none",transition:"transform 0.3s",display:"inline-block"}}>+</span>
      </button>
      <div style={{maxHeight:open?2000:0,overflow:"hidden",transition:"max-height 0.5s cubic-bezier(0.4,0,0.2,1)"}}>
        {sources.map((s,i)=>(
          <div key={s.id} style={{borderTop:`1px solid ${C.border}`,padding:"14px 20px",display:"flex",gap:14,alignItems:"flex-start",background:C.white}}>
            <span style={{fontFamily:C.mono,fontSize:"0.58em",color:C.cyanBright,border:`1px solid ${C.cyanDim}`,padding:"2px 6px",borderRadius:2,flexShrink:0,marginTop:2}}>{s.id}</span>
            <div style={{flex:1}}>
              <div style={{display:"flex",alignItems:"baseline",gap:8,marginBottom:4,flexWrap:"wrap"}}>
                <span style={{fontFamily:C.sans,fontSize:"0.88em",color:C.navy,fontWeight:600}}>{s.title}</span>
                <span style={{fontFamily:C.mono,fontSize:"0.58em",color:C.textFaint}}>{s.tag}</span>
              </div>
              <p style={{fontFamily:C.sans,fontSize:"0.82em",color:C.textMid,lineHeight:1.65,marginBottom:7}}>{s.body}</p>
              <a href={s.url} target="_blank" rel="noopener noreferrer" style={{fontFamily:C.mono,fontSize:"0.6em",color:C.cyanBright,letterSpacing:"0.08em",textDecoration:"none",borderBottom:`1px solid ${C.cyanDim}`}}>↗ ACCESS PRIMARY RECORD</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── EXPANDABLE PANEL ─────────────────────────────────────────────────────────
function DataPanel({ title, tag, children, defaultOpen=false }) {
  const [open,setOpen]=useState(defaultOpen);
  return (
    <div style={{border:`1px solid ${C.border}`,borderRadius:2,overflow:"hidden",marginBottom:2}}>
      <button onClick={()=>setOpen(!open)} style={{width:"100%",background:open?"rgba(26,106,168,0.08)":C.bgCard,border:"none",cursor:"pointer",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"13px 20px",transition:"background 0.25s"}}>
        <div style={{display:"flex",alignItems:"center",gap:12}}>
          <span style={{fontFamily:C.mono,fontSize:"0.62em",letterSpacing:"0.13em",color:C.white,textTransform:"uppercase",background:C.cyanBright,padding:"2px 8px",borderRadius:2,minWidth:120,textAlign:"center",fontWeight:600}}>{tag}</span>
          <span style={{fontFamily:C.sans,fontSize:"0.92em",color:C.navy,fontWeight:600}}>{title}</span>
        </div>
        <span style={{fontFamily:C.mono,fontSize:"0.8em",color:C.textDim,transform:open?"rotate(45deg)":"none",transition:"transform 0.3s",display:"inline-block",flexShrink:0,marginLeft:10,fontWeight:700}}>+</span>
      </button>
      <div style={{maxHeight:open?2000:0,overflow:"hidden",transition:"max-height 0.5s cubic-bezier(0.4,0,0.2,1)"}}>
        <div style={{padding:"16px 20px 22px",background:C.white,borderTop:`1px solid ${C.border}`}}>{children}</div>
      </div>
    </div>
  );
}

// ─── HEADER ───────────────────────────────────────────────────────────────────
function Header({ page, onNav }) {
  const items=[{key:"gallery",label:"OBJECT GALLERY"},{key:"lab",label:"MATERIAL LAB"},{key:"sources",label:"ARCHIVE SOURCES"},{key:"ethics",label:"CURATORIAL ETHICS"}];
  const active=k=>page===k||(page==="artifact"&&k==="gallery")||(page==="bagSection"&&k==="gallery");
  return (
    <header style={{position:"fixed",top:0,left:0,right:0,zIndex:1000,background:"rgba(240,244,248,0.97)",backdropFilter:"blur(12px)",borderBottom:`1px solid ${C.border}`,display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 36px",height:52,flexWrap:"wrap"}}>
      <div style={{display:"flex",alignItems:"center",gap:16}}>
        <div style={{fontFamily:C.mono,fontSize:"0.68em",letterSpacing:"0.18em",color:C.cyanBright,textTransform:"uppercase"}}>ARCHAEOLOGICA</div>
        <div style={{width:1,height:18,background:C.border}}/>
        <div style={{fontFamily:C.mono,fontSize:"0.62em",letterSpacing:"0.1em",color:C.textFaint,textTransform:"uppercase"}}>ARCHIVE · 2126 CE</div>
      </div>
      <nav style={{display:"flex",gap:0}}>
        {items.map(i=>(
          <button key={i.key} onClick={()=>onNav(i.key)} style={{background:"none",border:"none",borderBottom:active(i.key)?`2px solid ${C.cyanBright}`:"2px solid transparent",cursor:"pointer",fontFamily:C.mono,fontSize:"0.62em",letterSpacing:"0.12em",color:active(i.key)?C.cyanBright:C.textDim,padding:"0 16px",height:52,transition:"all 0.25s",textTransform:"uppercase"}}>
            {i.label}
          </button>
        ))}
      </nav>
    </header>
  );
}

// ─── LANDING ──────────────────────────────────────────────────────────────────
function AnimatedCounter({ target=460000000000 }) {
  const [count,setCount]=useState(0);
  useEffect(()=>{
    let s=null;const d=4000;
    const f=ts=>{if(!s)s=ts;const p=Math.min((ts-s)/d,1);setCount(Math.floor((1-Math.pow(1-p,3))*target));if(p<1)requestAnimationFrame(f);};
    const t=setTimeout(()=>requestAnimationFrame(f),600);return()=>clearTimeout(t);
  },[target]);
  return (
    <div>
      <div style={{fontFamily:C.mono,fontSize:"clamp(22px,3vw,38px)",color:C.navy,letterSpacing:"0.02em",fontWeight:500}}>{count.toLocaleString()}</div>
      <div style={{fontFamily:C.mono,fontSize:"0.65em",color:C.textFaint,letterSpacing:"0.15em",marginTop:4,textTransform:"uppercase"}}>Metric Tons Plastic Produced — Cumulative Estimate</div>
      <div style={{display:"flex",gap:6,marginTop:10,flexWrap:"wrap"}}>{["DATA-REF-001","DATA-REF-002","DATA-REF-005"].map(r=><CitationTag key={r} refId={r}/>)}</div>
    </div>
  );
}

function Landing({ onEnter }) {
  const [entered,setEntered]=useState(false);
  const [tick,setTick]=useState(0);
  useEffect(()=>{const iv=setInterval(()=>setTick(t=>t+1),80);return()=>clearInterval(iv);},[]);
  const scanY = (tick*2)%100;
  return (
    <div style={{minHeight:"100vh",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",background:`linear-gradient(160deg, #EFF4FA 0%, #E4EDF6 50%, #EEF3F9 100%)`,padding:"80px 40px",position:"relative",overflow:"hidden"}}>
      <style>{`@keyframes fadeInUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}@keyframes blink{0%,100%{opacity:1}50%{opacity:0}}`}</style>
      {/* Grid background */}
      <div style={{position:"absolute",inset:0,pointerEvents:"none",backgroundImage:`linear-gradient(${C.border} 1px,transparent 1px),linear-gradient(90deg,${C.border} 1px,transparent 1px)`,backgroundSize:"48px 48px",opacity:0.5}}/>
      {/* Scanning line */}
      <div style={{position:"absolute",left:0,right:0,height:1,top:`${scanY}%`,background:`linear-gradient(90deg,transparent,${C.cyan},transparent)`,opacity:0.4,pointerEvents:"none",transition:"top 0.08s linear"}}/>

      <div style={{position:"relative",zIndex:1,width:"100%",maxWidth:860,margin:"0 auto"}}>
        {/* Terminal header */}
        <div style={{fontFamily:C.mono,fontSize:"0.65em",letterSpacing:"0.2em",color:C.cyanBright,textTransform:"uppercase",marginBottom:32,animation:"fadeInUp 0.8s ease 0.1s both",display:"flex",alignItems:"center",gap:12}}>
          <span style={{display:"inline-block",width:8,height:8,borderRadius:"50%",background:C.cyanBright,animation:"blink 2s infinite"}}/>
          ARCHAEOLOGICAL ARCHIVE INTERFACE — YEAR 2126 CE
        </div>

        <h1 style={{fontFamily:C.sans,fontSize:"clamp(28px,5vw,64px)",fontWeight:300,color:C.navy,lineHeight:1.1,marginBottom:8,letterSpacing:"-0.02em",animation:"fadeInUp 0.9s ease 0.3s both"}}>
          Rituals of the<br/><span style={{fontWeight:600}}>Plastic Centuries</span>
        </h1>
        <div style={{fontFamily:C.mono,fontSize:"0.75em",color:C.textFaint,letterSpacing:"0.15em",marginBottom:40,animation:"fadeInUp 0.8s ease 0.5s both",textTransform:"uppercase"}}>Excavation Dataset: 1950–2060 CE · 12 Specimen Records · Classification: Terrestrial Polymer Deposits</div>

        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:2,marginBottom:40,animation:"fadeInUp 0.8s ease 0.7s both"}}>
          {[["DATASET STATUS","ACTIVE — VERIFIED"],["CONFIDENCE LEVEL","MODERATE-HIGH"],["EXCAVATION PERIOD","2050–2120 CE"],["ARCHIVAL STANDARD","ISO 21127:2006"]].map(([k,v])=>(
            <div key={k} style={{background:C.white,border:`1px solid ${C.border}`,padding:"12px 16px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <span style={{fontFamily:C.mono,fontSize:"0.6em",color:C.textFaint,letterSpacing:"0.1em",textTransform:"uppercase"}}>{k}</span>
              <span style={{fontFamily:C.mono,fontSize:"0.65em",color:C.navy,fontWeight:600,letterSpacing:"0.08em"}}>{v}</span>
            </div>
          ))}
        </div>

        <div style={{background:C.white,border:`1px solid ${C.border}`,padding:"24px 28px",marginBottom:36,animation:"fadeInUp 0.8s ease 0.9s both"}}>
          <div style={{fontFamily:C.mono,fontSize:"0.58em",color:C.textFaint,letterSpacing:"0.18em",textTransform:"uppercase",marginBottom:12}}>GLOBAL PRODUCTION INDEX — CUMULATIVE</div>
          <AnimatedCounter/>
        </div>

        <div style={{fontFamily:C.sans,fontSize:"clamp(13px,1.3vw,16px)",color:C.textMid,lineHeight:1.85,maxWidth:640,marginBottom:40,animation:"fadeInUp 0.8s ease 1.1s both"}}>
          Plastic was not merely a material — it was an infrastructure of ritual: packaging the daily, mediating the intimate, and persisting long after the civilization that produced it.
        </div>

        <div style={{animation:"fadeInUp 0.8s ease 1.3s both"}}>
          <button onClick={()=>{setEntered(true);setTimeout(onEnter,700)}} style={{background:entered?C.cyanBright:C.navy,border:"none",color:C.white,fontFamily:C.mono,fontSize:"0.75em",letterSpacing:"0.2em",textTransform:"uppercase",padding:"14px 40px",cursor:"pointer",transition:"all 0.3s",opacity:entered?0.7:1}}>
            {entered?"LOADING ARCHIVE DATABASE...":"ACCESS ARCHIVE DATABASE →"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── GALLERY ──────────────────────────────────────────────────────────────────
function ArtifactCard({ artifact, onSelect, index }) {
  const [hover,setHover]=useState(false);
  const score = persistenceScore(artifact.massG);
  return (
    <div onClick={()=>onSelect(artifact)} onMouseEnter={()=>setHover(true)} onMouseLeave={()=>setHover(false)}
      style={{cursor:"pointer",border:`1px solid ${hover?C.cyanBright:C.border}`,background:C.white,padding:0,transition:"all 0.25s",boxShadow:hover?C.glow:"none",animation:`fadeInUp 0.5s ease ${index*0.04}s both`,overflow:"hidden"}}>
      <div style={{background:`linear-gradient(135deg,${C.bgDeep},${C.bg})`,height:100,display:"flex",alignItems:"center",justifyContent:"center",borderBottom:`1px solid ${C.border}`,position:"relative"}}>
        <span style={{fontSize:36,color:C.cyanBright,opacity:hover?0.9:0.5,transition:"opacity 0.3s"}}>{glyphs[artifact.id]||"◌"}</span>
        <div style={{position:"absolute",top:8,right:8,fontFamily:C.mono,fontSize:"0.52em",color:C.textFaint,letterSpacing:"0.1em"}}>{artifact.polymer}</div>
        {artifact.specialSection&&<div style={{position:"absolute",top:0,left:0,fontFamily:C.mono,fontSize:"0.5em",background:C.cyanBright,color:C.white,padding:"2px 7px",letterSpacing:"0.1em"}}>SPECIAL</div>}
      </div>
      <div style={{padding:"14px 16px"}}>
        <div style={{fontFamily:C.mono,fontSize:"0.6em",letterSpacing:"0.15em",color:C.cyanBright,marginBottom:5,textTransform:"uppercase"}}>{artifact.id}</div>
        <div style={{fontFamily:C.sans,fontSize:"0.95em",color:C.navy,fontWeight:600,marginBottom:4,lineHeight:1.2}}>{artifact.name}</div>
        <div style={{fontFamily:C.sans,fontSize:"0.72em",color:C.textDim,marginBottom:12,lineHeight:1.4}}>{artifact.archivalTitle}</div>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",borderTop:`1px solid ${C.border}`,paddingTop:10}}>
          <div><div style={{fontFamily:C.mono,fontSize:"0.55em",color:C.textFaint,letterSpacing:"0.1em",marginBottom:2}}>MASS</div><div style={{fontFamily:C.mono,fontSize:"0.78em",color:C.navy,fontWeight:600}}>{artifact.mass}</div></div>
          <div style={{textAlign:"right"}}>
            <div style={{fontFamily:C.mono,fontSize:"0.55em",color:C.textFaint,letterSpacing:"0.1em",marginBottom:3}}>PERSISTENCE INDEX</div>
            <div style={{width:80,height:4,background:C.bgDeep,borderRadius:2,overflow:"hidden"}}>
              <div style={{width:`${score}%`,height:"100%",background:`linear-gradient(90deg,${C.cyanDim},${C.cyanBright})`,borderRadius:2}}/>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Gallery({ onSelect }) {
  return (
    <div style={{minHeight:"100vh",padding:"72px 48px 80px",background:C.bg}}>
      <style>{"@keyframes fadeInUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}"}</style>
      <div style={{borderBottom:`1px solid ${C.border}`,paddingBottom:24,marginBottom:36,paddingTop:20}}>
        <div style={{fontFamily:C.mono,fontSize:"0.62em",letterSpacing:"0.2em",color:C.cyanBright,marginBottom:8,textTransform:"uppercase"}}>ARCHAEOLOGICAL DATA RECORD — OBJECT CATALOGUE</div>
        <div style={{display:"flex",alignItems:"baseline",justifyContent:"space-between",flexWrap:"wrap",gap:10}}>
          <h2 style={{fontFamily:C.sans,fontSize:"clamp(24px,3.5vw,42px)",color:C.navy,fontWeight:300}}>Specimen <strong>Archive</strong></h2>
          <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
            <Chip label="RECORDS" value="12"/><Chip label="ERA" value="1950–2060"/><Chip label="CLASS" value="TERRESTRIAL POLYMER"/>
          </div>
        </div>
        <p style={{fontFamily:C.sans,fontSize:"0.95em",color:C.textMid,lineHeight:1.7,maxWidth:680,marginTop:10}}>Objects classified in descending order of mass. Each specimen represents a category of consumer or infrastructural plastic object recovered from terrestrial and aquatic deposit sites, 2050–2120 CE.</p>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))",gap:2}}>
        {ARTIFACTS.map((a,i)=><ArtifactCard key={a.id} artifact={a} onSelect={onSelect} index={i}/>)}
      </div>
    </div>
  );
}

// ─── ARTIFACT PAGE ────────────────────────────────────────────────────────────
function ArtifactPage({ artifact, onBack }) {
  const srcKeys = SOURCE_SETS[artifact.id]||SOURCE_SETS.default;
  const score = persistenceScore(artifact.massG);
  return (
    <div style={{minHeight:"100vh",padding:"72px 0 80px",background:C.bg}}>
      <style>{"@keyframes fadeInUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}"}</style>
      <div style={{background:C.white,borderBottom:`1px solid ${C.border}`,padding:"12px 52px",display:"flex",alignItems:"center",gap:16}}>
        <button onClick={onBack} style={{background:"none",border:`1px solid ${C.border}`,cursor:"pointer",fontFamily:C.mono,fontSize:"0.62em",letterSpacing:"0.12em",color:C.textMid,textTransform:"uppercase",padding:"6px 14px",transition:"all 0.2s"}}>← RETURN</button>
        <div style={{fontFamily:C.mono,fontSize:"0.62em",color:C.textFaint,letterSpacing:"0.1em",textTransform:"uppercase"}}>{artifact.id} · SPECIMEN RECORD</div>
        <div style={{marginLeft:"auto",display:"flex",gap:6}}><Chip label="POLYMER" value={artifact.polymer}/><Chip label="ERA" value={artifact.era}/></div>
      </div>
      <div style={{maxWidth:1260,margin:"0 auto",padding:"32px 52px",display:"grid",gridTemplateColumns:"300px 1fr",gap:24}}>
        {/* Left */}
        <div>
          <div style={{background:C.white,border:`1px solid ${C.border}`,padding:24,marginBottom:2}}>
            <div style={{height:180,display:"flex",alignItems:"center",justifyContent:"center",background:`linear-gradient(135deg,${C.bgDeep},${C.bg})`,border:`1px solid ${C.border}`,marginBottom:20,position:"relative",fontSize:64,color:C.cyanBright,opacity:0.5}}>
              {glyphs[artifact.id]}
              <div style={{position:"absolute",bottom:6,right:8,fontFamily:C.mono,fontSize:"0.35em",color:C.textFaint,letterSpacing:"0.1em",textTransform:"uppercase"}}>DEBRANDED RENDER</div>
            </div>
            <div style={{fontFamily:C.sans,fontSize:"1.1em",color:C.navy,fontWeight:700,marginBottom:4}}>{artifact.name}</div>
            <div style={{fontFamily:C.sans,fontSize:"0.78em",color:C.textDim,marginBottom:16,lineHeight:1.4}}>{artifact.archivalTitle}</div>
            {[["CATALOG ID",artifact.id],["MASS (NOMINAL)",artifact.mass],["POLYMER CLASS",artifact.material],["PRODUCTION ERA",artifact.era],["RECOVERY CONTEXT","Terrestrial / Aquatic Deposit"]].map(([l,v])=>(
              <div key={l} style={{borderTop:`1px solid ${C.border}`,padding:"9px 0",display:"flex",flexDirection:"column",gap:2}}>
                <span style={{fontFamily:C.mono,fontSize:"0.55em",color:C.textFaint,letterSpacing:"0.15em",textTransform:"uppercase"}}>{l}</span>
                <span style={{fontFamily:C.sans,fontSize:"0.85em",color:C.navy}}>{v}</span>
              </div>
            ))}
          </div>
          <div style={{background:C.white,border:`1px solid ${C.border}`,padding:"16px 20px",marginBottom:2}}>
            <div style={{fontFamily:C.mono,fontSize:"0.58em",color:C.textFaint,letterSpacing:"0.15em",textTransform:"uppercase",marginBottom:12}}>MATERIAL PERSISTENCE INDEX</div>
            <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:8}}>
              <div style={{flex:1,height:6,background:C.bgDeep,borderRadius:3,overflow:"hidden"}}>
                <div style={{width:`${score}%`,height:"100%",background:`linear-gradient(90deg,${C.cyanDim},${C.cyanBright})`,borderRadius:3,transition:"width 1s ease"}}/>
              </div>
              <span style={{fontFamily:C.mono,fontSize:"0.72em",color:C.navy,fontWeight:600,minWidth:32}}>{score}</span>
            </div>
            <div style={{fontFamily:C.mono,fontSize:"0.58em",color:C.textFaint,letterSpacing:"0.08em"}}>STATUS: <span style={{color:score>70?"#C0392B":score>50?"#E67E22":C.cyanBright,fontWeight:600}}>{score>70?"PERSISTENT MATERIAL":score>50?"LONG-DURATION MATERIAL":"MODERATE PERSISTENCE"}</span></div>
          </div>
          <div style={{background:C.white,border:`1px solid ${C.border}`,padding:"16px 20px"}}>
            <div style={{fontFamily:C.mono,fontSize:"0.58em",color:C.textFaint,letterSpacing:"0.15em",textTransform:"uppercase",marginBottom:12}}>NETWORK LINKAGES</div>
            <div style={{display:"flex",flexWrap:"wrap",gap:5}}>
              {artifact.networks.map(n=><span key={n} style={{fontFamily:C.sans,fontSize:"0.7em",color:C.textMid,border:`1px solid ${C.border}`,padding:"4px 9px",background:C.bgCard,borderRadius:2}}>⊕ {n}</span>)}
            </div>
          </div>
        </div>
        {/* Right */}
        <div>
          <div style={{fontFamily:C.mono,fontSize:"0.6em",letterSpacing:"0.18em",color:C.cyanBright,textTransform:"uppercase",marginBottom:6}}>ARCHAEOLOGICAL DATA RECORD: {artifact.id}</div>
          <h2 style={{fontFamily:C.sans,fontSize:"clamp(22px,3vw,38px)",color:C.navy,fontWeight:300,marginBottom:20,lineHeight:1.1}}>{artifact.name} — <strong>Analysis Report</strong></h2>
          <DataPanel title="Archaeological Description" tag="OBJECT ANALYSIS" defaultOpen={true}>
            <p style={{fontFamily:C.sans,fontSize:"0.9em",color:C.textMid,lineHeight:1.8}}>{artifact.description}</p>
          </DataPanel>
          <DataPanel title="Historical Context" tag="CONTEXTUAL RECORD">
            <p style={{fontFamily:C.sans,fontSize:"0.9em",color:C.textMid,lineHeight:1.8}}>{artifact.historicalContext}</p>
          </DataPanel>
          <DataPanel title="Interpretive Framework" tag="THEORETICAL LENS">
            <div style={{borderLeft:`3px solid ${C.cyanDim}`,paddingLeft:16,marginBottom:8}}>
              <p style={{fontFamily:C.sans,fontSize:"0.9em",color:C.textMid,lineHeight:1.8,fontStyle:"italic"}}>{artifact.theoreticalLens}</p>
            </div>
            <div style={{fontFamily:C.mono,fontSize:"0.6em",color:C.textFaint,marginTop:8,padding:"6px 10px",background:C.bgCard,border:`1px solid ${C.border}`,borderRadius:2}}>INTERPRETIVE BIAS NOTICE: Content in this section represents scholarly interpretation, not verified archaeological fact.</div>
          </DataPanel>
          <DataPanel title="Material Behaviour Data" tag="PRODUCTION STATS">
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
              {[["ANNUAL PRODUCTION",artifact.production],["RECYCLING RATE",artifact.recyclingRate],["FUNCTIONAL LIFESPAN",artifact.lifespan.split(";")[0]],["MATERIAL PERSISTENCE",artifact.lifespan.split(";")[1]||"—"]].map(([k,v])=>(
                <div key={k} style={{padding:"12px 14px",border:`1px solid ${C.border}`,background:C.bgCard,borderRadius:2}}>
                  <div style={{fontFamily:C.mono,fontSize:"0.55em",color:C.textFaint,letterSpacing:"0.12em",textTransform:"uppercase",marginBottom:5}}>{k}</div>
                  <div style={{fontFamily:C.sans,fontSize:"0.9em",color:C.navy,fontWeight:500}}>{v}</div>
                </div>
              ))}
            </div>
          </DataPanel>
          <DataPanel title="Supply Chain Network" tag="SYSTEMIC CONTEXT">
            <div style={{display:"flex",flexDirection:"column",gap:0}}>
              {["Petroleum Extraction","Polymer Refining","Manufacturing","Retail Distribution","Consumer Use","Waste Stream / Persistence"].map((s,i,a)=>(
                <div key={s} style={{display:"flex",alignItems:"center",gap:12,padding:"9px 0",borderBottom:i<a.length-1?`1px solid ${C.border}`:"none"}}>
                  <div style={{width:8,height:8,borderRadius:"50%",flexShrink:0,background:i===0?C.cyanBright:i===a.length-1?"#C0392B":C.border,border:`1px solid ${i===0?C.cyanBright:i===a.length-1?"#E74C3C":C.borderStrong}`}}/>
                  <div style={{fontFamily:C.sans,fontSize:"0.85em",color:i===0?C.cyanBright:i===a.length-1?"#C0392B":C.textMid,fontWeight:i===0||i===a.length-1?600:400}}>{s}</div>
                  <div style={{fontFamily:C.mono,fontSize:"0.55em",color:C.textFaint,marginLeft:"auto"}}>{i===0?"ORIGIN":i===a.length-1?"TERMINUS":`NODE ${i}`}</div>
                </div>
              ))}
            </div>
          </DataPanel>
          <DataPanel title="Utility Acknowledgment" tag="NON-MORALISING NOTE">
            <div style={{background:"rgba(127,179,213,0.06)",border:`1px solid ${C.cyanDim}`,borderRadius:2,padding:"14px 16px"}}>
              <p style={{fontFamily:C.sans,fontSize:"0.88em",color:C.textMid,lineHeight:1.8}}>This specimen's production served genuine functions: food safety, medical sterility, cost accessibility, and disability support infrastructure. This archive seeks structural critique, not individual moral indictment.</p>
            </div>
          </DataPanel>
          <SourcesDrawer sourceKeys={srcKeys} label={artifact.id+" · Specimen References"}/>
        </div>
      </div>
    </div>
  );
}

// ─── BAG SECTION ──────────────────────────────────────────────────────────────
function BagSection({ onBack }) {
  const [count,setCount]=useState(5000000000000);
  const [showNote,setShowNote]=useState(false);
  useEffect(()=>{const iv=setInterval(()=>setCount(c=>c+158549),1000);return()=>clearInterval(iv);},[]);
  return (
    <div style={{minHeight:"100vh",padding:"72px 0 60px",background:C.bg}}>
      <style>{"@keyframes fadeInUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}"}</style>
      <div style={{background:C.white,borderBottom:`1px solid ${C.border}`,padding:"12px 52px",display:"flex",alignItems:"center",gap:14}}>
        <button onClick={onBack} style={{background:"none",border:`1px solid ${C.border}`,cursor:"pointer",fontFamily:C.mono,fontSize:"0.62em",letterSpacing:"0.12em",color:C.textMid,textTransform:"uppercase",padding:"6px 14px"}}>← RETURN</button>
        <div style={{fontFamily:C.mono,fontSize:"0.62em",color:C.textFaint,letterSpacing:"0.1em",textTransform:"uppercase"}}>PC-OBJ-009 · SPECIAL SECTION</div>
      </div>
      <div style={{maxWidth:1100,margin:"0 auto",padding:"36px 52px"}}>
        <div style={{fontFamily:C.mono,fontSize:"0.65em",letterSpacing:"0.2em",color:C.cyanBright,marginBottom:8,textTransform:"uppercase"}}>ARCHAEOLOGICAL DATA RECORD: PC-OBJ-009</div>
        <h2 style={{fontFamily:C.sans,fontSize:"clamp(22px,3.5vw,44px)",color:C.navy,fontWeight:300,marginBottom:8}}>Single-Use Retail Goods <strong>Conveyance Membrane</strong></h2>
        <div style={{fontFamily:C.mono,fontSize:"0.7em",color:C.textFaint,marginBottom:28,letterSpacing:"0.08em"}}>Polymer Class: HDPE · Era: 1965–2060 · Status: PROHIBITED IN 160+ JURISDICTIONS</div>

        <div style={{background:C.white,border:`1px solid ${C.border}`,padding:"20px 24px",marginBottom:20,display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:12}}>
          <div style={{fontFamily:C.mono,fontSize:"0.68em",color:C.textFaint,letterSpacing:"0.12em",textTransform:"uppercase"}}>LIVE PRODUCTION COUNTER — SESSION ELAPSED</div>
          <div style={{fontFamily:C.mono,fontSize:"clamp(16px,2vw,26px)",color:C.navy,fontWeight:600,letterSpacing:"0.04em"}}>{count.toLocaleString()} <span style={{fontSize:"0.4em",color:C.textFaint,fontWeight:400}}>UNITS PRODUCED</span></div>
        </div>

        <div style={{background:C.white,border:`1px solid ${C.border}`,height:220,position:"relative",overflow:"hidden",marginBottom:20}}>
          <div style={{position:"absolute",inset:0,backgroundImage:`linear-gradient(${C.border} 1px,transparent 1px),linear-gradient(90deg,${C.border} 1px,transparent 1px)`,backgroundSize:"32px 32px",opacity:0.4}}/>
          <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"column"}}>
            <div style={{fontFamily:C.sans,fontSize:"clamp(28px,5vw,60px)",fontWeight:200,color:C.navy,letterSpacing:"-0.02em"}}>5,000,000,000,000</div>
            <div style={{fontFamily:C.mono,fontSize:"0.68em",color:C.textFaint,letterSpacing:"0.2em",textTransform:"uppercase",marginTop:8}}>Annual Production Volume · 2019 Baseline Estimate</div>
          </div>
          <div style={{position:"absolute",inset:0,background:`radial-gradient(ellipse at center, transparent 40%, ${C.bg} 100%)`,pointerEvents:"none"}}/>
        </div>

        <div onClick={()=>setShowNote(!showNote)} style={{cursor:"pointer",background:C.white,border:`1px solid ${showNote?C.cyanBright:C.border}`,padding:"14px 20px",display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:0,transition:"border-color 0.25s"}}>
          <span style={{fontFamily:C.mono,fontSize:"0.68em",color:C.cyanBright,letterSpacing:"0.12em",textTransform:"uppercase"}}>⊕ ANNOTATION: COST DIFFERENTIAL ANALYSIS</span>
          <span style={{fontFamily:C.mono,fontSize:"0.75em",color:C.textFaint,transform:showNote?"rotate(45deg)":"none",transition:"transform 0.3s",display:"inline-block"}}>+</span>
        </div>
        <div style={{maxHeight:showNote?400:0,overflow:"hidden",transition:"max-height 0.5s ease"}}>
          <div style={{padding:"20px 24px",background:C.white,border:`1px solid ${C.border}`,borderTop:"none"}}>
            <p style={{fontFamily:C.sans,fontSize:"0.92em",color:C.textMid,lineHeight:1.85,marginBottom:14}}>The plastic bag's ubiquity resulted from a <strong style={{color:C.navy}}>₹1.50–₹2 production cost</strong> vs. a <strong style={{color:C.navy}}>₹4–₹6 paper equivalent</strong> — a 150–200% price differential making plastic the economically rational choice for retailers at scale.</p>
            <p style={{fontFamily:C.sans,fontSize:"0.92em",color:C.textMid,lineHeight:1.85}}>This was infrastructure economics: the consequence of petroleum subsidies, petrochemical lobbying, and externalised environmental costs. The bag does not indict its user — it indicts a price system.</p>
          </div>
        </div>
        <SourcesDrawer sourceKeys={SOURCE_SETS["PC-OBJ-009"]} label="Distribution Networks & Ocean Debris Archive"/>
      </div>
    </div>
  );
}

// ─── MATERIAL LAB ─────────────────────────────────────────────────────────────
function MaterialLab({ onBack }) {
  const [slider, setSlider] = useState(1);
  const stages = [{years:10,change:5,desc:"Surface yellowing. Structural integrity retained."},{years:50,change:25,desc:"UV degradation. Microcracking visible. Mass loss ~2%."},{years:100,change:55,desc:"Fragmentation into microplastic particles (<5mm). Original form lost."},{years:500,change:85,desc:"Complete fragmentation. Nanoplastic residue in geological strata."}];
  const s = stages[slider];
  return (
    <div style={{minHeight:"100vh",padding:"72px 52px 80px",background:C.bg}}>
      <style>{"@keyframes fadeInUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}"}</style>
      <div style={{marginBottom:28}}><button onClick={onBack} style={{background:"none",border:`1px solid ${C.border}`,cursor:"pointer",fontFamily:C.mono,fontSize:"0.62em",letterSpacing:"0.12em",color:C.textMid,textTransform:"uppercase",padding:"6px 14px"}}>← RETURN</button></div>
      <div style={{maxWidth:1150}}>
        <div style={{fontFamily:C.mono,fontSize:"0.65em",letterSpacing:"0.2em",color:C.cyanBright,marginBottom:8,textTransform:"uppercase"}}>MATERIAL PERSISTENCE LAB — COMPUTATIONAL SIMULATION</div>
        <h2 style={{fontFamily:C.sans,fontSize:"clamp(24px,3.5vw,48px)",color:C.navy,fontWeight:300,marginBottom:8}}>Polymer <strong>Degradation Analysis</strong></h2>
        <p style={{fontFamily:C.sans,fontSize:"0.92em",color:C.textMid,lineHeight:1.75,maxWidth:680,marginBottom:36}}>Computational models extrapolated from material science data. Not photographs. Degradation sequences are labelled as simulations. All visualisations represent PET polymer behaviour under standard environmental conditions.</p>

        {/* Interactive timeline */}
        <div style={{background:C.white,border:`1px solid ${C.border}`,padding:"24px 28px",marginBottom:20}}>
          <div style={{fontFamily:C.mono,fontSize:"0.6em",color:C.textFaint,letterSpacing:"0.15em",textTransform:"uppercase",marginBottom:16}}>DEGRADATION TIMELINE — INTERACTIVE SELECTOR</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:2,marginBottom:24}}>
            {stages.map((t,i)=>(
              <button key={t.years} onClick={()=>setSlider(i)} style={{background:slider===i?C.navy:C.bgCard,border:`1px solid ${slider===i?C.navy:C.border}`,cursor:"pointer",padding:"10px",transition:"all 0.25s"}}>
                <div style={{fontFamily:C.mono,fontSize:"0.65em",color:slider===i?C.white:C.textFaint,letterSpacing:"0.12em",marginBottom:3}}>{t.years} YEARS</div>
                <div style={{fontFamily:C.sans,fontSize:"0.72em",color:slider===i?C.cyanDim:C.textDim,lineHeight:1.3}}>{t.desc}</div>
              </button>
            ))}
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20}}>
            <div style={{border:`1px solid ${C.border}`,height:160,display:"flex",alignItems:"center",justifyContent:"center",background:C.bgDeep,position:"relative",overflow:"hidden"}}>
              <div style={{width:`${100-s.change}%`,height:"55%",border:`1px solid rgba(127,179,213,${0.5-s.change*0.004})`,background:`rgba(127,179,213,${0.15-s.change*0.001})`,transition:"all 0.4s ease",position:"relative",zIndex:1}}/>
              {s.change>20&&<div style={{position:"absolute",inset:10,display:"flex",flexWrap:"wrap",gap:3,alignItems:"center",justifyContent:"center"}}>{Array.from({length:Math.floor(s.change/8)},(_,i)=><div key={i} style={{width:Math.max(2,10-i),height:Math.max(2,10-i),background:`rgba(127,179,213,${0.3+i*0.05})`,borderRadius:"50%"}}/>)}</div>}
              <div style={{position:"absolute",bottom:8,left:10,fontFamily:C.mono,fontSize:"0.5em",color:C.textFaint,textTransform:"uppercase",letterSpacing:"0.1em"}}>T = {s.years} YEARS · SIM</div>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:8,justifyContent:"center"}}>
              <div style={{fontFamily:C.mono,fontSize:"0.58em",color:C.textFaint,letterSpacing:"0.15em",textTransform:"uppercase",marginBottom:4}}>SIMULATION PARAMETERS</div>
              {[["TIMEFRAME",`${s.years} years post-deposition`],["FORM INTEGRITY",`${100-s.change}%`],["FRAGMENT STATUS",s.change<20?"Intact":"Microparticulate"],["PERSISTENCE CLASS",s.change>60?"NANOPLASTIC STAGE":s.change>30?"FRAGMENT STAGE":"INTACT STAGE"]].map(([k,v])=>(
                <div key={k} style={{display:"flex",justifyContent:"space-between",padding:"7px 12px",background:C.bgCard,border:`1px solid ${C.border}`,borderRadius:2}}>
                  <span style={{fontFamily:C.mono,fontSize:"0.6em",color:C.textFaint,letterSpacing:"0.1em"}}>{k}</span>
                  <span style={{fontFamily:C.mono,fontSize:"0.6em",color:C.navy,fontWeight:600}}>{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{background:C.white,border:`1px solid ${C.border}`,padding:"24px 28px",marginBottom:18}}>
          <div style={{fontFamily:C.mono,fontSize:"0.62em",color:C.textFaint,letterSpacing:"0.15em",textTransform:"uppercase",marginBottom:18}}>DOCUMENTARY EVIDENCE RECORD</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
            {[["Ocean Accumulation Zone","North Pacific Gyre — 1.8 trillion pieces, ~1.6 million km². The Great Pacific Garbage Patch.","LAB-002"],["Landfill Stratigraphy","Distinct plastic strata correspond to decades of consumer culture — a readable archaeological record.","DATA-REF-001"],["Marine Species Impact","800+ marine species affected. 100% of sampled sea turtle populations show microplastic burden.","LAB-001"],["Microplastic in Human Tissue","Detected in blood (2022), breast milk, and placental tissue (2020). Transgenerational exposure confirmed.","LAB-003,LAB-004"]].map(([t,d,refs])=>(
              <div key={t} style={{border:`1px solid ${C.border}`,padding:"16px",background:C.bgCard,borderRadius:2}}>
                <div style={{fontFamily:C.mono,fontSize:"0.6em",color:C.cyanBright,letterSpacing:"0.12em",textTransform:"uppercase",marginBottom:7}}>{t}</div>
                <p style={{fontFamily:C.sans,fontSize:"0.85em",color:C.textMid,lineHeight:1.65,marginBottom:8}}>{d}</p>
                <div style={{display:"flex",gap:5,flexWrap:"wrap"}}>{refs.split(",").map(r=><CitationTag key={r} refId={r.trim()}/>)}</div>
              </div>
            ))}
          </div>
        </div>
        <SourcesDrawer sourceKeys={SOURCE_SETS.lab} label="Material Persistence Evidence Database"/>
      </div>
    </div>
  );
}

// ─── SOURCES PAGE ─────────────────────────────────────────────────────────────
function SourcesPage({ onBack }) {
  const cats=[{label:"Global Production Data",keys:["DATA-REF-001","DATA-REF-002","DATA-REF-003","DATA-REF-004","DATA-REF-005"]},{label:"Theoretical Frameworks",keys:["THEORY-001","THEORY-002","THEORY-003","THEORY-004","THEORY-005","THEORY-006"]},{label:"Object-Specific Research",keys:["OBJ-PET-001","OBJ-PET-002","OBJ-PET-003","OBJ-BAG-001","OBJ-BAG-002","OBJ-BAG-003","OBJ-STRAW-001","OBJ-STRAW-002","OBJ-AUTO-001","OBJ-PVC-001"]},{label:"Material Science & Persistence",keys:["LAB-001","LAB-002","LAB-003","LAB-004","LAB-005"]},{label:"Ethics & Exhibition Studies",keys:["ETHICS-001","ETHICS-002","ETHICS-003"]}];
  return (
    <div style={{minHeight:"100vh",padding:"72px 52px 80px",background:C.bg}}>
      <style>{"@keyframes fadeInUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}"}</style>
      <div style={{marginBottom:28}}><button onClick={onBack} style={{background:"none",border:`1px solid ${C.border}`,cursor:"pointer",fontFamily:C.mono,fontSize:"0.62em",letterSpacing:"0.12em",color:C.textMid,textTransform:"uppercase",padding:"6px 14px"}}>← RETURN</button></div>
      <div style={{maxWidth:1000}}>
        <div style={{fontFamily:C.mono,fontSize:"0.65em",letterSpacing:"0.2em",color:C.cyanBright,marginBottom:8,textTransform:"uppercase"}}>PRIMARY SOURCE DATABASE — FULL ARCHIVE</div>
        <h2 style={{fontFamily:C.sans,fontSize:"clamp(22px,3.5vw,44px)",color:C.navy,fontWeight:300,marginBottom:8}}>Archive <strong>Sources Database</strong></h2>
        <p style={{fontFamily:C.sans,fontSize:"0.92em",color:C.textMid,lineHeight:1.75,maxWidth:680,marginBottom:32}}>All claims across this archive are traceable to primary institutional, scientific, and theoretical sources. Records classified by domain and assigned unique identifiers for cross-referencing throughout the exhibition.</p>
        <div style={{background:C.white,border:`1px solid ${C.border}`,padding:"14px 20px",marginBottom:16,display:"flex",gap:20,flexWrap:"wrap",alignItems:"center"}}>
          {cats.map(c=><span key={c.label} style={{fontFamily:C.mono,fontSize:"0.6em",color:C.textMid,letterSpacing:"0.08em"}}><span style={{color:C.cyanBright,fontWeight:600}}>{c.keys.length}</span> {c.label}</span>)}
          <span style={{fontFamily:C.mono,fontSize:"0.6em",color:C.textFaint,marginLeft:"auto"}}>{Object.keys(SOURCES).length} TOTAL RECORDS</span>
        </div>
        {cats.map(c=><SourcesDrawer key={c.label} sourceKeys={c.keys} label={c.label}/>)}
      </div>
    </div>
  );
}

// ─── ETHICS ───────────────────────────────────────────────────────────────────
function CuratorialEthics({ onBack }) {
  const sections=[
    {tag:"METHODOLOGICAL NOTICE",title:"The Fictional Archaeologist as Device",notice:"ARCHAEOLOGICAL FICTION DISCLAIMER",content:"The year 2126 framing is a deliberate curatorial technology — not prediction, but defamiliarisation. By displacing objects into a future archaeological imagination, the exhibition asks: what does a plastic bottle cap mean when it outlasts the civilisation that produced it by four centuries? The fictional archaeologist does not know what a 'water bottle' is for. This strategic ignorance is the method.",sources:[]},
    {tag:"ETHICAL CAUTION",title:"The Risk of Aestheticising Harm",notice:"INTERPRETIVE BIAS NOTICE",content:"Environmental exhibitions risk making damage beautiful. This archive has attempted to resist aesthetic seduction by foregrounding data and structure over visual drama. The line is not always successfully maintained. The curators acknowledge this tension as irreducible.",sources:["ETHICS-001","ETHICS-002"]},
    {tag:"UTILITY ACKNOWLEDGMENT",title:"What Plastic Made Possible",notice:"BALANCED EVIDENCE NOTICE",content:"Any serious account of the Plastic Centuries must acknowledge what these materials enabled: food preservation that reduced spoilage globally, medical sterility enabling surgical practices and pharmaceutical packaging, disability access via straws and lightweight mobility aids, and affordable housing insulation. This archive refuses the position that plastic was merely catastrophe.",sources:["ETHICS-003"]},
    {tag:"STRUCTURAL CRITIQUE",title:"Against Individual Moral Indictment",notice:"SYSTEMIC FRAMING NOTICE",content:"The dominant public framing of plastic pollution between 2015–2040 was moralising and individualist. This archive refuses that framing. Each artifact page acknowledges systemic infrastructure: petrochemical subsidies, municipal collection failures, retail logistics economics, regulatory capture. Objects are not indictments of their users. They are crystallised evidence of systems.",sources:["DATA-REF-002","OBJ-BAG-003"]},
    {tag:"ARCHIVAL CREDITS",title:"Theoretical Foundations",notice:"SOURCE ATTRIBUTION",content:"This archive is informed by: Bill Brown, Thing Theory (2001); Bruno Latour, Reassembling the Social (2005); Jane Bennett, Vibrant Matter (2010); Karl Marx, Capital Vol. I (1867); Tony Bennett, The Birth of the Museum (1995); Roland Barthes, Mythologies (1957). Production data from UNEP, OECD, PlasticsEurope, and peer-reviewed environmental science literature.",sources:["THEORY-001","THEORY-002","THEORY-003","THEORY-004","THEORY-005"]},
  ];
  return (
    <div style={{minHeight:"100vh",padding:"72px 52px 80px",background:C.bg}}>
      <style>{"@keyframes fadeInUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}"}</style>
      <div style={{marginBottom:28}}><button onClick={onBack} style={{background:"none",border:`1px solid ${C.border}`,cursor:"pointer",fontFamily:C.mono,fontSize:"0.62em",letterSpacing:"0.12em",color:C.textMid,textTransform:"uppercase",padding:"6px 14px"}}>← RETURN</button></div>
      <div style={{maxWidth:860}}>
        <div style={{fontFamily:C.mono,fontSize:"0.65em",letterSpacing:"0.2em",color:C.cyanBright,marginBottom:8,textTransform:"uppercase"}}>INSTITUTIONAL DISCLOSURE DOCUMENT — RESEARCH BODY 2126</div>
        <h2 style={{fontFamily:C.sans,fontSize:"clamp(22px,3.5vw,44px)",color:C.navy,fontWeight:300,marginBottom:8}}>Ethics of <strong>Curatorial Practice</strong></h2>
        <p style={{fontFamily:C.sans,fontSize:"0.92em",color:C.textMid,lineHeight:1.75,maxWidth:680,marginBottom:32}}>Formal institutional disclosure regarding interpretive frameworks, methodological limitations, and ethical considerations governing this archive's construction and presentation.</p>
        <div style={{display:"flex",flexDirection:"column",gap:2}}>
          {sections.map((s,i)=>(
            <div key={s.title} style={{background:C.white,border:`1px solid ${C.border}`,borderRadius:2,overflow:"hidden"}}>
              <DataPanel title={s.title} tag={s.tag} defaultOpen={i===0}>
                <div style={{fontFamily:C.mono,fontSize:"0.58em",color:C.cyanBright,letterSpacing:"0.15em",textTransform:"uppercase",marginBottom:10,padding:"6px 10px",background:"rgba(127,179,213,0.08)",border:`1px solid ${C.cyanDim}`,borderRadius:2,display:"inline-block"}}>⚑ {s.notice}</div>
                <p style={{fontFamily:C.sans,fontSize:"0.9em",color:C.textMid,lineHeight:1.85,marginTop:4,marginBottom:s.sources.length?12:0}}>{s.content}</p>
                {s.sources.length>0&&<div style={{display:"flex",gap:7,flexWrap:"wrap",marginTop:6}}>{s.sources.map(r=><CitationTag key={r} refId={r}/>)}</div>}
              </DataPanel>
            </div>
          ))}
        </div>
        <SourcesDrawer sourceKeys={SOURCE_SETS.ethics} label="Curatorial Ethics — Evidence Records"/>
      </div>
    </div>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {
  useFont();
  const [page,setPage]=useState("landing");
  const [artifact,setArtifact]=useState(null);
  const nav=k=>{setArtifact(null);setPage(k);};
  const sel=a=>{if(a.specialSection)setPage("bagSection");else{setArtifact(a);setPage("artifact");}};
  return (
    <div style={{background:C.bg,color:C.text,fontFamily:C.sans,fontSize:16,lineHeight:1.65,minHeight:"100vh"}}>
      <style>{`*{box-sizing:border-box;margin:0;padding:0}html{scroll-behavior:smooth}::-webkit-scrollbar{width:5px}::-webkit-scrollbar-track{background:${C.bgDeep}}::-webkit-scrollbar-thumb{background:${C.cyanDim};border-radius:2px}button:hover{opacity:0.85}`}</style>
      {page!=="landing"&&<Header page={page} onNav={nav}/>}
      {page==="landing"&&<Landing onEnter={()=>setPage("gallery")}/>}
      {page==="gallery"&&<Gallery onSelect={sel}/>}
      {page==="artifact"&&artifact&&<ArtifactPage artifact={artifact} onBack={()=>setPage("gallery")}/>}
      {page==="bagSection"&&<BagSection onBack={()=>setPage("gallery")}/>}
      {page==="lab"&&<MaterialLab onBack={()=>nav("gallery")}/>}
      {page==="sources"&&<SourcesPage onBack={()=>nav("gallery")}/>}
      {page==="ethics"&&<CuratorialEthics onBack={()=>nav("gallery")}/>}
    </div>
  );
}
