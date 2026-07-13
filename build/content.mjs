export function serviceContent(service) {
  const key = service.slug.replace("-halifax", "");
  const base = {
    "garden-fencing": {
      title: "Garden Fencing Halifax | Closeboard, Panels & Composite",
      description: "Garden fencing supply and installation in Halifax. Timber closeboard, feather edge and composite boundaries with written quotes.",
      h1: "Garden Fencing Halifax",
      eyebrow: "Residential boundaries",
      intro: "Garden fencing marks the boundary of a residential plot, provides privacy from neighbouring gardens, and can define separate zones within a rear garden. In Halifax, typical installations include closeboard runs along rear boundaries on terraced Victorian terraces, shorter side panels between properties on narrow ginnels, and gates aligned to existing brick walls or paths on sloping plots in the Calderdale valley sides.",
      infoCards: [
        { title: "Closeboard fencing", body: "Vertical boards fixed to horizontal rails create a solid screen with no gaps. Suited to rear gardens where privacy from adjacent properties is the main requirement.", list: ["Pressure-treated timber", "Concrete-set posts", "Gravel boards where specified"] },
        { title: "Panel fencing", body: "Prefabricated lap or decorative panels speed installation on level ground where panel width matches standard bay lengths.", list: ["Useful on level runs", "Individual panels replaceable", "Height matched to site"] },
      ],
      sections: [
        { h2: "Choosing materials for a Halifax garden", id: "materials", body: `<p>Clay and millstone grit soils across Halifax can hold moisture around post bases, which affects how quickly untreated timber rots at ground level. On sloping gardens in Illingworth, Sowerby Bridge and Northowram, stepped panels need posts set to consistent depth despite changing ground level. Pressure-treated posts and gravel boards lift the panel above soil contact. Composite systems reduce annual staining but cost more at installation.</p><p>Front garden fences on terraced streets often have lower height limits than rear boundaries. We note typical planning guidance during the quote; final responsibility for compliance sits with the property owner.</p>` },
        { h2: "What a garden fencing quote includes", id: "quote", body: `<p>A written quote states line length, panel type, post size, number of bays, and whether removal of existing fencing is included. Access for delivery — narrow side paths on terraced streets in areas such as Mixenden, Hebden Bridge or the city centre — is assessed when measuring.</p><p>Related work: <a href="/fence-repairs-halifax/">fence repairs</a> where part of a run remains sound, or <a href="/wooden-gates-halifax/">wooden gates</a> fitted into the same boundary.</p>` },
        { h2: "Areas we work in", id: "areas", body: `<p>Garden fencing is installed across Halifax city and surrounding districts including <a href="/fencing-ovenden/">Ovenden</a>, <a href="/fencing-illingworth/">Illingworth</a>, <a href="/fencing-sowerby-bridge/">Sowerby Bridge</a> and <a href="/fencing-northowram/">Northowram</a>. See <a href="/areas-we-cover/">areas we cover</a> for the full list.</p>` },
      ],
      faqs: [
        { q: "What height is usual for a rear garden fence in Halifax?", a: "Rear garden fences are commonly up to 2 metres. Front boundaries may be restricted to 1 metre or lower depending on location and whether the site is on a road or adjoining a highway. We confirm the height specified in your quote." },
        { q: "Can you match an existing fence style?", a: "Often yes, if the board profile and height are still available. We compare samples or photos of the existing run when quoting an extension or repair." },
        { q: "Is old fencing removed as part of installation?", a: "Removal can be included in the quote when agreed in advance. Concrete post bases may be dug out or left depending on the new post layout." },
        { q: "How is garden fencing priced?", a: "Price depends on line length, material, ground preparation and access. We provide an itemised written quote before work is scheduled." },
        { q: "Does a sloping garden affect panel choice?", a: "Yes. Slopes common on Calderdale valley plots in suburbs such as Illingworth and Northowram may need stepped or raked panels rather than standard prefabricated bays. We confirm the method in your quote." },
      ],
    },
    "fence-repairs": {
      title: "Fence Repairs Halifax | Panels, Posts & Gravel Boards",
      description: "Fence repairs in Halifax — replace damaged panels, re-set posts and fix gates. Written quotes with scope stated clearly.",
      h1: "Fence Repairs Halifax",
      eyebrow: "Storm and wear damage",
      intro: "Fence repairs address localised failure — a broken panel after wind across exposed hillsides, a post that has worked loose in clay or millstone grit soil, rot at the base of a gravel board, or gate hinges that no longer align. Repair is practical when the post line remains straight and rot has not spread through multiple bays.",
      infoCards: [
        { title: "Panel and board replacement", body: "Single closeboard boards, feather edge panels or lap panels can be swapped without replacing an entire run when posts and rails are sound.", list: ["Match existing profile where possible", "Reuse sound posts", "Replace fixings with galvanised screws"] },
        { title: "Post and base repairs", body: "Leaning posts are re-set in concrete or replaced if the timber is rotted at ground level. This work disturbs less of the garden than a full boundary replacement.", list: ["Concrete footing depth to panel height", "Temporary support during cure", "Realignment of rails"] },
      ],
      sections: [
        { h2: "Repair or replace?", id: "repair-replace", body: `<p>Repair suits isolated damage: one or two panels, a single post, or gate hardware. Replacement is more practical when multiple posts show rot at ground level, the line has fallen out of alignment on a sloping boundary, or you want to change height or material.</p><p>We describe both options in the quote so you can compare cost against expected lifespan of the remaining structure.</p>` },
        { h2: "Typical repair requests in Halifax", id: "typical", body: `<p>Wind damage is common across exposed rear gardens on higher ground in Illingworth, Mixenden and Hipperholme. Rot at gravel board level appears where moisture sits against clay soil on terraced plots. Side gate sagging often results from hinge wear or post movement in narrow passages between Victorian terraces in Hebden Bridge and Ripponden.</p><p>Photos of the damage and your S postcode speed up an initial estimate. See <a href="/fence-installation-halifax/">fence installation</a> for full boundary replacement.</p>` },
        { h2: "Areas we work in", id: "areas", body: `<p>Fence repairs are carried out across Halifax including <a href="/fencing-mixenden/">Mixenden</a>, <a href="/fencing-nether-edge/">Hebden Bridge</a>, <a href="/fencing-elland/">Elland</a> and <a href="/fencing-brighouse/">Brighouse</a>. See <a href="/areas-we-cover/">areas we cover</a> for postcodes served.</p>` },
      ],
      faqs: [
        { q: "Can you repair one panel only?", a: "Yes, when adjacent posts and rails are structurally sound and a matching panel or board profile is available." },
        { q: "How quickly can repair work be scheduled?", a: "Scheduling depends on current workload and material availability. Urgent security gaps are prioritised when described at enquiry." },
        { q: "Do you repair metal or security fencing?", a: "We handle timber garden fencing and gates routinely. Security and commercial metal fencing repairs are assessed case by case — describe the system when enquiring." },
        { q: "What should I send when requesting a repair quote?", a: "Photos of the damage, your postcode, and whether the fence is closeboard, feather edge or panel type. This speeds up an initial assessment." },
        { q: "Can leaning posts on a slope be re-set?", a: "Often yes, if the timber is sound at ground level. Posts on sloping gardens in suburbs such as Sowerby Bridge and Barkisland may need deeper footings in concrete to resist soil movement." },
      ],
    },
    "fence-installation": {
      title: "Fence Installation Halifax | New Garden & Commercial Runs",
      description: "New fence installation in Halifax. Post setting, panel fitting and gate hanging with written quotes and stated scope.",
      h1: "Fence Installation Halifax",
      eyebrow: "New boundaries",
      intro: "Fence installation covers a new boundary where none exists, or full replacement of an existing run. Work includes setting out post centres, digging footings into clay or millstone grit subsoil, concreting posts, fitting rails and panels, and attaching gravel boards where the specification requires them.",
      sections: [
        { h2: "Installation process", id: "process", body: `<p>Posts are set in concrete with depth and diameter suited to fence height and soil type. On sloping gardens — common in suburbs such as Illingworth, Northowram and Mixenden on the Calderdale valley sides — panels are stepped or raked to follow ground level while keeping a consistent top line.</p><p>Old fencing removal and disposal are listed separately in the quote when required.</p>` },
        { h2: "Residential and commercial installation", id: "types", body: `<p>Residential work includes <a href="/garden-fencing-halifax/">garden fencing</a> and <a href="/wooden-gates-halifax/">gates</a>. Commercial and security installations use metal systems — see <a href="/commercial-fencing-halifax/">commercial fencing</a> and <a href="/security-fencing-halifax/">security fencing</a>.</p>` },
        { h2: "Areas we work in", id: "areas", body: `<p>New fence installation is carried out across Halifax including <a href="/fencing-mytholmroyd/">Mytholmroyd</a>, <a href="/fencing-hipperholme/">Hipperholme</a>, <a href="/fencing-lightcliffe/">Lightcliffe</a> and <a href="/fencing-rastrick/">Rastrick</a>. See <a href="/areas-we-cover/">areas we cover</a> for the full list.</p>` },
      ],
      faqs: [
        { q: "How long does installation take?", a: "Many residential runs complete within one to three days depending on length, ground conditions and removal of old fencing. Duration is stated in the quote." },
        { q: "Can installation proceed in wet weather?", a: "Light rain does not usually stop post setting. Heavy rain or frozen ground can delay concrete cure — we reschedule if conditions would affect footing quality." },
        { q: "What is included in an installation quote?", a: "Post setting, rails, panels or boards, gravel boards where specified, and gate hanging if part of the scope. Removal of old fencing is listed separately when required." },
        { q: "Do you install on sloping gardens?", a: "Yes. Panels are stepped or raked to follow ground level while keeping a consistent top line — common on sloped plots in suburbs such as Illingworth, Sowerby Bridge and Northowram." },
        { q: "How does Halifax soil affect post footings?", a: "Clay and millstone grit soils hold moisture and can be dense to dig. Footing depth and post diameter are sized to fence height and local ground conditions, which we assess when measuring." },
      ],
    },
    "composite-fencing": {
      title: "Composite Fencing Halifax | Low-Maintenance Panels",
      description: "Composite fencing installation in Halifax. Alternative to timber for garden boundaries — written quotes with material specification.",
      h1: "Composite Fencing Halifax",
      eyebrow: "Composite systems",
      intro: "Composite fencing uses wood-plastic panels with aluminium or composite posts. It suits homeowners who prefer not to stain timber annually — useful on busy plots across Halifax's terraced suburbs where maintenance time is limited. Upfront cost is higher than pressure-treated closeboard; ongoing maintenance is lower.",
      sections: [
        { h2: "Composite compared with timber", id: "compare", body: `<p>Timber <a href="/closeboard-fencing-halifax/">closeboard</a> and <a href="/feather-edge-fencing-halifax/">feather edge</a> remain common in Halifax gardens for initial cost and traditional appearance on Victorian terraces and inter-war semis. Composite panels do not require staining; colour may lighten gradually in UV exposure.</p><p>We specify post and panel system as a matched set rather than mixing incompatible components.</p>` },
        { h2: "Areas we work in", id: "areas", body: `<p>Composite fencing is installed across Halifax including <a href="/fencing-stainland/">Stainland</a>, <a href="/fencing-hunters-bar/">West Vale</a>, <a href="/fencing-greetland/">Greetland</a> and <a href="/fencing-barkisland/">Barkisland</a>. See <a href="/areas-we-cover/">areas we cover</a> for postcodes served.</p>` },
      ],
      faqs: [
        { q: "Does composite fencing rot like timber?", a: "Composite does not rot in the same way as untreated timber. Posts and fixings must still be installed correctly to prevent movement and panel damage." },
        { q: "Can composite match an existing timber fence?", a: "Profiles differ from timber; composite is usually chosen for a full run rather than a partial match to closeboard." },
        { q: "How is composite fencing priced compared with timber?", a: "Upfront cost is higher than pressure-treated closeboard; ongoing staining is not required. We itemise both material and installation in the written quote." },
        { q: "Which Halifax areas do you install composite in?", a: "Composite is installed across our working area — see <a href=\"/areas-we-cover/\">areas we cover</a> for districts and HX, HD and nearby postcodes served." },
        { q: "Is composite suitable on sloping sites?", a: "Yes, when the system manufacturer allows stepping or raking. Sloping gardens in Sowerby Bridge and Northowram are assessed during the site visit before we confirm panel layout." },
      ],
    },
    "closeboard-fencing": {
      title: "Closeboard Fencing Halifax | Solid Timber Boundaries",
      description: "Closeboard fencing installed in Halifax. Solid vertical boards for garden privacy — written quotes with timber specification.",
      h1: "Closeboard Fencing Halifax",
      eyebrow: "Solid timber",
      intro: "Closeboard fencing uses vertical boards nailed or screwed to horizontal arris rails between posts. Boards meet edge to edge, giving a solid face without the gaps found in lap panels. It is widely used on rear boundaries in Halifax for privacy on terraced and semi-detached plots.",
      sections: [
        { h2: "Construction details", id: "construction", body: `<p>Posts are typically 100 mm × 100 mm for runs up to 1.8 m, set in concrete. Gravel boards protect the bottom of the boards from soil contact on clay-heavy ground. Capping rail optional.</p><p>Compare with <a href="/feather-edge-fencing-halifax/">feather edge fencing</a>, where boards overlap rather than meet flush.</p>` },
        { h2: "Areas we work in", id: "areas", body: `<p>Closeboard fencing is installed across Halifax including <a href="/fencing-ripponden/">Ripponden</a>, <a href="/fencing-queensbury/">Queensbury</a>, <a href="/fencing-pellon/">Pellon</a> and <a href="/fencing-boothtown/">Boothtown</a>. See <a href="/areas-we-cover/">areas we cover</a> for postcodes served.</p>` },
      ],
      faqs: [
        { q: "How does closeboard differ from feather edge?", a: "Closeboard boards abut for a completely solid face. Feather edge boards overlap slightly; feather edge is often lower cost but less completely opaque." },
        { q: "What maintenance does closeboard need?", a: "Pressure-treated timber needs less immediate treatment than untreated wood. Periodic stain or oil extends appearance; we note treatment state in the quote." },
        { q: "Is closeboard suitable for narrow side passages?", a: "Yes, where width allows standard post centres. Narrow ginnels between terraced houses in Mixenden and Hebden Bridge are measured on site to confirm bay layout." },
        { q: "How is closeboard priced in Halifax?", a: "Price depends on line length, post size, ground preparation and access. We provide an itemised written quote before work is scheduled." },
      ],
    },
    "feather-edge-fencing": {
      title: "Feather Edge Fencing Halifax | Overlap Timber Boards",
      description: "Feather edge fencing in Halifax — overlap timber boards or prefabricated panels. Installation and repairs with written quotes.",
      h1: "Feather Edge Fencing Halifax",
      eyebrow: "Overlap timber",
      intro: "Feather edge fencing uses tapered boards that overlap along the run. It can be built on site between posts or installed as prefabricated panels where bay lengths suit standard sizes on level rear gardens across Halifax's suburbs.",
      sections: [
        { h2: "When feather edge suits the site", id: "when", body: `<p>Level rear gardens with standard bay lengths suit panel installation. Irregular boundaries or slopes on Calderdale valley plots may need on-site boarding. We confirm method in the quote.</p><p>See <a href="/fence-repairs-halifax/">fence repairs</a> for replacing individual feather edge panels after storm damage.</p>` },
        { h2: "Areas we work in", id: "areas", body: `<p>Feather edge fencing is installed across Halifax including <a href="/fencing-todmorden/">Todmorden</a>, <a href="/fencing-denholme/">Denholme</a>, <a href="/fencing-southowram/">Southowram</a> and <a href="/fencing-high-green/">Luddenden Foot</a>. See <a href="/areas-we-cover/">areas we cover</a> for postcodes served.</p>` },
      ],
      faqs: [
        { q: "Are feather edge panels standard width?", a: "Common panel widths are 1.8 m or 2.4 m between posts. Non-standard lengths require on-site construction or adjusted post centres." },
        { q: "Is feather edge cheaper than closeboard?", a: "Feather edge is often lower cost than closeboard because boards overlap rather than meet flush. Privacy is slightly less complete than a solid closeboard face." },
        { q: "Can you repair feather edge panels?", a: "Yes — individual panels or boards can be replaced where posts remain sound. See our <a href=\"/fence-repairs-halifax/\">fence repairs</a> page for storm and rot damage." },
        { q: "Does feather edge work on sloping gardens?", a: "Slopes may need on-site overlap boarding rather than prefabricated panels. We assess ground level in suburbs such as Illingworth and Barkisland when quoting." },
      ],
    },
    "wooden-gates": {
      title: "Wooden Gates Halifax | Side & Garden Gates",
      description: "Wooden gate supply and hanging in Halifax. Sized to existing openings with written quotes.",
      h1: "Wooden Gates Halifax",
      eyebrow: "Timber gates",
      intro: "Wooden gates provide pedestrian access through a fence line — side passage gates between terraced houses, garden gates to rear plots on sloping sites, or vehicle gates where width allows. The gate frame must suit hinge load and the post must be adequately sized to prevent sag on clay soil.",
      sections: [
        { h2: "Gate specification", id: "spec", body: `<p>Gates are built or supplied to opening width and height. Hinges, latches and drop bolts are specified in the quote. Alignment with existing <a href="/garden-fencing-halifax/">garden fencing</a> board profile keeps a consistent appearance.</p><p>Gate repair — re-hanging, new frame, latch replacement — is listed under <a href="/fence-repairs-halifax/">fence repairs</a> when only the gate needs attention.</p>` },
        { h2: "Areas we work in", id: "areas", body: `<p>Wooden gates are supplied and hung across Halifax including <a href="/fencing-cullingworth/">Cullingworth</a>, <a href="/fencing-siddal/">Siddal</a>, <a href="/fencing-ovenden/">Ovenden</a> and <a href="/fencing-nether-edge/">Hebden Bridge</a>. See <a href="/areas-we-cover/">areas we cover</a> for postcodes served.</p>` },
      ],
      faqs: [
        { q: "Can a new gate match my fence?", a: "Board profile, height and timber treatment can be matched to an existing run when specifications are known or sampled on site." },
        { q: "What width can a side gate be?", a: "Width is measured between posts or walls. Narrow terraced side access in areas such as Mixenden and Ripponden often limits width to standard pedestrian sizes — exact measurement is taken before ordering." },
        { q: "Can you re-hang a sagging gate?", a: "Yes, when the post remains sound. Re-hanging, new hinges or a replacement frame are quoted under fence repairs if the gate alone needs attention." },
        { q: "Are drop bolts included?", a: "Drop bolts, latches and hinges are specified in the written quote. Security requirements on rear alleys in Mytholmroyd and Boothtown are noted when measuring." },
      ],
    },
    "commercial-fencing": {
      title: "Commercial Fencing Halifax | Yards & Business Perimeters",
      description: "Commercial fencing for Halifax business premises, yards and schools. Specification and written quotes for metal and timber systems.",
      h1: "Commercial Fencing Halifax",
      eyebrow: "Business premises",
      intro: "Commercial fencing defines the perimeter of business yards, storage compounds, schools and light industrial units across Halifax's Calderdale industrial estates and modern trading estates. Specification depends on security requirement, visibility, and whether the boundary adjoins public footpaths or neighbouring residential plots.",
      sections: [
        { h2: "Systems used on commercial sites", id: "systems", body: `<p>Mesh panel fencing, palisade and timber acoustic or screen fencing each suit different sites. We describe the proposed system, post footing and any gated access in the quote.</p><p>Higher security requirements may need <a href="/security-fencing-halifax/">security fencing</a> specification. Residential-style <a href="/garden-fencing-halifax/">garden fencing</a> may suit boundaries adjoining housing.</p>` },
        { h2: "Areas we work in", id: "areas", body: `<p>Commercial fencing is quoted across Halifax including <a href="/fencing-mytholmroyd/">Mytholmroyd</a>, <a href="/fencing-boothtown/">Boothtown</a>, <a href="/fencing-elland/">Elland</a> and <a href="/fencing-queensbury/">Queensbury</a>. See <a href="/areas-we-cover/">areas we cover</a> for postcodes served.</p>` },
      ],
      faqs: [
        { q: "Do you quote from drawings?", a: "Yes — site plans or marked-up boundary lengths help. A site visit confirms ground conditions and access for installation plant." },
        { q: "Can work be phased around business hours?", a: "Working hours and access restrictions are agreed before scheduling and noted in the quote." },
        { q: "What commercial systems do you install?", a: "Mesh panel, palisade and timber screen fencing depending on site requirements. Higher security needs are quoted under security fencing." },
        { q: "Do you fence school and yard perimeters?", a: "Yes. Boundary length, gate access and visibility requirements are stated in the written quote after a site visit." },
      ],
    },
    "security-fencing": {
      title: "Security Fencing Halifax | Palisade & Mesh Perimeters",
      description: "Security fencing installation in Halifax — palisade and welded mesh systems with written specification and quotes.",
      h1: "Security Fencing Halifax",
      eyebrow: "Perimeter security",
      intro: "Security fencing uses steel palisade, welded mesh or combined systems where deterrence and access control matter. Height, coating, foundation depth and fixing centres follow manufacturer specification for the chosen system.",
      sections: [
        { h2: "Specification and installation", id: "install", body: `<p>Post spacing, concrete foundations and fixings are installed to the system datasheet. Gates and access control can form part of the same contract.</p><p>Domestic rear boundaries rarely need palisade; timber or mesh at lower height may suffice — we separate domestic and commercial specifications in quotes. See <a href="/commercial-fencing-halifax/">commercial fencing</a> for yard and business perimeters.</p>` },
        { h2: "Areas we work in", id: "areas", body: `<p>Security fencing is installed across Halifax including <a href="/fencing-mytholmroyd/">Mytholmroyd</a>, <a href="/fencing-hipperholme/">Hipperholme</a>, <a href="/fencing-brighouse/">Brighouse</a> and <a href="/fencing-lightcliffe/">Lightcliffe</a>. See <a href="/areas-we-cover/">areas we cover</a> for postcodes served.</p>` },
      ],
      faqs: [
        { q: "Is security fencing suitable for residential use?", a: "Higher-specification metal fencing is used where rear boundaries adjoin alleys, commercial land or where insurance or tenancy requirements specify it." },
        { q: "What information is needed for a security fencing quote?", a: "Boundary length, required height, ground type, existing obstructions and gate requirements. Site visit confirms footing feasibility." },
        { q: "Do you install palisade and welded mesh?", a: "Yes. System choice, coating, post spacing and foundation depth follow the manufacturer datasheet and are stated in the written quote." },
        { q: "Can security gates form part of the same contract?", a: "Yes. Gated access, hinges and locking hardware are itemised alongside the perimeter run in the quote." },
      ],
    },
  };
  return base[key] || base["garden-fencing"];
}

export function locationContent(area) {
  const postcodes = area.postcodes?.join(", ") || "West Yorkshire";
  const pcList = area.postcodes?.map((p) => `<span class="postcode-tag">${p}</span>`).join("") || "";
  return {
    title: `Fencing in ${area.name} | Installation & Repairs`,
    description: `Fencing installation and repairs in ${area.name} (${postcodes}). Garden fencing, post replacement and gates. Written quotes — 01422 747051.`,
    h1: `Fencing in ${area.name}`,
    eyebrow: `${area.name} · ${area.postcodes?.[0] || "West Yorkshire"}`,
    intro: `${area.name} is within our regular working area from 81 Shay Ln, Ovenden, Halifax. We install and repair garden fencing, hang timber gates, and carry out commercial perimeter work where specified. Postcodes covered include ${postcodes}. Property types here — Victorian terraces, inter-war semis, detached housing on Calderdale valley slopes, plus small commercial yards — affect access, panel length and post specification.`,
    sections: [
      { h2: `Postcodes we cover in ${area.name}`, id: "postcodes", body: `<p>We attend properties across ${area.name} in postcodes including:</p><div class="postcode-list">${pcList}</div><p>Send your full postcode with quote requests so we confirm coverage before scheduling.</p>` },
      { h2: `Garden fencing in ${area.name}`, id: "garden", body: `<p>Rear garden boundaries in ${area.name} commonly use closeboard or feather edge timber, or composite where lower maintenance is preferred. Side access between terraced properties may need a narrower panel width or on-site boarding on sloping plots.</p><p>See <a href="/garden-fencing-halifax/">garden fencing</a>, <a href="/closeboard-fencing-halifax/">closeboard</a> and <a href="/composite-fencing-halifax/">composite fencing</a> for material detail.</p>` },
      { h2: `Fence repairs in ${area.name}`, id: "repairs", body: `<p>Wind damage, rot at gravel board level and leaning posts are common repair enquiries in ${area.name}. Partial repair is quoted when the post line remains usable; full replacement is quoted when rot is widespread in clay or millstone grit soil.</p><p><a href="/fence-repairs-halifax/">Fence repairs</a> · <a href="/fence-installation-halifax/">Fence installation</a></p>` },
      { h2: "Nearby areas", id: "nearby", body: `<p>We also work in neighbouring districts across Halifax and West Yorkshire. Browse the full list on our <a href="/areas-we-cover/">areas we cover</a> page.</p>` },
    ],
    faqs: [
      { q: `Do you cover ${area.name} (${postcodes})?`, a: `Yes. We serve ${area.name} including postcodes ${postcodes}. Confirm your full postcode when enquiring.` },
      { q: "What should I send with a quote request?", a: "Full postcode, approximate fence length, material preference if known, and photos of existing fencing for repair jobs." },
      { q: "Is there a call-out charge?", a: "Quotes are free. Any survey cost for complex commercial sites is stated before a visit is booked." },
      { q: "Can you repair part of a fence?", a: "Yes, where posts remain sound. We quote partial repair or full replacement with scope stated in writing." },
      { q: "How quickly can you respond?", a: "We respond during working hours. Phone and form enquiries are accepted 24/7; include your postcode for faster assessment." },
      { q: "Which fencing types are available?", a: "Garden timber, composite, wooden gates, commercial mesh and security palisade depending on site requirements." },
    ],
  };
}

export const PAGE_CONTENT = {
  about: {
    title: "About Us | Fencing Company Halifax",
    description: "Fencing Company Halifax — installation and repairs from 81 Shay Ln. Garden, commercial and security fencing across Halifax and West Yorkshire.",
    h1: "About Fencing Company Halifax",
    eyebrow: "Halifax contractor",
    body: `<p>Fencing Company Halifax carries out fence installation and repair work from 81 Shay Ln, Ovenden, Halifax HX3 6RL. Work covers garden boundaries, timber gates, and commercial perimeter fencing across Halifax city and nearby districts in West Yorkshire.</p>
    <h2>What we do</h2>
    <p>Installation includes setting posts in concrete, fitting rails and panels, and hanging gates to agreed specification. Repair work replaces damaged panels, boards, gravel boards and gate hardware where the remaining structure is sound.</p>
    <p>Materials we work with include pressure-treated timber closeboard and feather edge, standard panel systems, composite wood-plastic panels, and metal mesh or palisade for commercial sites. Each material is explained in your quote so you know maintenance expectations before committing.</p>
    <h2>How we quote</h2>
    <p>Quotes are written and itemised. They state line length, materials, removal of old fencing if included, and estimated duration. No work proceeds until you accept the quote.</p>
    <p>Send your postcode, approximate fence length and photos for repair jobs via the form or phone — enquiries are accepted 24 hours a day and we respond during working hours.</p>
    <h2>Areas and postcodes</h2>
    <p>We work across Halifax city and districts including Ovenden, Illingworth, Sowerby Bridge, Northowram, Mixenden, Hebden Bridge, Hipperholme, Brighouse and others. Each area page on this site lists HX, HD and nearby postcodes served — see <a href="/areas-we-cover/">areas we cover</a>.</p>
    <h2>Contact</h2>
    <p>Phone <a href="tel:+441422747051">01422 747051</a> or use the quote form below. Customer feedback is published on our <a href="https://www.google.com/maps?cid=4183096339614057089">Google Business Profile</a>.</p>`,
    faqs: [
      { q: "Where are you based?", a: "81 Shay Ln, Ovenden, Halifax HX3 6RL. We work across Halifax city and surrounding West Yorkshire postcodes." },
      { q: "Do you sub-contract work?", a: "Fencing installation and repairs are carried out by our own operatives. Scope is defined in your quote." },
      { q: "Are you available 24/7?", a: "Phone and online quote requests are accepted 24 hours a day. We respond during working hours." },
      { q: "What areas do you cover?", a: "Halifax city and districts including Ovenden, Illingworth, Sowerby Bridge, Northowram, Mixenden, Hebden Bridge, Hipperholme, Brighouse and others listed on our areas page with postcodes." },
      { q: "How do quotes work?", a: "Quotes are written and itemised with materials, length, removal of old fencing if included, and estimated duration stated before work is booked." },
    ],
  },
  services: {
    title: "Fencing Services Halifax | Installation & Repairs",
    description: "Fencing services in Halifax — garden, closeboard, composite, gates, commercial and security fencing with written quotes.",
    h1: "Our fencing services",
    intro: "Select a service for specification detail, typical scope and FAQs. All enquiries receive a written quote before work is booked.",
    faqs: [
      { q: "Which service do I need — repair or installation?", a: "Repair suits isolated damage with sound posts. Installation or full replacement is quoted when rot is widespread or you are changing height or material." },
      { q: "Do you quote commercial and domestic work?", a: "Yes. Garden and gate work is quoted separately from commercial mesh, palisade and security systems." },
      { q: "Can I request multiple services in one quote?", a: "Yes. Note garden fencing, gates and any repair work in one enquiry; we itemise each element in the written quote." },
    ],
  },
  areas: {
    title: "Areas We Cover | Fencing Across Halifax",
    description: "Fencing contractors covering Halifax, Ovenden, Illingworth, Sowerby Bridge, Northowram, Mixenden, Hipperholme and surrounding HX, HD and nearby postcodes.",
    h1: "Areas we cover",
    intro: "We install and repair fencing across Halifax city and the districts below, with HX, HD and nearby postcodes listed on each area page.",
    faqs: [
      { q: "Is my postcode covered?", a: "Browse the area list below or open your district page for postcodes served. Enquire with your full postcode if unsure." },
      { q: "Do you charge extra for distance from Halifax city centre?", a: "Travel is factored into written quotes for outlying districts such as Hipperholme, Brighouse, Rastrick and Siddal — no separate call-out fee unless stated." },
    ],
  },
  gallery: {
    title: "Fencing Gallery | Halifax Projects",
    description: "Photographs of garden fencing, repairs and installation work across Halifax and West Yorkshire.",
    h1: "Project gallery",
    intro: "Photographs illustrate typical garden, repair and installation work on Halifax's terraced streets and sloping suburban plots. Material and layout vary by site — your quote specifies what applies to your property.",
  },
  reviews: {
    title: "Reviews | Fencing Company Halifax",
    description: "Read customer reviews for Fencing Company Halifax on Google Business Profile.",
    h1: "Customer reviews",
    intro: "Reviews from customers are published on our Google Business Profile. We do not reproduce them here so that you read the current feedback directly from Google.",
  },
  contact: {
    title: "Contact | Free Fencing Quote Halifax",
    description: "Contact Fencing Company Halifax — 01422 747051, 81 Shay Ln HX3 6RL. Request a written fencing quote online.",
    h1: "Contact us",
    intro: "Use the quote form below or call 01422 747051 anytime. Include postcode, approximate fence length and photos for repair enquiries.",
    faqs: [
      { q: "Are you available 24/7?", a: "Phone and the online quote form are available 24 hours a day. We respond during working hours; urgent repair enquiries are prioritised when described at contact." },
      { q: "What to include in an enquiry", a: "Full postcode, type of work (install, repair or gate), approximate length, and photos of existing fencing if relevant." },
      { q: "Office address", a: "81 Shay Ln, Ovenden, Halifax HX3 6RL." },
      { q: "How quickly will you reply?", a: "We aim to respond within one working day. Phone enquiries during busy periods may be returned the same day where possible." },
      { q: "Can I send photos with my enquiry?", a: "Yes. Photos of damage, existing fence type and access paths help us assess repair work without an initial visit." },
    ],
  },
  privacy: {
    title: "Privacy Policy | Fencing Company Halifax",
    description: "How Fencing Company Halifax collects, uses and protects your personal data when you enquire about fencing installation or repairs.",
    h1: "Privacy Policy",
    eyebrow: "Your data",
    body: `<p class="legal-updated">Last updated: 13 July 2026</p>
    <p>This Privacy Policy explains how <strong>Fencing Company Halifax</strong> ("we", "us", "our") handles personal information when you use <a href="https://fencingcompanyhalifax.co.uk/">fencingcompanyhalifax.co.uk</a>, call us, or request a quote for fencing work.</p>
    <p>We are a UK fencing contractor based at 81 Shay Ln, Ovenden, Halifax HX3 6RL. We install and repair garden fencing, gates, and commercial perimeter fencing across Halifax and West Yorkshire.</p>

    <h2>Who is responsible for your data?</h2>
    <p>We are the data controller for personal information collected through this website and our enquiry channels. Contact us about privacy at <a href="mailto:info@fencingcompanyhalifax.co.uk">info@fencingcompanyhalifax.co.uk</a> or <a href="tel:+441422747051">01422 747051</a>.</p>

    <h2>What information we collect</h2>
    <p>Depending on how you contact us, we may collect:</p>
    <ul>
      <li><strong>Contact details</strong> — name, phone number, email address and property postcode.</li>
      <li><strong>Enquiry details</strong> — fence length, material preference, repair or installation requirements, access notes, and photos you choose to send.</li>
      <li><strong>Site and quote information</strong> — measurements, specifications agreed in writing, and scheduling details once you accept a quote.</li>
      <li><strong>Technical data</strong> — IP address, browser type and pages visited, collected via cookies and similar technologies (see our <a href="/cookies-policy/">Cookies Policy</a>).</li>
    </ul>
    <p>We do not routinely collect special category data. Please do not include sensitive personal information in quote forms or emails unless it is necessary for the enquiry.</p>

    <h2>How we use your information</h2>
    <p>We use personal data to:</p>
    <ul>
      <li>Respond to quote requests and phone enquiries about fencing installation or repairs.</li>
      <li>Prepare and issue written quotes with stated scope of work.</li>
      <li>Schedule site visits, installation and repair appointments.</li>
      <li>Communicate about your project, including changes to agreed scope.</li>
      <li>Maintain business records for accounting, tax and dispute resolution.</li>
      <li>Improve our website and understand how visitors use it.</li>
    </ul>
    <p>Our lawful bases under UK GDPR include <strong>contract</strong> (where you have accepted a quote), <strong>legitimate interests</strong> (responding to enquiries and running our fencing business), and <strong>legal obligation</strong> (tax and record-keeping).</p>

    <h2>Quote form and third-party services</h2>
    <p>Our online quote form is provided by Tally.so. When you submit the form, your data is processed by Tally on our behalf. We receive the enquiry details to assess your fencing requirements. Tally may set cookies when the form loads — see our <a href="/cookies-policy/">Cookies Policy</a>.</p>
    <p>We also use Google services on this site, including Google Fonts, an embedded Google Maps frame on the contact page, and links to our Google Business Profile. Google may process technical data according to its own policies.</p>

    <h2>How long we keep data</h2>
    <ul>
      <li><strong>Quote enquiries not taken forward</strong> — typically up to 12 months, then deleted or anonymised.</li>
      <li><strong>Completed contracts</strong> — contact and job records are kept for up to 6 years where required for tax, warranty queries or legal claims.</li>
      <li><strong>Website analytics</strong> — retained according to our analytics and cookie settings.</li>
    </ul>

    <h2>Sharing your information</h2>
    <p>We do not sell your personal data. We may share information with:</p>
    <ul>
      <li>Sub-contractors or suppliers where needed to deliver agreed fencing work (for example, material delivery to your address).</li>
      <li>Professional advisers such as accountants, where required.</li>
      <li>IT and form providers (including Tally.so and website hosting) who process data on our instructions.</li>
      <li>Authorities where we are legally required to do so.</li>
    </ul>

    <h2>Your rights</h2>
    <p>Under UK data protection law you have rights including access, rectification, erasure, restriction, objection and data portability, subject to applicable exemptions. You may also lodge a complaint with the Information Commissioner's Office (ICO) at <a href="https://ico.org.uk/" target="_blank" rel="noopener noreferrer">ico.org.uk</a>.</p>
    <p>To exercise your rights, contact <a href="mailto:info@fencingcompanyhalifax.co.uk">info@fencingcompanyhalifax.co.uk</a>. We respond within one month in most cases.</p>

    <h2>Security</h2>
    <p>We take reasonable steps to protect personal data against unauthorised access, loss or misuse. No online transmission is completely secure; please avoid sending unnecessary sensitive information.</p>

    <h2>Changes to this policy</h2>
    <p>We may update this Privacy Policy from time to time. The "Last updated" date at the top of this page will change when we do. Significant changes may also be noted on the website.</p>

    <h2>Related policies</h2>
    <p>See also our <a href="/gdpr-policy/">GDPR Policy</a>, <a href="/cookies-policy/">Cookies Policy</a> and <a href="/terms-and-conditions/">Terms &amp; Conditions</a>.</p>`,
  },
  terms: {
    title: "Terms & Conditions | Fencing Company Halifax",
    description: "Terms and conditions for fencing installation and repair quotes and contracts with Fencing Company Halifax.",
    h1: "Terms & Conditions",
    eyebrow: "Using our services",
    body: `<p class="legal-updated">Last updated: 13 July 2026</p>
    <p>These Terms &amp; Conditions apply when you enquire about or contract <strong>Fencing Company Halifax</strong> for fencing installation, repairs, gates, or related perimeter work. By submitting a quote request or accepting a written quote, you agree to these terms.</p>

    <h2>About us</h2>
    <p>We are a fencing contractor operating from 81 Shay Ln, Ovenden, Halifax HX3 6RL. Contact: <a href="tel:+441422747051">01422 747051</a> · <a href="mailto:info@fencingcompanyhalifax.co.uk">info@fencingcompanyhalifax.co.uk</a>.</p>

    <h2>Quotes and enquiries</h2>
    <ul>
      <li>Quote requests via phone, email or the website form are free unless we state otherwise in writing (for example, a complex commercial survey).</li>
      <li>Written quotes state materials, approximate line length, scope of work, whether old fencing removal is included, and estimated duration where known.</li>
      <li>A quote is an offer valid for the period stated on it, or 30 days if no period is shown.</li>
      <li>Quotes are based on information you provide and any site inspection. If ground conditions, access or boundary measurements differ materially from what was assessed, we may revise the quote before work proceeds.</li>
    </ul>

    <h2>Accepting work</h2>
    <ul>
      <li>Work is booked when you accept a written quote by email, message or signed confirmation.</li>
      <li>Acceptance confirms the specification, price and any conditions stated in the quote.</li>
      <li>We do not start installation or repair until acceptance and any agreed deposit (if required) is received.</li>
    </ul>

    <h2>Your responsibilities</h2>
    <ul>
      <li>Provide accurate postcode, contact details and a clear description of the fencing work required.</li>
      <li>Confirm property boundaries and obtain any necessary permissions. Planning compliance for fence height — including typical rear garden limits of up to 2 metres and lower front-boundary limits where applicable — is your responsibility unless we have agreed otherwise in writing.</li>
      <li>Ensure reasonable access for materials, tools and waste removal. Narrow side passages on terraced properties must be described at enquiry.</li>
      <li>Keep pets and children away from work areas during installation or repair.</li>
      <li>Notify us of underground services, pipes or cables along the fence line where known.</li>
    </ul>

    <h2>Payment</h2>
    <ul>
      <li>Payment terms are stated on your written quote. We confirm the schedule before work begins.</li>
      <li>Unless agreed otherwise, payment is due on completion of the stated scope. Deposits for materials may be requested on larger installations.</li>
      <li>Late payment may incur reasonable reminder costs and delay further work.</li>
    </ul>

    <h2>Cancellations and changes</h2>
    <ul>
      <li>Please give as much notice as possible if you need to cancel or postpone scheduled work.</li>
      <li>If you cancel after materials have been ordered specifically for your job, you may be liable for reasonable material and scheduling costs already incurred.</li>
      <li>Changes to specification after acceptance may require a revised quote.</li>
    </ul>

    <h2>Delays and weather</h2>
    <p>We aim to meet agreed dates but are not liable for delays caused by severe weather, frozen ground, supplier shortages, or circumstances outside our reasonable control. Post setting may be postponed where conditions would affect concrete cure quality.</p>

    <h2>Guarantees and defects</h2>
    <ul>
      <li>Timber, composite and metal products are subject to manufacturer and natural limitations. Pressure-treated timber may move or check; we install to trade standards for the system specified.</li>
      <li>Report visible defects in workmanship within 14 days of completion so we can inspect. Fair wear, storm damage after handover, and rot from pre-existing ground conditions are not covered unless stated in your quote.</li>
    </ul>

    <h2>Liability</h2>
    <p>We hold appropriate insurance for our trade work. Our liability for loss or damage arising from our negligence is limited to the value of the contract for that job, except where law prevents such limitation (including death or personal injury caused by negligence, or fraud).</p>
    <p>We are not responsible for hidden underground obstructions not marked or disclosed, or for damage to plants and structures not protected by you where reasonable access was agreed.</p>

    <h2>Website use</h2>
    <p>Website content is for general information about our fencing services in Halifax. It does not constitute professional advice. We do not guarantee uninterrupted website access. See our <a href="/privacy-policy/">Privacy Policy</a> and <a href="/cookies-policy/">Cookies Policy</a> for data use.</p>

    <h2>Disputes</h2>
    <p>These terms are governed by the laws of England and Wales. We prefer to resolve concerns directly — contact us first at <a href="mailto:info@fencingcompanyhalifax.co.uk">info@fencingcompanyhalifax.co.uk</a>. Courts of England and Wales have jurisdiction if a dispute cannot be resolved informally.</p>

    <h2>Contact</h2>
    <p>Questions about these terms: <a href="tel:+441422747051">01422 747051</a> or <a href="/contact/">contact page</a>.</p>`,
  },
  gdpr: {
    title: "GDPR Policy | Fencing Company Halifax",
    description: "GDPR and UK data protection information for Fencing Company Halifax — lawful bases, retention, rights and data processing for fencing enquiries.",
    h1: "GDPR Policy",
    eyebrow: "UK data protection",
    body: `<p class="legal-updated">Last updated: 13 July 2026</p>
    <p>This GDPR Policy supplements our <a href="/privacy-policy/">Privacy Policy</a> and explains how <strong>Fencing Company Halifax</strong> complies with the UK General Data Protection Regulation (UK GDPR) and the Data Protection Act 2018.</p>

    <h2>Data controller details</h2>
    <ul>
      <li><strong>Business name:</strong> Fencing Company Halifax</li>
      <li><strong>Address:</strong> 81 Shay Ln, Ovenden, Halifax HX3 6RL</li>
      <li><strong>Email:</strong> <a href="mailto:info@fencingcompanyhalifax.co.uk">info@fencingcompanyhalifax.co.uk</a></li>
      <li><strong>Phone:</strong> <a href="tel:+441422747051">01422 747051</a></li>
      <li><strong>Website:</strong> <a href="https://fencingcompanyhalifax.co.uk/">fencingcompanyhalifax.co.uk</a></li>
    </ul>

    <h2>Personal data we process for fencing enquiries</h2>
    <p>We process personal data necessary to run a fencing installation and repair business:</p>
    <ul>
      <li>Identity and contact data (name, phone, email, address/postcode).</li>
      <li>Project data (fence type, dimensions, photos, site access notes, quote and invoice records).</li>
      <li>Communication records (calls, emails and form submissions relating to your enquiry or contract).</li>
      <li>Technical data from website visitors (see <a href="/cookies-policy/">Cookies Policy</a>).</li>
    </ul>

    <h2>Lawful bases for processing</h2>
    <table style="width:100%;border-collapse:collapse;margin:1rem 0;font-size:0.95rem">
      <thead>
        <tr style="border-bottom:2px solid var(--outline-soft)">
          <th style="text-align:left;padding:0.5rem 0.75rem 0.5rem 0">Purpose</th>
          <th style="text-align:left;padding:0.5rem 0">Lawful basis</th>
        </tr>
      </thead>
      <tbody>
        <tr style="border-bottom:1px solid var(--outline-soft)"><td style="padding:0.5rem 0.75rem 0.5rem 0">Responding to quote and repair enquiries</td><td style="padding:0.5rem 0">Legitimate interests / pre-contract steps</td></tr>
        <tr style="border-bottom:1px solid var(--outline-soft)"><td style="padding:0.5rem 0.75rem 0.5rem 0">Delivering agreed fencing work</td><td style="padding:0.5rem 0">Contract</td></tr>
        <tr style="border-bottom:1px solid var(--outline-soft)"><td style="padding:0.5rem 0.75rem 0.5rem 0">Invoicing and tax records</td><td style="padding:0.5rem 0">Legal obligation / legitimate interests</td></tr>
        <tr style="border-bottom:1px solid var(--outline-soft)"><td style="padding:0.5rem 0.75rem 0.5rem 0">Website security and analytics cookies</td><td style="padding:0.5rem 0">Consent or legitimate interests (as applicable)</td></tr>
        <tr><td style="padding:0.5rem 0.75rem 0.5rem 0">Following up on an enquiry you submitted</td><td style="padding:0.5rem 0">Legitimate interests</td></tr>
      </tbody>
    </table>

    <h2>Data processors</h2>
    <p>We use trusted third parties who process data on our behalf, including:</p>
    <ul>
      <li><strong>Tally.so</strong> — online quote form hosting and submission delivery.</li>
      <li><strong>Google</strong> — Maps embed, fonts and Business Profile links.</li>
      <li><strong>Website hosting provider</strong> — server logs and site delivery.</li>
    </ul>
    <p>We require processors to protect data appropriately and only process it according to our instructions where applicable.</p>

    <h2>International transfers</h2>
    <p>Some providers may store or process data outside the UK. Where this occurs, we rely on appropriate safeguards such as UK adequacy regulations or standard contractual clauses, consistent with UK GDPR requirements.</p>

    <h2>Retention schedule</h2>
    <ul>
      <li>Enquiries that do not proceed to contract — up to 12 months.</li>
      <li>Customer and contract records — up to 6 years after the tax year of the job (standard UK business record-keeping).</li>
      <li>Cookie and analytics data — as described in the <a href="/cookies-policy/">Cookies Policy</a>.</li>
    </ul>

    <h2>Your GDPR rights</h2>
    <p>You have the right to:</p>
    <ul>
      <li><strong>Access</strong> — request a copy of personal data we hold about you.</li>
      <li><strong>Rectification</strong> — ask us to correct inaccurate data.</li>
      <li><strong>Erasure</strong> — ask us to delete data where there is no compelling reason to retain it.</li>
      <li><strong>Restrict processing</strong> — ask us to limit how we use your data in certain circumstances.</li>
      <li><strong>Object</strong> — object to processing based on legitimate interests.</li>
      <li><strong>Data portability</strong> — receive certain data in a structured, machine-readable format where processing is based on consent or contract and carried out automatically.</li>
      <li><strong>Withdraw consent</strong> — where processing relies on consent (for example, non-essential cookies), without affecting prior lawful processing.</li>
    </ul>
    <p>Submit requests to <a href="mailto:info@fencingcompanyhalifax.co.uk">info@fencingcompanyhalifax.co.uk</a>. We may need to verify your identity. We aim to respond within one month.</p>

    <h2>Automated decision-making</h2>
    <p>We do not use automated decision-making or profiling that produces legal or similarly significant effects on you.</p>

    <h2>Children's data</h2>
    <p>Our services are intended for property owners and adults arranging fencing work. We do not knowingly collect data from children under 16.</p>

    <h2>Complaints to the ICO</h2>
    <p>If you are unhappy with how we handle your data, contact us first. You may also complain to the Information Commissioner's Office:</p>
    <ul>
      <li>Website: <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noopener noreferrer">ico.org.uk/make-a-complaint</a></li>
      <li>Telephone: 0303 123 1113</li>
    </ul>

    <h2>Data protection contact</h2>
    <p>For any GDPR-related enquiry: <a href="mailto:info@fencingcompanyhalifax.co.uk">info@fencingcompanyhalifax.co.uk</a> or write to the address above.</p>`,
  },
  cookies: {
    title: "Cookies Policy | Fencing Company Halifax",
    description: "Cookies used on fencingcompanyhalifax.co.uk — including Tally quote forms, Google Fonts and Maps.",
    h1: "Cookies Policy",
    eyebrow: "Cookies & tracking",
    body: `<p class="legal-updated">Last updated: 13 July 2026</p>
    <p>This Cookies Policy explains how <strong>Fencing Company Halifax</strong> uses cookies and similar technologies on <a href="https://fencingcompanyhalifax.co.uk/">fencingcompanyhalifax.co.uk</a>.</p>

    <h2>What are cookies?</h2>
    <p>Cookies are small text files stored on your device when you visit a website. They help sites function, remember preferences, or understand how visitors use pages. Similar technologies include local storage and pixels.</p>

    <h2>How we use cookies</h2>
    <p>We use cookies in these broad categories:</p>

    <h3>Strictly necessary</h3>
    <p>These cookies are required for the site to work. They may include session or security cookies from our hosting provider. They do not require consent under UK PECR rules because the site cannot function properly without them.</p>

    <h3>Functional — quote form (Tally.so)</h3>
    <p>Our free quote form is embedded from Tally.so. When you load a page with the form, Tally may set cookies to:</p>
    <ul>
      <li>Deliver and secure the form.</li>
      <li>Support dynamic form height and embed functionality.</li>
      <li>Record the <code>source=Halifax</code> parameter so we know which site the enquiry came from.</li>
    </ul>
    <p>Tally's privacy information is available at <a href="https://tally.so/help/privacy-policy" target="_blank" rel="noopener noreferrer">tally.so/help/privacy-policy</a>. Data you submit through the form is handled as described in our <a href="/privacy-policy/">Privacy Policy</a>.</p>

    <h3>Third-party content — Google</h3>
    <p>We use:</p>
    <ul>
      <li><strong>Google Fonts</strong> — to display typography. Google may log IP address and referrer data when fonts are loaded.</li>
      <li><strong>Google Maps embed</strong> — on the contact page. Google may set cookies when you interact with the map.</li>
    </ul>
    <p>See Google's privacy policy at <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">policies.google.com/privacy</a>.</p>

    <h3>Analytics</h3>
    <p>We may use privacy-focused or standard analytics tools to understand page visits and improve the site. If non-essential analytics cookies are enabled, we will describe them here and request consent where required. At present, we do not run separate advertising or remarketing cookies on this site.</p>

    <h2>Cookie list</h2>
    <p>Because some cookies are set by third-party embeds, exact names can change when providers update their services. The following reflects typical cookies on this site:</p>
    <table style="width:100%;border-collapse:collapse;margin:1rem 0;font-size:0.9rem">
      <thead>
        <tr style="border-bottom:2px solid var(--outline-soft)">
          <th style="text-align:left;padding:0.5rem 0.75rem 0.5rem 0">Provider</th>
          <th style="text-align:left;padding:0.5rem 0">Purpose</th>
          <th style="text-align:left;padding:0.5rem 0">Type</th>
        </tr>
      </thead>
      <tbody>
        <tr style="border-bottom:1px solid var(--outline-soft)"><td style="padding:0.5rem 0.75rem 0.5rem 0">Hosting / site</td><td style="padding:0.5rem 0">Security and delivery</td><td style="padding:0.5rem 0">Strictly necessary</td></tr>
        <tr style="border-bottom:1px solid var(--outline-soft)"><td style="padding:0.5rem 0.75rem 0.5rem 0">Tally.so</td><td style="padding:0.5rem 0">Quote form embed</td><td style="padding:0.5rem 0">Functional</td></tr>
        <tr style="border-bottom:1px solid var(--outline-soft)"><td style="padding:0.5rem 0.75rem 0.5rem 0">Google Fonts</td><td style="padding:0.5rem 0">Typography</td><td style="padding:0.5rem 0">Third-party</td></tr>
        <tr><td style="padding:0.5rem 0.75rem 0.5rem 0">Google Maps</td><td style="padding:0.5rem 0">Map embed on contact page</td><td style="padding:0.5rem 0">Third-party</td></tr>
      </tbody>
    </table>

    <h2>Managing cookies</h2>
    <p>You can control cookies through your browser settings — most browsers let you block or delete cookies. Blocking all cookies may prevent the quote form or map from working correctly.</p>
    <p>Browser guidance:</p>
    <ul>
      <li><a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer">Google Chrome</a></li>
      <li><a href="https://support.mozilla.org/en-US/kb/enhanced-tracking-protection-firefox-desktop" target="_blank" rel="noopener noreferrer">Mozilla Firefox</a></li>
      <li><a href="https://support.apple.com/en-gb/guide/safari/sfri11471/mac" target="_blank" rel="noopener noreferrer">Safari</a></li>
      <li><a href="https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" target="_blank" rel="noopener noreferrer">Microsoft Edge</a></li>
    </ul>

    <h2>Updates</h2>
    <p>We review this policy when we change website features or third-party services. Check the "Last updated" date above. Related documents: <a href="/privacy-policy/">Privacy Policy</a> and <a href="/gdpr-policy/">GDPR Policy</a>.</p>

    <h2>Contact</h2>
    <p>Questions about cookies: <a href="mailto:info@fencingcompanyhalifax.co.uk">info@fencingcompanyhalifax.co.uk</a> or <a href="tel:+441422747051">01422 747051</a>.</p>`,
  },
};
