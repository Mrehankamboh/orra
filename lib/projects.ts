export type Chapter = {
  title: string;
  body: string;
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  year: string;
  image: string;
  alt: string;
  aspect: string;
  sizes: string;
  role: string;
  summary: string;
  tags: readonly string[];
  line: string;
  lead: string;
  chapters: readonly Chapter[];
};

export const projects: readonly Project[] = [
  {
    slug: "nova-studio",
    title: "Nova Studio",
    category: "Web Design",
    year: "2026",
    image: "/work/nova-studio.jpg",
    alt: "A dark crystalline portal glowing cyan on a rocky landscape",
    aspect: "aspect-[16/9]",
    sizes: "100vw",
    role: "Product, web, motion",
    tags: ["Web Design", "Development", "Animation"],
    line: "A next-gen creative platform for digital innovators.",
    summary: "A next-gen creative platform for digital innovators.",
    lead: "Nova builds the room where studios review, hand off, and ship visual work. The public site had turned into a list of features. We replaced that list with one object: a crystalline portal on rock, lit only at the edge, so the product is felt before it is explained.",
    chapters: [
      {
        title: "The brief",
        body: "Nova came to ORRA with a product that was already strong in use and unfinished in public. Boards, reviews, and handoff lived inside the tool. Outside, the site read like a catalogue: a grid of promises, a row of logos, and a headline that could have belonged to any platform. The founders wanted a presence with the same temperature as the work their customers make. Dark, precise, a little unreal. A full product redesign was out of scope. What had to land together was the public site, a short launch film, and a system the team could extend without inventing a second brand every quarter.",
      },
      {
        title: "One object",
        body: "The first studies were interfaces, and every one of them looked like software. We stopped drawing screens and started looking for a threshold. The form that held was a black crystal cut by a triangular opening, set on a ridge of rock, with a faint ring in the sky. You do not tour features. You approach a door. The rocks keep the scene physical, so the green light reads as a material rather than a glow pasted onto a photograph. Floating stone around the portal gives the still a sense of weight and weather. Type was pushed to the side and kept small, so the object could do the talking the old feature grid had been failing at.",
      },
      {
        title: "How the site is built",
        body: "The site is a short sequence, not a long scroll of modules. The portal holds the first view. A line of copy sits beside it. Pages for the product, the practice, and a note from the studio follow the same rule: one image, one sentence, then the detail if you ask for it. Motion is limited to the light traveling the crystal edge and the arrival of the headline. We did not add a particle field, a custom cursor, or a second accent. The palette is near-black and a single green. That restraint is the system. Nova can add a page later and it will still belong, because there is almost nothing to get wrong.",
      },
      {
        title: "What changed",
        body: "After launch, visitors described the portal before they described the feature set. That was the point. The team stopped opening every conversation with a tour and started opening it with the object. The same still now leads the site, the launch film, and the social frames. Inside the company, new marketing no longer begins with a blank page. It begins inside the frame we left them: the crystal, the rock, the green edge, and type that knows when to stay quiet. The product did not change. The way people meet it did.",
      },
    ],
  },
  {
    slug: "zenith-labs",
    title: "Zenith Labs",
    category: "Web Design",
    year: "2026",
    image: "/work/zenith-labs.jpg",
    alt: "A dark mountain ridge with a glowing green portal",
    aspect: "aspect-[16/9]",
    sizes: "(min-width: 768px) 33vw, 100vw",
    role: "Web design",
    tags: ["Web Design"],
    line: "AI-powered productivity tool.",
    summary: "AI-powered productivity tool.",
    lead: "Zenith is an AI tool for getting through a day of work. The product was capable. The marketing looked like every other tool in the category. We gave it a single image: a doorway of green light on a dark ridge, and built the site as the walk toward that door.",
    chapters: [
      {
        title: "The brief",
        body: "Zenith Labs had a working product and a site that explained it the way the rest of the market does. Soft gradients, floating panels, a checklist of what the model can do. None of it said why a person would trust the tool with a morning. The founders asked for a page that felt like an opening rather than a dashboard. They also asked us not to invent a mascot, a metaphor about magic, or a wall of prompts. The tool is serious. The site had to be serious without becoming cold. One idea was allowed to carry the launch.",
      },
      {
        title: "The ridge",
        body: "We placed a tall rectangle of green light on a black mountain and left the rest of the frame almost empty. The doorway is the product. You are not shown a crowded interface. You are shown the way through. The ridge gives the light a place to stand, so it does not float as a graphic. Mist sits low. The peak is sharp. Nothing in the still is decorative for its own sake. In the first reviews the team kept asking to add UI into the sky. We took it back out. The moment the panels returned, Zenith looked like everyone else again.",
      },
      {
        title: "The page",
        body: "The public page is short on purpose. The still, the line, and a path into the product. Below that, three notes: what the tool holds, who it is for, and how a day with it actually starts. We designed the first-run screens to echo the doorway. A dark field, one green threshold, tasks appearing only after you step through. Marketing and product finally share a picture. There is no second illustration style for the blog, no stock photography of laptops, no alternate green. If a later page needs an image, it is this mountain, cropped, or it is type.",
      },
      {
        title: "After launch",
        body: "The team retired the feature grid. Sales calls now open on the ridge, then move into the product, which is the order a person actually meets Zenith. The doorway became the icon, the empty state, and the social still, so the brand no longer depends on a wordmark doing all the work. Internally, the picture also settled an argument about tone. Zenith is not playful software and it is not a dark-mode clone of a productivity suite. It is a threshold. The site’s job is to make that obvious in one glance, then get out of the way.",
      },
    ],
  },
  {
    slug: "echoify",
    title: "Echoify",
    category: "Branding",
    year: "2025",
    image: "/work/echoify.jpg",
    alt: "Flowing neon green ribbons on a black field",
    aspect: "aspect-[16/9]",
    sizes: "(min-width: 768px) 33vw, 100vw",
    role: "Brand, identity",
    tags: ["Branding"],
    line: "Music meets technology.",
    summary: "Music meets technology.",
    lead: "Echoify is a listening product whose brand is not a letter. It is a ribbon of green light. We built the identity so a cover, a site, and a lock screen all read as the same sound made visible.",
    chapters: [
      {
        title: "The brief",
        body: "The founders had a name, a prototype, and no mark that could live in more than one place. A wordmark worked on a deck and fell apart on a small cover. An icon of headphones was already owned by the category. They asked ORRA for an identity that could move, because the product is sound, and a still logo kept making it feel like a utility. The brand also had to survive engineering. Whatever we drew had to be drawable again by a small team, in a player, on a site, and on a poster, without a new illustration every time.",
      },
      {
        title: "The ribbon",
        body: "We dropped the word as the hero and drew a single ribbon of green light on black. It folds the way a phrase folds. Thick where the sound is close, thin where it trails off. The mark is not a symbol you memorize. It is a behavior you recognize. Full-bleed, it is the campaign. Reduced to a hairline, it is the progress of a track. We cut a set of stills for covers and a short loop for the launch film, all from the same motion so a frame taken at random still belongs to Echoify. No second color was introduced. Black and that green are the entire palette.",
      },
      {
        title: "Rules",
        body: "Type is a plain sans and it never sits on top of the brightest part of the wave. The name appears once, small, and then the ribbon takes over. We wrote the rules the product team actually needed: when the ribbon is allowed to fill the frame, when it must collapse to a line, and when it is absent so the music can be the only thing on screen. Those rules are short. A long brand book would have been ignored. What shipped was a page of decisions and a folder of stills and loops the engineers could drop in without asking what the brand ‘feels like’.",
      },
      {
        title: "In the world",
        body: "Covers, the site, and the first film now read as one object. People screenshot the wave, which is the mark doing its job without a logo lockup. Inside the player the same light runs under the track, quieter than the campaign and clearly the same material. Echoify no longer has to explain that music and software are meeting. You can see the meeting. The name is still there when it needs to be read. It is no longer the only thing the brand has.",
      },
    ],
  },
  {
    slug: "vertex-agency",
    title: "Vertex Agency",
    category: "Development",
    year: "2025",
    image: "/work/vertex-agency.jpg",
    alt: "A glass building at night lit from within by green light",
    aspect: "aspect-[16/9]",
    sizes: "(min-width: 768px) 33vw, 100vw",
    role: "Development, site",
    tags: ["Development"],
    line: "Digital agency for the future.",
    summary: "Digital agency for the future.",
    lead: "Vertex is a development studio. They were tired of agency sites made of mockups. We built them a presence that looks like a place: a glass building at night, a green light on inside, and pages engineered to stay fast.",
    chapters: [
      {
        title: "The brief",
        body: "Vertex ships other people’s products and had never shipped a site they were proud to send. The old one was a template with a few case thumbnails and a contact form that felt borrowed. They asked for two things that usually fight each other. They wanted the studio to feel like a practice with a point of view, and they wanted the site itself to be proof of how they build: stable, quick, and free of decoration that costs a second of load. No custom cursor. No page transition that hides a slow render. If a detail did not help a visitor decide, it did not ship.",
      },
      {
        title: "A building, not a collage",
        body: "We stopped collecting screenshots of client work and made one picture of the studio as a place. A glass building at night, trees in front, green light in the rooms. The trees keep it from reading as a logo render. The light in the windows is the only accent, and it is the same green the interface uses for a link, a number, and the edge of a button. Case notes sit in that night palette. There is no alternate ‘bright’ marketing theme. Vertex looks like Vertex on the homepage and three pages later.",
      },
      {
        title: "The build",
        body: "The site is a straight development job. Predictable type, a stable grid, images with known sizes, and pages that do not shift when they load. Services are a short list, not a maze. A case opens with the picture, the year, the role, and the story, then a link to the next one. We wrote the components so Vertex’s own engineers can add a project without touching layout. Motion is limited to a fade on the image and a color change on a link. The engineering is the point of the studio, so the site had to feel engineered. Anything that jittered was removed.",
      },
      {
        title: "Handoff",
        body: "Vertex runs the site now. We left a small system rather than a dependency: the green, the type, the way a case opens, and a checklist for a new project image. New work drops in without a redesign. The building remains the face of the studio, which means they no longer need a fresh campaign still every time a client launches. The page does what they asked. It looks like the work they ship, and it behaves like work they would be willing to put their name on.",
      },
    ],
  },
  {
    slug: "atrium",
    title: "Atrium",
    category: "Spatial identity",
    year: "2026",
    image: "/work/atrium.jpg",
    alt: "A dark stone atrium cut by a vertical line of green light",
    aspect: "aspect-[16/10] md:aspect-[16/8]",
    sizes: "100vw",
    role: "Identity, spatial direction",
    tags: ["Spatial", "Identity", "Light"],
    line: "A line of light through stone.",
    summary:
      "A public atrium given a single line of light, so the room reads before the signage does.",
    lead: "A public atrium was about to be signed like a building that did not trust its own architecture. We set the identity on one vertical cut of green light, and let the stone, the type, and the wayfinding follow that line.",
    chapters: [
      {
        title: "The room",
        body: "The client had a volume of dark stone, a tall court, and a wayfinding scheme that wanted to cover it in arrows. Visitors were getting lost, and the proposed fix was more signs. ORRA was asked to give the atrium an identity that could also be a route. The constraint was physical. We could not repaint the stone, and we could not hang a luminous ceiling. What we could do was cut one line of light through the volume and make every other decision obey it. The mark, the type, and the names of the rooms all had to be able to live on that line or step aside.",
      },
      {
        title: "The line",
        body: "The identity is a vertical cut of green. In the room it is a real slit of light. On a page it is the same proportion, the same color, and nothing else competing. Type sits beside the line rather than across it. Room names are short. We removed the arrows that pointed at things the light was already pointing at. A person walking in reads the court before they read a sign, which is the correct order. The palette stays limited on purpose: stone, near-black, and that single green. A second accent would have turned the line back into decoration.",
      },
      {
        title: "Finding the rooms",
        body: "Wayfinding follows the cut. At each landing the line breaks, and the break is the name of the room. There is no map on the wall. People who need a list can find one at the desk. Everyone else follows the light, which is calmer than a diagram and harder to ignore. We tested the route with the building team by walking it without the temporary paper signs. Where someone hesitated, the line was extended. Where someone stopped to read, the type was shortened. The system was tuned in the room, not in a slide.",
      },
      {
        title: "What remains",
        body: "The atrium now has an identity that is also a path. Printed matter, the site, and the stone all use the same cut, so a poster and a corridor are obviously the same place. Staff stopped asking for more signs. The light does the work a map was going to do, and it does it without covering the architecture it was hired to serve. Visitors find the rooms by the line. That was the brief, and it is what the building does now.",
      },
    ],
  },
  {
    slug: "halden",
    title: "Halden",
    category: "Digital experience",
    year: "2025",
    image: "/work/halden.jpg",
    alt: "A polished metal disc beside thin black stone arches",
    aspect: "aspect-[4/5] md:aspect-[4/5]",
    sizes: "(min-width: 768px) 58vw, 100vw",
    role: "Experience, interface",
    tags: ["Experience", "Interface", "Material"],
    line: "Materials, held as objects.",
    summary:
      "A digital room for a materials house, built as a sequence of objects rather than a catalogue.",
    lead: "Halden is a materials house. They asked for a site that felt handled, not scrolled. Each metal and each stone is held as an object, with the space around it left intact.",
    chapters: [
      {
        title: "The brief",
        body: "Halden’s previous site was a catalogue. Filters, swatches, a grid that made bronze and limestone the same size. The material was the company, and the grid was flattening it. They asked ORRA for a digital room where a visitor could spend time with one surface before being offered the next. Sales still needed a way to specify a finish. That requirement could not turn the page back into a spreadsheet. The tone had to stay close to the workshop: heavy, exact, and a little slow.",
      },
      {
        title: "Objects, not swatches",
        body: "Each material is staged as a still object. A polished disc. A run of thin black arches. The space between them is part of the picture, because Halden sells the gap as much as the metal. We refused the hover-zoom that most material libraries use. It makes everything feel like a sample you are about to discard. Instead the frame holds. You look. Then you move to the next object, and the page gives you the time to arrive. Copy is a few lines under the still: what it is, where it has been used, how it behaves in light. No paragraph competes with the surface.",
      },
      {
        title: "Pace",
        body: "We paced the pages so the disc and the arches stay in frame on a laptop and on a phone. The interface steps aside. Navigation is a thin index, not a menu of categories shouting for attention. Specification lives one step deeper, for the person who already knows they want the material and now needs the numbers. That split matters. A designer browsing and an architect specifying are not in the same moment, and the old site had forced them into one. Motion is a fade between objects. Nothing slides, because a slide makes a material feel like a card.",
      },
      {
        title: "In use",
        body: "Halden now sends the site before they send a sample box, and the conversation starts further along. Clients arrive having already spent time with a surface, so the meeting is about where it goes, not what it is. The team adds a new material by photographing it the same way and writing the same short note. The room does not need to be redesigned to admit one more object. That was the practical test, and it holds.",
      },
    ],
  },
  {
    slug: "northline",
    title: "Northline",
    category: "Web platform",
    year: "2025",
    image: "/work/northline.jpg",
    alt: "A narrow gallery of black arches receding into green light",
    aspect: "aspect-[4/5] md:aspect-[4/5]",
    sizes: "(min-width: 768px) 40vw, 100vw",
    role: "Platform, design system",
    tags: ["Platform", "Web", "System"],
    line: "A gallery that narrows to the work.",
    summary:
      "A platform for a northern practice, structured like a gallery that narrows toward the work.",
    lead: "Northline needed one place for projects, notes, and a quiet client area. We built it as a gallery of arches: each bay is a section, and the light at the end of the run is the current work.",
    chapters: [
      {
        title: "The brief",
        body: "Northline is a northern practice with work scattered across a portfolio PDF, a notes document, and a client folder nobody could find. They wanted one platform. They did not want a social product, a feed, or a dashboard that felt like operations software. Partners had to publish a project without a developer. Clients had to reach their own material without seeing anyone else’s. The public face still had to feel like the practice: narrow, sequenced, and more interested in the work than in the interface around it.",
      },
      {
        title: "The gallery",
        body: "The layout is a run of black arches narrowing toward a green light. Each bay is a section. Projects, notes, and the client door are not tabs shouting in a header. They are rooms you walk. The light at the end is always the current work, so the homepage does not need a ‘featured’ badge to explain itself. Inside a bay the type is strict and the spacing does not vary. A new project is another arch, not a new layout. That sameness is the point. The practice should be recognizable in the tenth project as clearly as in the first.",
      },
      {
        title: "The system",
        body: "We set type, measure, and image rules tight enough that a partner can add work and the page keeps its line. There is one column for a note, one frame for a still, one place for the year and the role. Motion is limited to the reveal of a bay. The client area sits behind the last arch. It is visually continuous with the public site and operationally separate, so a visitor never wonders if they have wandered into someone else’s files. We tested the publishing path with the people who would actually use it, and removed every field they skipped.",
      },
      {
        title: "What it replaced",
        body: "The PDF, the stray notes document, and the shared folder are gone. Northline publishes in the gallery, and clients read there. The platform did not become a second product the practice has to feed. It became the shape of the practice online: a narrowing run of rooms, a light at the end, and enough structure that the next project does not break the last one. That is what they asked for, and it is what the site now is.",
      },
    ],
  },
  {
    slug: "vale",
    title: "Vale",
    category: "Motion study",
    year: "2024",
    image: "/work/vale.jpg",
    alt: "A long dark corridor with a hairline of green light",
    aspect: "aspect-[16/10] md:aspect-[21/9]",
    sizes: "100vw",
    role: "Motion, title sequence",
    tags: ["Motion", "Film", "Title"],
    line: "A corridor that becomes a title.",
    summary:
      "A motion study down a long corridor, where a hairline of light does the work of a title.",
    lead: "Vale is a short film of a corridor. A hairline of green light travels with the camera and becomes the wordmark at the end of the shot. The corridor is the layout. The light is the logo arriving.",
    chapters: [
      {
        title: "The brief",
        body: "Vale needed a title, not a title sequence in the usual sense. The piece is a walk down a long dark corridor, and a conventional card of type at the front would have broken the shot. They asked if the name could arrive out of the film instead of being laid on top of it. There would be no lower thirds, no second graphic language, and no music sting designed to excuse a logo. The only instrument we were given was a line of light the camera was already following.",
      },
      {
        title: "The walk",
        body: "We cut the sequence to the pace of a person walking, not to the pace of a brand film. The green line stays a hairline for most of the corridor. It does not pulse, and it does not widen to show off. At the end of the shot it settles into the letters of the name, using the same weight as the line so the word feels like a destination the light reached, not a title that was faded up. The corridor walls do the rest of the composition. There is nothing else in the frame to design, which is why the timing had to be exact.",
      },
      {
        title: "What was left out",
        body: "Every extra was tried and removed. A subtitle. A hold on the wordmark. A reverse shot. Each one made the ending feel like advertising and the walk feel like a preamble. The finished study is the corridor, the line, and the name appearing when the walk is over. Sound is the room itself. We did not score it. The piece is short enough to be watched again, which matters, because the title only reads clearly the second time, once you know the line is going somewhere.",
      },
      {
        title: "Where it lives",
        body: "Vale uses the study as the opening of the film and as the still that represents it everywhere else. The poster is a frame from the corridor, not a redesigned key art. The site uses the same frame. One image system, because the film already had one. The lesson of the project is small and strict: if the picture is strong enough, the title can be a consequence of the picture. It does not need its own world.",
      },
    ],
  },
];

export const showcaseSlugs = [
  "nova-studio",
  "zenith-labs",
  "echoify",
  "vertex-agency",
] as const;

export const showcaseProjects = showcaseSlugs.map((slug) => {
  const project = projects.find((item) => item.slug === slug);
  if (!project) throw new Error(`Missing showcase project: ${slug}`);
  return project;
});

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
