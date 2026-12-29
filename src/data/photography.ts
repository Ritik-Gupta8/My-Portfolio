export type Photo = {
  file: string;
  width: number;
  height: number;
  caption: string;
  alt: string;
  category: "Uttarakhand" | "Assam" | "Delhi" | "Evenings";
  location: string;
  date: string;
  time?: string;
  story: string;
  panorama?: boolean;
};

// The shared Assam photos have no camera timestamp. Ritik supplied the trip year
// and the year for the Delhi flowers.
export const photos: Photo[] = [
  {
    file: "snow-ridge",
    panorama: true,
    width: 1920,
    height: 864,
    category: "Uttarakhand",
    caption: "A break in the clouds",
    location: "Kedarnath route · Uttarakhand",
    date: "19 Jun 2026",
    time: "3:48 pm",
    alt: "Snow-covered peaks appear through a narrow gap in the clouds above a dark hillside.",
    story:
      "I could see a narrow strip of rock and snow between the clouds. I left the wire in the corner. It takes me straight back to the trail below.",
  },
  {
    file: "first-light",
    width: 1920,
    height: 874,
    category: "Uttarakhand",
    caption: "Light in the valley",
    location: "Mandakini valley · Kedarnath route",
    date: "21 Jun 2026",
    time: "9:12 am",
    alt: "Morning light cuts across a steep green valley, with a river below and snow on the distant ridge.",
    story:
      "At first I could only see the bright strip of sky. Then I noticed the Mandakini at the bottom of the frame, following almost the same curve between the hills.",
  },
  {
    file: "blue-house",
    width: 1920,
    height: 864,
    category: "Uttarakhand",
    caption: "The blue house",
    location: "Kedarnath route · Uttarakhand",
    date: "18 Jun 2026",
    time: "2:43 pm",
    alt: "A bright blue house stands out among buildings climbing a dark hillside above a river.",
    story:
      "This was the middle of the afternoon. With the hills in shadow, one blue house stood out across the valley. It’s still the first place my eye goes.",
  },
  {
    file: "crossing-lines",
    panorama: true,
    width: 1920,
    height: 864,
    category: "Uttarakhand",
    caption: "Between the wires",
    location: "Rishikesh route · Uttarakhand",
    date: "22 Jun 2026",
    time: "6:56 pm",
    alt: "Power lines cross a narrow band of orange light between two hills at dusk.",
    story:
      "There’s a sliver of orange between the hills, just below the wires. I like the way every line in the picture seems to point to it.",
  },
  {
    file: "waterfall",
    width: 1200,
    height: 1600,
    category: "Assam",
    caption: "A figure in the spray",
    location: "Harangajao · Assam",
    date: "2025",
    alt: "A waterfall drops over dark rock into a green pool, with a tiny figure on a ledge to the right.",
    story:
      "Look to the right of the falling water. That tiny figure on the rock gives a much better sense of the height of the falls than I could get from the trees.",
  },
  {
    file: "riverbed",
    width: 576,
    height: 1280,
    category: "Assam",
    caption: "Where the water slows",
    location: "Assam · River valley",
    date: "2025",
    alt: "A shallow river breaks into white ripples around boulders before collecting in a deep green pool.",
    story:
      "I kept the frame upright to follow the river from the bend in the distance, through the rocks and into the still green water just below me.",
  },
  {
    file: "hills",
    panorama: true,
    width: 1600,
    height: 720,
    category: "Assam",
    caption: "Beyond the palms",
    location: "Guwahati trip · Assam",
    date: "2025",
    alt: "Dark palm leaves frame layers of blue hills beneath bright clouds.",
    story:
      "The leaves nearest me are sharp enough to count. Further back, each ridge loses a little colour until the last one almost disappears into the sky.",
  },
  {
    file: "hibiscus-beetle",
    width: 1152,
    height: 2496,
    category: "Delhi",
    caption: "On the edge of a petal",
    location: "Delhi · Park walk",
    date: "2024",
    alt: "A black and amber beetle clings to the folds of a bright red hibiscus.",
    story:
      "I had the red flower in the middle of the frame. Then I noticed how the beetle had hooked one foot over a fold in the petal. That tiny grip became the whole photograph.",
  },
  {
    file: "white-blossom",
    width: 1152,
    height: 2561,
    category: "Delhi",
    caption: "Almost white",
    location: "Delhi · Park walk",
    date: "2024",
    time: "6:52 pm",
    alt: "A cluster of pale, ruffled flowers with a faint lilac tint against dark green leaves.",
    story:
      "From a few steps away the flowers looked white. Up close, I could see a hint of lilac in the folds, especially where one petal shaded the next.",
  },
  {
    file: "golden-cluster",
    width: 1152,
    height: 2561,
    category: "Delhi",
    caption: "A little ring of gold",
    location: "Delhi · Park walk",
    date: "2024",
    time: "6:36 pm",
    alt: "Close-up of tiny yellow flowers with orange centres forming a ring above textured leaves.",
    story:
      "What looked like one small yellow flower was a circle of tiny blooms. I moved closer until I could see the orange centres and the buds still tucked inside the ring.",
  },
  {
    file: "petal-edges",
    width: 1152,
    height: 2561,
    category: "Delhi",
    caption: "A rim of yellow",
    location: "Delhi · Park walk",
    date: "2024",
    time: "6:48:21 pm",
    alt: "A pink flower with yellow-tipped petals stands beside a round seed head in the grass.",
    story:
      "The yellow tips caught my eye first. A little higher in the grass was a flower that had already lost its petals. I wanted both in the picture.",
  },
  {
    file: "river-at-dusk",
    width: 1920,
    height: 864,
    category: "Evenings",
    caption: "At the landing",
    location: "Guwahati · Assam",
    date: "30 Sep 2025",
    time: "5:05 pm",
    alt: "A moored boat and a distant bridge frame a low orange sun reflected on the river.",
    story:
      "I was watching the sun slip behind the bridge when I noticed the boat. Its orange cabin picked up the colour of the sky, so I left it in the corner of the frame.",
  },
  {
    file: "river-sunset",
    width: 1920,
    height: 864,
    category: "Evenings",
    caption: "The last bend",
    location: "Village riverside",
    date: "24 Sep 2026",
    time: "5:52 pm",
    alt: "A low sun over a dark tree line and a pale ribbon of water curving away to the right.",
    story:
      "The trees had already gone dark by the time I took this. On the right, there was just enough light left on the water to trace the river around the bend.",
  },
  {
    file: "prem-mandir",
    width: 1920,
    height: 1440,
    panorama: true,
    category: "Evenings",
    caption: "A picture inside a picture",
    location: "Prem Mandir · Vrindavan",
    date: "16 Dec 2024",
    time: "5:55 pm",
    alt: "Prem Mandir lit in gold and pink above a crowd, with the same temple visible on a raised phone.",
    story:
      "In the crowd at Prem Mandir, someone held up a phone just as I was taking this photograph. Down at the bottom of my frame is their smaller, brighter version of the same temple.",
  },
];
