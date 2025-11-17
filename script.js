// Story data for each stop
const stories = {
    a: {
        1: {
            title: "The First Brushstroke",
            text: "In a small studio overlooking the city, Maria picked up her brush for the first time in months. The canvas was blank, but her mind was full of colors. As the paint touched the surface, she felt something unlock—a door to a world she thought she'd lost.",
            emoji: "🎨"
        },
        2: {
            title: "Street Art Dreams",
            text: "Jake spent his nights painting murals on forgotten walls. Each stroke was a message, each color a feeling. Tonight, he painted a phoenix rising—a symbol of hope for anyone who passed by in the morning.",
            emoji: "🖼️"
        },
        3: {
            title: "Gallery Opening",
            text: "The gallery was packed, but Sarah only saw one person—her grandmother, tears in her eyes, standing before the portrait Sarah had painted of her. Three generations of artists, one moment of recognition.",
            emoji: "🖼️"
        },
        4: {
            title: "The Sculptor's Hands",
            text: "David's hands moved with precision, carving life from stone. Each chip revealed something new—a curve, a line, a story. The marble was becoming a dancer, frozen mid-leap, eternal and beautiful.",
            emoji: "🗿"
        },
        5: {
            title: "Digital Canvas",
            text: "Luna's tablet glowed in the dark room. With each swipe, a new world emerged—fantasy landscapes, impossible creatures, dreams made visible. Art had evolved, but the feeling remained the same.",
            emoji: "💻"
        }
    },
    f: {
        1: {
            title: "Grandma's Kitchen",
            text: "The smell of fresh bread filled the air. Elena watched her grandmother knead the dough, hands moving with decades of practice. This recipe had been passed down for generations, each loaf a connection to the past.",
            emoji: "🍞"
        },
        2: {
            title: "Midnight Ramen",
            text: "At 2 AM, the ramen shop was still open. Kenji served his last customer—a tired student—a steaming bowl. Sometimes the best meals aren't about the food, but the moment of peace they provide.",
            emoji: "🍜"
        },
        3: {
            title: "First Date Dinner",
            text: "Alex burned the pasta, but they laughed it off and ordered pizza instead. Years later, they'd recreate that 'disaster' every anniversary, because it was perfect in its imperfection.",
            emoji: "🍕"
        },
        4: {
            title: "Food Truck Dreams",
            text: "Rosa's food truck was her mobile restaurant, her dream on wheels. Every taco was made with love, every customer a friend. Today, someone told her it was the best meal they'd ever had.",
            emoji: "🌮"
        }
    },
    l: {
        1: {
            title: "Coffee Shop Encounter",
            text: "They both reached for the last croissant. Their eyes met, and instead of arguing, they split it. Two strangers, one moment, a lifetime of stories beginning.",
            emoji: "☕"
        },
        2: {
            title: "Letters Across the Ocean",
            text: "Every week, a letter arrived. No emails, no texts—just handwritten words on paper, crossing continents. Distance couldn't diminish what they felt, only make it stronger.",
            emoji: "💌"
        },
        3: {
            title: "The Proposal",
            text: "Under the same tree where they'd had their first picnic, James got down on one knee. The ring was simple, but the moment was everything. 'Yes' was the easiest word she'd ever said.",
            emoji: "💍"
        },
        4: {
            title: "Golden Years",
            text: "Fifty years later, they still held hands. Every morning, they'd sit on the porch, coffee in hand, watching the sunrise. Love wasn't a grand gesture—it was this, every day.",
            emoji: "🌅"
        }
    },
    m: {
        1: {
            title: "First Guitar",
            text: "The guitar was old and scratched, but to Maya, it was perfect. Her fingers found the strings, and suddenly, music flowed. A new voice, a new way to speak without words.",
            emoji: "🎸"
        },
        2: {
            title: "Underground Concert",
            text: "The basement was packed, the air electric. The band played like their lives depended on it, and maybe they did. In that moment, everyone was connected by the same rhythm.",
            emoji: "🎤"
        },
        3: {
            title: "Symphony of Life",
            text: "The conductor raised his baton, and the orchestra came alive. Each instrument told a story, each note a feeling. Music wasn't just sound—it was emotion made audible.",
            emoji: "🎼"
        }
    },
    d: {
        1: {
            title: "Childhood Dreams",
            text: "At eight years old, Emma wanted to be an astronaut. She'd lie in the grass, staring at the stars, imagining herself floating among them. Dreams don't have to come true to matter.",
            emoji: "🚀"
        },
        2: {
            title: "The Writer's Desk",
            text: "The blank page was intimidating, but Sarah began anyway. Word by word, sentence by sentence, a world emerged. Dreams written down become stories, and stories become real.",
            emoji: "📝"
        },
        3: {
            title: "Night Sky Thoughts",
            text: "Lying on the roof, Marcus watched the stars. Each one was a possibility, a path not taken, a dream waiting. The universe was vast, and so were his dreams.",
            emoji: "⭐"
        },
        4: {
            title: "The Journey Begins",
            text: "The ticket was in her hand. One way, destination unknown. Sometimes the biggest dreams start with the smallest step—buying a ticket and trusting the journey.",
            emoji: "✈️"
        },
        5: {
            title: "Dreams Realized",
            text: "Years of work, countless setbacks, but here she was. The bookstore was open, her name on the sign. Dreams don't happen overnight, but they do happen.",
            emoji: "📚"
        }
    }
};

// Map real subway lines to story themes
// A, C, E lines -> Artists (a)
// B, D, F, M lines -> Food (f)
// L line -> Love Stories (l)
// N, Q, R lines -> Music (m)
// 1, 2, 3, 4, 5, 6, 7 lines -> Dreams (d)
const lineToThemeMap = {
    'A': 'a', 'C': 'a', 'E': 'a',
    'B': 'f', 'D': 'f', 'F': 'f', 'M': 'f',
    'L': 'l',
    'N': 'm', 'Q': 'm', 'R': 'm',
    '1': 'd', '2': 'd', '3': 'd', '4': 'd', '5': 'd', '6': 'd', '7': 'd',
    'G': 'a', 'J': 'f', 'Z': 'f', 'S': 'd'
};

const themeNames = {
    a: 'Artists',
    f: 'Food',
    l: 'Love Stories',
    m: 'Music',
    d: 'Dreams'
};

// Store station data with story assignments
const stationStories = new Map();

// Map of iconic locations to their descriptions
const locationDescriptions = {
    // Landmarks
    "Times Square": "The vibrant heart of Manhattan, known for its bright billboards, Broadway theaters, and the iconic New Year's Eve ball drop.",
    "Madison Square Garden": "The world's most famous arena, hosting concerts, sports events, and entertainment shows since 1968.",
    "Union Square Park": "A historic public park and gathering place, surrounded by restaurants, shops, and a famous farmers market.",
    "Grand Central Terminal": "A Beaux-Arts masterpiece and one of the world's most beautiful train stations, opened in 1913.",
    "Metropolitan Museum of Art": "One of the world's largest and finest art museums, housing over 2 million works spanning 5,000 years.",
    "Lincoln Center": "The world's leading performing arts center, home to the Metropolitan Opera, New York Philharmonic, and more.",
    "Columbus Circle": "A major traffic circle and point of interest at the southwest corner of Central Park.",
    "Chinatown": "One of the largest Chinese communities in the Western Hemisphere, known for authentic cuisine and vibrant culture.",
    "Brooklyn Bridge": "An iconic 1883 suspension bridge connecting Manhattan and Brooklyn, a National Historic Landmark.",
    "Wall Street": "The financial capital of the world, home to the New York Stock Exchange and major financial institutions.",
    "Statue of Liberty View": "A view of the iconic symbol of freedom and democracy, gifted by France in 1886.",
    "One World Trade Center": "The tallest building in the Western Hemisphere, built on the site of the original World Trade Center.",
    "Fulton Center": "A modern transportation hub with stunning architecture and a glass oculus.",
    "City Hall": "The seat of New York City government, a beautiful 1812 Federal-style building.",
    "SoHo": "A trendy neighborhood known for its cast-iron architecture, art galleries, and high-end shopping.",
    "Astor Place": "A historic public square named after John Jacob Astor, known for its cultural significance.",
    "Washington Square Park": "A vibrant public park in Greenwich Village, famous for its arch and bohemian atmosphere.",
    "Stonewall Inn": "The birthplace of the modern LGBTQ+ rights movement, a National Historic Landmark.",
    "Flatiron Building": "A distinctive triangular 1902 skyscraper, one of New York's most photographed buildings.",
    "Empire State Building": "An Art Deco masterpiece and iconic 1931 skyscraper, once the world's tallest building.",
    "Macy's Herald Square": "The world's largest department store, a shopping destination since 1902.",
    "Radio City Music Hall": "An Art Deco entertainment venue and home of the famous Rockettes.",
    "American Museum of Natural History": "One of the world's largest natural history museums, with over 34 million specimens.",
    "Museum Mile": "A stretch of Fifth Avenue home to some of the world's finest museums.",
    "Apollo Theater": "A legendary Harlem venue that launched the careers of countless music icons.",
    "City College": "A historic public college known for its beautiful Gothic architecture.",
    "Harlem": "A vibrant neighborhood rich in African American culture, music, and history.",
    "Columbia University Medical Center": "A world-renowned medical research and teaching institution.",
    "Fort Tryon Park": "A scenic park with stunning Hudson River views and the Cloisters museum.",
    "Highbridge Park": "A large park featuring the oldest standing bridge in New York City.",
    "Inwood Hill Park": "The last natural forest in Manhattan, with caves and salt marshes.",
    "Inwood": "A residential neighborhood at Manhattan's northern tip, known for its parks and diverse community.",
    "Marble Hill": "A small neighborhood that was once an island, now connected to the Bronx.",
    "Van Cortlandt Park": "The third-largest park in New York City, with golf courses and hiking trails.",
    "Riverdale": "An affluent residential neighborhood in the Bronx with beautiful homes and parks.",
    "George Washington Bridge": "A double-decked suspension bridge connecting Manhattan and New Jersey.",
    "Audubon Ballroom": "The site where Malcolm X was assassinated, now a memorial and cultural center.",
    "Columbia University": "An Ivy League university known for its academic excellence and beautiful campus.",
    "Cathedral of St. John the Divine": "The world's largest Gothic cathedral, still under construction after 130 years.",
    "Morningside Park": "A scenic park separating Morningside Heights from Harlem.",
    "Museum of the City of New York": "A museum dedicated to preserving and presenting the history of New York City.",
    "Hunter College": "A public college known for its strong programs in the arts and sciences.",
    "Port Authority": "The world's busiest bus terminal, serving millions of commuters daily.",
    "Chelsea": "A trendy neighborhood known for its art galleries, High Line park, and nightlife.",
    "Charging Bull": "The famous Wall Street bronze sculpture symbolizing financial optimism and prosperity.",
    "Rockefeller Center": "A complex of 19 commercial buildings, famous for its ice rink and Christmas tree.",
    "Bryant Park": "A beautiful public park behind the New York Public Library, with seasonal activities.",
    "Koreatown": "A vibrant neighborhood known for authentic Korean restaurants, karaoke bars, and shops.",
    "Chelsea Market": "A popular food hall and shopping destination in a converted factory building.",
    "NYU": "New York University, one of the largest private universities in the United States.",
    "Stone Street": "One of New York's oldest streets, now a pedestrian-only area with restaurants.",
    "Staten Island Ferry": "A free ferry service offering stunning views of the Statue of Liberty and skyline.",
    "Century 21": "A famous discount department store known for designer goods at reduced prices.",
    "9/11 Memorial": "A memorial honoring the victims of the September 11, 2001 attacks.",
    "Central Park": "An 843-acre urban park in the heart of Manhattan, designed by Frederick Law Olmsted.",
    "Carnegie Hall": "One of the world's most prestigious concert venues, opened in 1891.",
    "Sardi's": "A legendary Broadway restaurant known for its caricatures of theater celebrities.",
    
    // Restaurants
    "Balthazar": "A famous French brasserie in SoHo, known for its classic Parisian atmosphere and cuisine.",
    "Joe's Pizza": "A legendary Greenwich Village pizza joint, serving classic New York slices since 1975.",
    "Katz's Delicatessen": "A historic Lower East Side deli, famous for its pastrami sandwiches since 1888.",
    "Russ & Daughters": "A century-old appetizing store known for smoked fish, caviar, and traditional Jewish foods.",
    "Veniero's Pasticceria": "An Italian bakery in the East Village, serving pastries and desserts since 1894.",
    "Le Bernardin": "A three-Michelin-starred seafood restaurant, considered one of the world's finest.",
    "Junior's Cheesecake": "A Brooklyn institution famous for its legendary cheesecake since 1950.",
    
    // Shops
    "Bloomingdale's": "A luxury department store known for fashion, home goods, and the iconic brown bag.",
    "Barneys New York": "A high-end department store known for cutting-edge fashion and luxury brands.",
    "Tiffany & Co": "The iconic jewelry store made famous by Breakfast at Tiffany's, established in 1837.",
    "Queens Center Mall": "A major shopping destination in Queens with over 100 stores and restaurants.",
    
    // Brooklyn
    "Barclays Center": "A modern sports and entertainment arena, home to the Brooklyn Nets.",
    "Prospect Park": "A 526-acre park designed by Olmsted and Vaux, Brooklyn's answer to Central Park.",
    "Coney Island": "A historic seaside amusement district known for its boardwalk, rides, and Nathan's hot dogs.",
    "Brighton Beach": "A vibrant neighborhood known as 'Little Odessa' for its Russian and Eastern European community.",
    "Sheepshead Bay": "A waterfront neighborhood known for its fishing boats and seafood restaurants.",
    "Kings Highway": "A major commercial thoroughfare in Brooklyn with diverse shops and restaurants.",
    "New York Aquarium": "The oldest continuously operating aquarium in the United States, opened in 1896.",
    "Brooklyn Tech": "One of New York's most prestigious specialized high schools.",
    "Brooklyn Academy of Music": "A leading performing arts center presenting innovative theater, dance, and music.",
    "Fort Greene Park": "A historic park designed by Olmsted and Vaux, with a monument to Revolutionary War prisoners.",
    "Clinton Hill": "A residential neighborhood known for its beautiful brownstones and tree-lined streets.",
    "Bedford-Stuyvesant": "A vibrant neighborhood rich in African American culture and history.",
    "Crown Heights": "A diverse neighborhood known for its Caribbean community and annual West Indian Day Parade.",
    
    // Queens
    "Flushing Chinatown": "One of the largest and most vibrant Chinese communities in the world.",
    "Jamaica Center": "A major commercial and transportation hub in Queens.",
    "Forest Hills": "An affluent residential neighborhood known for its Tudor-style homes and tennis history.",
    "Jackson Heights": "A diverse neighborhood known for its international cuisine and historic architecture.",
    "Elmhurst": "A multicultural neighborhood with a large Asian and Latin American population.",
    "Corona": "A diverse neighborhood known for its Italian and Latin American communities.",
    "Rego Park": "A residential neighborhood with a large Jewish and Russian population.",
    "Kew Gardens": "A residential neighborhood known for its beautiful gardens and historic architecture.",
    "JFK Airport": "One of the world's busiest airports, a major international gateway.",
    "Rockaway Beach": "A popular beach destination with a vibrant surf culture and boardwalk.",
    "Far Rockaway": "A beachfront neighborhood at the eastern end of the Rockaway Peninsula.",
    
    // Bronx
    "Yankee Stadium": "The home of the New York Yankees, one of baseball's most iconic teams.",
    "Grand Concourse": "A major thoroughfare known for its Art Deco architecture and cultural institutions.",
    "The Hub": "A major commercial district in the South Bronx.",
    "Bronx Zoo": "One of the largest metropolitan zoos in the world, home to over 6,000 animals.",
    "Bronx Park": "A large park containing both the Bronx Zoo and New York Botanical Garden.",
    "Fordham University": "A private Jesuit university known for its strong liberal arts programs.",
    
    // Generic fallbacks
    "Avenue U": "A commercial street in Brooklyn with diverse shops and restaurants.",
    "Neck Road": "A residential area in Brooklyn near the water.",
    "Avenue X": "A residential neighborhood in southern Brooklyn.",
    "Franklin Avenue": "A major thoroughfare in Brooklyn connecting several neighborhoods.",
    "Utica Avenue": "A major commercial street in Brooklyn with diverse businesses.",
    "Ralph Avenue": "A commercial street in Brooklyn serving the local community.",
    "Rockaway Avenue": "A street in Brooklyn connecting various neighborhoods.",
    "Broadway Junction": "A major transportation hub in Brooklyn.",
    "Liberty Avenue": "A commercial street in Queens and Brooklyn.",
    "Van Siclen Avenue": "A residential and commercial area in Brooklyn.",
    "Shepherd Avenue": "A residential area in Brooklyn.",
    "Euclid Avenue": "A commercial street in Brooklyn.",
    "Grant Avenue": "A residential area in Brooklyn.",
    "80th Street": "A residential street in Brooklyn.",
    "88th Street": "A residential street in Brooklyn.",
    "Rockaway Boulevard": "A major thoroughfare in Queens.",
    "104th Street": "A residential street in Queens.",
    "111th Street": "A residential street in Queens.",
    "Ozone Park": "A residential neighborhood in Queens.",
    "Aqueduct Racetrack": "A thoroughbred horse racing track in Queens.",
    "Aqueduct": "An area in Queens near the racetrack.",
    "Broad Channel": "A neighborhood on an island in Jamaica Bay.",
    "Beach 90 St": "A beach access point in the Rockaways.",
    "Beach 98 St": "A beach access point in the Rockaways.",
    "Beach 105 St": "A beach access point in the Rockaways.",
    "Beach 116 St": "A beach access point in the Rockaways.",
    "Rockaway Park": "A beachfront neighborhood in the Rockaways.",
    "Beach 67 St": "A beach access point in the Rockaways.",
    "Beach 60 St": "A beach access point in the Rockaways.",
    "Beach 44 St": "A beach access point in the Rockaways.",
    "Beach 36 St": "A beach access point in the Rockaways.",
    "Beach 25 St": "A beach access point in the Rockaways.",
    "Junction Boulevard": "A commercial street in Queens.",
    "Van Wyck Boulevard": "A major highway in Queens connecting to JFK Airport.",
    "Sutphin Boulevard": "A major commercial street in Queens near JFK Airport.",
    "Jamaica": "A major commercial and transportation hub in Queens.",
    "Parsons Boulevard": "A residential and commercial street in Queens.",
    "169th Street": "A commercial street in Queens.",
    "Burnside Avenue": "A commercial street in the Bronx.",
    "Mount Eden": "A residential neighborhood in the Bronx.",
    
    // Additional common street patterns and variations
    "3rd Ave": "A major north-south avenue in Manhattan, lined with shops, restaurants, and residential buildings.",
    "3 Av": "A major north-south avenue in Manhattan, lined with shops, restaurants, and residential buildings.",
    "Third Ave": "A major north-south avenue in Manhattan, lined with shops, restaurants, and residential buildings.",
    "1st Ave": "A major north-south avenue on Manhattan's East Side, known for its residential character.",
    "1 Av": "A major north-south avenue on Manhattan's East Side, known for its residential character.",
    "First Ave": "A major north-south avenue on Manhattan's East Side, known for its residential character.",
    "2nd Ave": "A major north-south avenue on Manhattan's East Side, with diverse neighborhoods and businesses.",
    "2 Av": "A major north-south avenue on Manhattan's East Side, with diverse neighborhoods and businesses.",
    "Second Ave": "A major north-south avenue on Manhattan's East Side, with diverse neighborhoods and businesses.",
    "Lexington Ave": "A major north-south avenue on Manhattan's East Side, known for shopping and residential buildings.",
    "Lexington Av": "A major north-south avenue on Manhattan's East Side, known for shopping and residential buildings.",
    "Park Ave": "A prestigious north-south avenue in Manhattan, known for luxury apartments and corporate headquarters.",
    "Park Av": "A prestigious north-south avenue in Manhattan, known for luxury apartments and corporate headquarters.",
    "Madison Ave": "A major north-south avenue in Manhattan, famous for advertising agencies and luxury shopping.",
    "Madison Av": "A major north-south avenue in Manhattan, famous for advertising agencies and luxury shopping.",
    "5th Ave": "One of the world's most famous shopping streets, home to luxury stores and iconic landmarks.",
    "5 Av": "One of the world's most famous shopping streets, home to luxury stores and iconic landmarks.",
    "Fifth Ave": "One of the world's most famous shopping streets, home to luxury stores and iconic landmarks.",
    "6th Ave": "A major north-south avenue in Manhattan, also known as Avenue of the Americas.",
    "6 Av": "A major north-south avenue in Manhattan, also known as Avenue of the Americas.",
    "Sixth Ave": "A major north-south avenue in Manhattan, also known as Avenue of the Americas.",
    "7th Ave": "A major north-south avenue in Manhattan, running through Times Square and the Garment District.",
    "7 Av": "A major north-south avenue in Manhattan, running through Times Square and the Garment District.",
    "Seventh Ave": "A major north-south avenue in Manhattan, running through Times Square and the Garment District.",
    "8th Ave": "A major north-south avenue in Manhattan, running through Chelsea and the Upper West Side.",
    "8 Av": "A major north-south avenue in Manhattan, running through Chelsea and the Upper West Side.",
    "Eighth Ave": "A major north-south avenue in Manhattan, running through Chelsea and the Upper West Side.",
    "9th Ave": "A major north-south avenue in Manhattan, known for its restaurants and residential character.",
    "9 Av": "A major north-south avenue in Manhattan, known for its restaurants and residential character.",
    "Ninth Ave": "A major north-south avenue in Manhattan, known for its restaurants and residential character.",
    "10th Ave": "A major north-south avenue on Manhattan's West Side, with industrial and residential areas.",
    "10 Av": "A major north-south avenue on Manhattan's West Side, with industrial and residential areas.",
    "Tenth Ave": "A major north-south avenue on Manhattan's West Side, with industrial and residential areas.",
    "Broadway": "The longest street in New York City, famous for theaters, shopping, and cutting through Manhattan diagonally."
};

// Map of subway stations to nearby iconic NYC locations, restaurants, and shops
const stationToIconicLocation = {
    // Manhattan - Major landmarks
    "Times Sq-42 St": "Times Square",
    "34 St-Penn Station": "Madison Square Garden",
    "14 St-Union Sq": "Union Square Park",
    "Grand Central-42 St": "Grand Central Terminal",
    "86 St": "Metropolitan Museum of Art",
    "72 St": "Lincoln Center",
    "59 St-Columbus Circle": "Columbus Circle",
    "Canal St": "Chinatown",
    "Brooklyn Bridge-City Hall": "Brooklyn Bridge",
    "Wall St": "Wall Street",
    "South Ferry": "Statue of Liberty View",
    "World Trade Center": "One World Trade Center",
    "Fulton St": "Fulton Center",
    "Chambers St": "City Hall",
    "Houston St": "SoHo",
    "Astor Pl": "Astor Place",
    "Bleecker St": "Washington Square Park",
    "Christopher St-Sheridan Sq": "Stonewall Inn",
    "23 St": "Flatiron Building",
    "28 St": "Empire State Building",
    "33 St": "Macy's Herald Square",
    "50 St": "Radio City Music Hall",
    "66 St-Lincoln Center": "Lincoln Center",
    "79 St": "American Museum of Natural History",
    "96 St": "Museum Mile",
    "125 St": "Apollo Theater",
    "137 St-City College": "City College",
    "145 St": "Harlem",
    "168 St": "Columbia University Medical Center",
    "181 St": "Fort Tryon Park",
    "191 St": "Highbridge Park",
    "207 St": "Inwood Hill Park",
    "215 St": "Inwood",
    "225 St": "Marble Hill",
    "231 St": "Van Cortlandt Park",
    "238 St": "Riverdale",
    "242 St": "Van Cortlandt Park",
    "Dyckman St": "Inwood Hill Park",
    "190 St": "Fort Tryon Park",
    "175 St": "George Washington Bridge",
    "157 St": "Audubon Ballroom",
    "135 St": "Harlem",
    "116 St-Columbia University": "Columbia University",
    "110 St-Cathedral Pkwy": "Cathedral of St. John the Divine",
    "103 St": "Morningside Park",
    "77 St": "Museum of the City of New York",
    "68 St-Hunter College": "Hunter College",
    "42 St-Port Authority Bus Terminal": "Port Authority",
    "34 St-Herald Sq": "Macy's Herald Square",
    "14 St": "Chelsea",
    "W 4 St-Wash Sq": "Washington Square Park",
    "Spring St": "SoHo",
    "Bowling Green": "Charging Bull",
    
    // Additional station name variations
    "3 Av": "3rd Ave",
    "3rd Ave": "3rd Ave",
    "Third Ave": "3rd Ave",
    "1 Av": "1st Ave",
    "1st Ave": "1st Ave",
    "First Ave": "1st Ave",
    "2 Av": "2nd Ave",
    "2nd Ave": "2nd Ave",
    "Second Ave": "2nd Ave",
    "Lexington Av": "Lexington Ave",
    "Park Av": "Park Ave",
    "Madison Av": "Madison Ave",
    "5 Av": "5th Ave",
    "5th Ave": "5th Ave",
    "Fifth Ave": "5th Ave",
    "6 Av": "6th Ave",
    "6th Ave": "6th Ave",
    "Sixth Ave": "6th Ave",
    "7 Av": "7th Ave",
    "7th Ave": "7th Ave",
    "Seventh Ave": "7th Ave",
    "8 Av": "8th Ave",
    "8th Ave": "8th Ave",
    "Eighth Ave": "8th Ave",
    "9 Av": "9th Ave",
    "9th Ave": "9th Ave",
    "Ninth Ave": "9th Ave",
    "10 Av": "10th Ave",
    "10th Ave": "10th Ave",
    "Tenth Ave": "10th Ave",
    
    // Manhattan - Restaurants & Shops
    "Prince St": "Balthazar",
    "Broadway-Lafayette St": "Joe's Pizza",
    "Delancey St-Essex St": "Katz's Delicatessen",
    "2 Av": "Russ & Daughters",
    "1 Av": "Veniero's Pasticceria",
    "3 Av-149 St": "The Hub",
    "Lexington Av-53 St": "Le Bernardin",
    "Lexington Av-59 St": "Bloomingdale's",
    "Lexington Av-63 St": "Barneys New York",
    "5 Av-53 St": "Tiffany & Co",
    "5 Av-59 St": "Central Park",
    "57 St": "Carnegie Hall",
    "49 St": "Sardi's",
    "47-50 Sts-Rockefeller Ctr": "Rockefeller Center",
    "42 St-Bryant Pk": "Bryant Park",
    "40 St-Lowery St": "Koreatown",
    "36 St": "Koreatown",
    "32 St": "Koreatown",
    "28 St": "Empire State Building",
    "18 St": "Chelsea Market",
    "8 St-NYU": "NYU",
    "Prince St": "Balthazar",
    "Canal St": "Chinatown",
    "Rector St": "Stone Street",
    "Whitehall St-South Ferry": "Staten Island Ferry",
    "Rector St": "Stone Street",
    "Cortlandt St": "Century 21",
    "Park Pl": "9/11 Memorial",
    "Fulton St": "Fulton Center",
    "Broad St": "Wall Street",
    "Whitehall St": "Staten Island Ferry",
    "Rector St": "Stone Street",
    "Cortlandt St": "Century 21",
    "Park Pl": "9/11 Memorial",
    "Fulton St": "Fulton Center",
    "Broad St": "Wall Street",
    "Whitehall St": "Staten Island Ferry",
    
    // Brooklyn - Landmarks, Restaurants & Shops
    "Atlantic Av-Barclays Ctr": "Barclays Center",
    "Prospect Park": "Prospect Park",
    "Coney Island-Stillwell Av": "Coney Island",
    "Brighton Beach": "Brighton Beach",
    "Sheepshead Bay": "Sheepshead Bay",
    "Kings Hwy": "Kings Highway",
    "Avenue U": "Avenue U",
    "Neck Rd": "Neck Road",
    "Avenue X": "Avenue X",
    "W 8 St-NY Aquarium": "New York Aquarium",
    "Jay St-MetroTech": "Brooklyn Tech",
    "DeKalb Av": "Junior's Cheesecake",
    "Nevins St": "Brooklyn Bridge",
    "Hoyt-Schermerhorn Sts": "Brooklyn Academy of Music",
    "Lafayette Av": "Fort Greene Park",
    "Clinton-Washington Avs": "Clinton Hill",
    "Franklin Av": "Franklin Avenue",
    "Nostrand Av": "Bedford-Stuyvesant",
    "Kingston-Throop Avs": "Crown Heights",
    "Utica Av": "Utica Avenue",
    "Ralph Av": "Ralph Avenue",
    "Rockaway Av": "Rockaway Avenue",
    "Broadway Junction": "Broadway Junction",
    "Liberty Av": "Liberty Avenue",
    "Van Siclen Av": "Van Siclen Avenue",
    "Shepherd Av": "Shepherd Avenue",
    "Euclid Av": "Euclid Avenue",
    "Grant Av": "Grant Avenue",
    "80 St": "80th Street",
    "88 St": "88th Street",
    "Rockaway Blvd": "Rockaway Boulevard",
    "104 St": "104th Street",
    "111 St": "111th Street",
    "Ozone Park-Lefferts Blvd": "Ozone Park",
    "Aqueduct Racetrack": "Aqueduct Racetrack",
    "Aqueduct-N Conduit Av": "Aqueduct",
    "Howard Beach-JFK Airport": "JFK Airport",
    "Broad Channel": "Broad Channel",
    "Beach 90 St": "Rockaway Beach",
    "Beach 98 St": "Rockaway Beach",
    "Beach 105 St": "Rockaway Beach",
    "Beach 116 St": "Rockaway Beach",
    
    // Queens - Landmarks, Restaurants & Shops
    "Flushing-Main St": "Flushing Chinatown",
    "Jamaica Center-Parsons/Archer": "Jamaica Center",
    "Forest Hills-71 Av": "Forest Hills",
    "Jackson Hts-Roosevelt Av": "Jackson Heights",
    "74 St-Broadway": "Jackson Heights",
    "82 St-Jackson Hts": "Jackson Heights",
    "90 St-Elmhurst Av": "Elmhurst",
    "103 St-Corona Plaza": "Corona",
    "111 St": "Corona",
    "Junction Blvd": "Junction Boulevard",
    "Woodhaven Blvd": "Queens Center Mall",
    "63 Dr-Rego Park": "Rego Park",
    "67 Av": "Forest Hills",
    "75 Av": "Forest Hills",
    "Kew Gardens-Union Tpke": "Kew Gardens",
    "Briarwood": "Briarwood",
    "Van Wyck Blvd": "Van Wyck Boulevard",
    "Sutphin Blvd": "Sutphin Boulevard",
    "Jamaica-179 St": "Jamaica",
    "Parsons Blvd": "Parsons Boulevard",
    "169 St": "169th Street",
    "Jamaica Center": "Jamaica Center",
    "Sutphin Blvd-Archer Av-JFK Airport": "JFK Airport",
    "Jamaica-Van Wyck": "Jamaica",
    "Howard Beach-JFK Airport": "JFK Airport",
    "Aqueduct Racetrack": "Aqueduct Racetrack",
    "Aqueduct-N Conduit Av": "Aqueduct",
    "Broad Channel": "Broad Channel",
    "Beach 90 St": "Rockaway Beach",
    "Beach 98 St": "Rockaway Beach",
    "Beach 105 St": "Rockaway Beach",
    "Beach 116 St": "Rockaway Beach",
    "Rockaway Park-Beach 116 St": "Rockaway Park",
    "Beach 67 St": "Rockaway Beach",
    "Beach 60 St": "Rockaway Beach",
    "Beach 44 St": "Rockaway Beach",
    "Beach 36 St": "Rockaway Beach",
    "Beach 25 St": "Rockaway Beach",
    "Far Rockaway-Mott Av": "Far Rockaway",
    
    // Bronx - Landmarks, Restaurants & Shops
    "Yankees-E 153 St": "Yankee Stadium",
    "161 St-Yankee Stadium": "Yankee Stadium",
    "149 St-Grand Concourse": "Grand Concourse",
    "138 St-Grand Concourse": "Grand Concourse",
    "3 Av-149 St": "The Hub",
    "170 St": "Bronx Zoo",
    "174-175 Sts": "Bronx Park",
    "182-183 Sts": "Bronx Park",
    "Fordham Rd": "Fordham University",
    "183 St": "Bronx Park",
    "Burnside Av": "Burnside Avenue",
    "176 St": "Bronx Park",
    "Mt Eden Av": "Mount Eden",
    "167 St": "The Hub",
    "116 St": "Columbia University",
    "110 St": "Cathedral of St. John the Divine",
    "149 St-Grand Concourse": "Grand Concourse",
    "138 St-Grand Concourse": "Grand Concourse",
    "125 St": "Apollo Theater",
    "116 St": "Columbia University",
    "110 St": "Cathedral of St. John the Divine",
    "103 St": "Morningside Park",
    "96 St": "Museum Mile",
    "86 St": "Metropolitan Museum of Art",
    "77 St": "Museum of the City of New York",
    "68 St-Hunter College": "Hunter College",
    "59 St-Columbus Circle": "Columbus Circle",
    "50 St": "Radio City Music Hall",
    "42 St-Port Authority Bus Terminal": "Port Authority",
    "34 St-Herald Sq": "Macy's Herald Square",
    "23 St": "Flatiron Building",
    "14 St": "Chelsea",
    "W 4 St-Wash Sq": "Washington Square Park",
    "Spring St": "SoHo",
    "Bowling Green": "Charging Bull"
};

// NYC Subway line colors (from MTA) - Light mode optimized
const colorMap = {
    A: "#0052FF",      // Brighter blue
    B: "#FF6B35",      // Vibrant orange
    G: "#4ECB71",      // Brighter green
    J: "#B8860B",      // Brighter brown/gold
    L: "#6B7280",      // Darker gray for visibility
    N: "#FFD700",      // Brighter gold/yellow
    S: "#4B5563",      // Darker gray for visibility
    "1": "#FF4444",    // Brighter red
    "4": "#00C853",    // Brighter green
    "7": "#D946EF"     // Brighter purple
};

// Thrift/Vintage Store Data
const thriftStores = [
    {
        "name": "Housing Works Thrift Shop – West 17th St",
        "address": "143 W 17th St, New York, NY 10011",
        "borough": "Manhattan",
        "why_good": "Supports homelessness/HIV-AIDS causes; clean well-organized thrift with lots of gems."
    },
    {
        "name": "Beacon's Closet – Williamsburg",
        "address": "74 N 6th St, Brooklyn, NY 11249",
        "borough": "Brooklyn",
        "why_good": "Large buy-sell-trade vintage/second-hand store with strong turnover."
    },
    {
        "name": "AuH2O Thriftique",
        "address": "55 E 7th St, New York, NY 10003",
        "borough": "Manhattan",
        "why_good": "Curated vintage-secondhand, budget racks ($5/$10), stylish finds."
    },
    {
        "name": "Buffalo Exchange – East Village",
        "address": "81 E 7th St, New York, NY 10003",
        "borough": "Manhattan",
        "why_good": "Reliable mix of modern resale + vintage, trade-in option."
    },
    {
        "name": "Hamlet's Vintage",
        "address": "146 W 4th St, New York, NY 10012",
        "borough": "Manhattan",
        "why_good": "Tightly curated vintage (1940s-90s), quality fabrics, standout pieces."
    },
    {
        "name": "Rogue",
        "address": "154 Allen St, New York, NY 10002",
        "borough": "Manhattan",
        "why_good": "Eclectic finds, vintage denims, home décor + accessories."
    },
    {
        "name": "Cure Thrift Shop",
        "address": "91 3rd Ave, New York, NY 10003",
        "borough": "Manhattan",
        "why_good": "Supports cancer research; good one-of-a-kind vintage and furniture."
    },
    {
        "name": "Vintage Thrift Shop",
        "address": "286 3rd Ave, New York, NY 10010",
        "borough": "Manhattan",
        "why_good": "Non-profit thrift whose proceeds go to community; strong vintage selection."
    },
    {
        "name": "L Train Vintage – East Village",
        "address": "204 E 10th St, New York, NY 10003",
        "borough": "Manhattan",
        "why_good": "Classic rummage-style thrift store; low prices, lots to dig through."
    },
    {
        "name": "The Vintage Twin",
        "address": "543 Broadway, New York, NY 10012",
        "borough": "Manhattan",
        "why_good": "Boutique style vintage/up-cycled pieces; more intentional selection."
    },
    {
        "name": "Brooklyn Woke Vintage",
        "address": "158 Bedford Ave, Brooklyn, NY 11249",
        "borough": "Brooklyn",
        "why_good": "Vintage street style, retro tees, accessories; in the heart of Williamsburg."
    },
    {
        "name": "MyUnique Thrift",
        "address": "218 W 234th St, Bronx, NY 10463",
        "borough": "Bronx",
        "why_good": "Large thrift in Bronx; good for wardrobe + home goods."
    },
    {
        "name": "City Opera Thrift Shop",
        "address": "513 W 26th St, New York, NY 10001",
        "borough": "Manhattan",
        "why_good": "Designer clothing & home goods; proceeds support opera."
    },
    {
        "name": "Upper East Side Thrift Shop",
        "address": "203 E 30th St, New York, NY 10016",
        "borough": "Manhattan",
        "why_good": "Neighborhood thrift with good clothes & accessories."
    },
    {
        "name": "St. Luke's Thrift Shop",
        "address": "487 2nd Ave, New York, NY 10016",
        "borough": "Manhattan",
        "why_good": "Church-run thrift; clothes + home goods; local neighborhood feel."
    },
    {
        "name": "East Village Thrift Shop",
        "address": "186 2nd Ave, New York, NY 10003",
        "borough": "Manhattan",
        "why_good": "Hidden gem, broad selection of second-hand items, fun to browse."
    },
    {
        "name": "TTH Vintage Boutique",
        "address": "40 W 25th St Front 2, New York, NY 10010",
        "borough": "Manhattan",
        "why_good": "Stylish boutique-vintage in Midtown; good for accessories and quality pieces."
    },
    {
        "name": "Awoke Vintage – Greenpoint",
        "address": "812 Manhattan Ave, Brooklyn, NY 11222",
        "borough": "Brooklyn",
        "why_good": "More curated vintage focus: leather jackets, slip dresses, quality fabrics."
    },
    {
        "name": "Beacon's Closet – Greenpoint",
        "address": "30 Greenpoint Ave, Brooklyn, NY 11222",
        "borough": "Brooklyn",
        "why_good": "Another location of the chain; large selection, good price."
    },
    {
        "name": "Thrift NYC",
        "address": "226 E 14th St, New York, NY 10003",
        "borough": "Manhattan",
        "why_good": "Central downtown location; broad mix of vintage + thrift items."
    }
];

// Get DOM elements
const storyPanel = document.getElementById('story-panel');
const closeBtn = document.getElementById('close-btn');
const storyTitle = document.getElementById('story-title');
const storyText = document.getElementById('story-text');
const storyIllustration = document.getElementById('story-illustration');
const storyLineBadge = document.getElementById('story-line-badge');
const storyLocation = document.getElementById('story-location');

// Initialize Mapbox map
if (typeof mapboxgl === 'undefined') {
    console.error('Mapbox GL JS is not loaded');
} else {
    // You'll need to set your own Mapbox access token
    // Get one at https://account.mapbox.com/access-tokens/
    mapboxgl.accessToken = 'pk.eyJ1IjoiYnJhZGRhaWx5IiwiYSI6ImNqN21iam90ZzJ3MnEzM3F1anNkNWIydjMifQ.Dez6MhslaJs8ROSplWPSpQ';

    if (!mapboxgl.supported()) {
        alert("Your browser does not support Mapbox GL");
    } else {
        // Calculate bounds from stops
        const maxBounds = stops.features.reduce(
            (acc, stop) => {
                const [[swLon, swLat], [neLon, neLat]] = acc;
                const [lon, lat] = stop.geometry.coordinates;
                return [
                    [Math.min(swLon, lon), Math.min(swLat, lat)],
                    [Math.max(neLon, lon), Math.max(neLat, lat)]
                ];
            },
            [[-74, 40.7328], [-74, 40.7328]]
        );

        const map = new mapboxgl.Map({
            container: 'map',
            style: 'mapbox://styles/mapbox/light-v10',
            center: [-74, 40.7328],
            zoom: 11,
            attributionControl: false,
            maxBounds: [
                [maxBounds[0][0] - 0.1, maxBounds[0][1] - 0.1],
                [maxBounds[1][0] + 0.1, maxBounds[1][1] + 0.1]
            ]
        });

        // Create lines map for color assignment
        const linesMap = {};
        const uniqueLines = new Set();
        if (typeof lineData !== 'undefined' && lineData.features) {
            lineData.features.forEach(
                line => {
                    linesMap[line.properties.name] = line.properties.rt_symbol;
                    uniqueLines.add(line.properties.rt_symbol);
                }
            );
        }

        const colorStops = Object.keys(linesMap).map(key => [
            key,
            colorMap[linesMap[key]] || "#808183"
        ]);

        // Assign stories to stations
        if (typeof stops !== 'undefined' && stops.features) {
            stops.features.forEach((stop, index) => {
                const stationName = stop.properties.name;
                const stationLines = stop.properties.line || '';
                
                // Get the first line from the station
                const firstLine = stationLines.split('')[0] || 'A';
                const theme = lineToThemeMap[firstLine] || 'a';
                
                // Assign a story based on station index (cycling through available stories)
                const themeStories = stories[theme];
                const storyKeys = Object.keys(themeStories);
                const storyIndex = index % storyKeys.length;
                const storyKey = storyKeys[storyIndex];
                
                stationStories.set(stationName, {
                    theme: theme,
                    story: themeStories[storyKey],
                    line: firstLine
                });
            });
        }

        map.on('load', function() {
            // Generate legend dynamically after lineData is confirmed available
            const legendElement = document.getElementById('legend');
            if (legendElement && uniqueLines.size > 0) {
                // Clear any existing content
                legendElement.innerHTML = '';
                
                // Sort lines: numbers first, then letters
                const sortedLines = Array.from(uniqueLines).sort((a, b) => {
                    const aIsNum = !isNaN(a);
                    const bIsNum = !isNaN(b);
                    if (aIsNum && !bIsNum) return -1;
                    if (!aIsNum && bIsNum) return 1;
                    if (aIsNum && bIsNum) return parseInt(a) - parseInt(b);
                    return a.localeCompare(b);
                });

                sortedLines.forEach(lineSymbol => {
                    const color = colorMap[lineSymbol] || "#808183";
                    const legendItem = document.createElement('div');
                    legendItem.className = 'legend-item';
                    legendItem.innerHTML = `
                        <div class="legend-line" style="background: ${color};"></div>
                        <span class="legend-line-label">${lineSymbol}</span>
                    `;
                    legendElement.appendChild(legendItem);
                });

                // Add thrift stores marker
                const thriftItem = document.createElement('div');
                thriftItem.className = 'legend-item';
                thriftItem.innerHTML = `
                    <div class="legend-line" style="background: #FF6B6B;"></div>
                    <span class="legend-line-label">🛍️</span>
                `;
                legendElement.appendChild(thriftItem);
            }

            // Add subway lines layer
            if (typeof lineData !== 'undefined') {
                map.addLayer({
                    id: 'trips',
                    type: 'line',
                    source: {
                        type: 'geojson',
                        data: lineData
                    },
                    layout: {
                        'line-cap': 'round',
                        'line-join': 'round'
                    },
                    paint: {
                        'line-color': {
                            property: 'name',
                            type: 'categorical',
                            stops: colorStops
                        },
                        'line-width': {
                            base: 1,
                            stops: [[9, 2], [11, 2.5], [13, 6], [15, 12]]
                        },
                        'line-opacity': 0.9
                    }
                });
            }

            // Add stations layer
            if (typeof stops !== 'undefined') {
                // Helper function to normalize station names for matching
                function normalizeStationName(name) {
                    if (!name) return '';
                    // Try exact match first
                    if (stationToIconicLocation[name]) return name;
                    
                    // Try common variations
                    const variations = [
                        name.replace(/3rd|Third/i, '3 Av'),
                        name.replace(/1st|First/i, '1 Av'),
                        name.replace(/2nd|Second/i, '2 Av'),
                        name.replace(/5th|Fifth/i, '5 Av'),
                        name.replace(/6th|Sixth/i, '6 Av'),
                        name.replace(/7th|Seventh/i, '7 Av'),
                        name.replace(/8th|Eighth/i, '8 Av'),
                        name.replace(/9th|Ninth/i, '9 Av'),
                        name.replace(/10th|Tenth/i, '10 Av'),
                        name.replace(/Ave\.?/i, 'Av'),
                        name.replace(/Avenue/i, 'Av'),
                        name.replace(/Street/i, 'St'),
                        name.replace(/St\.?$/i, 'St')
                    ];
                    
                    for (const variation of variations) {
                        if (stationToIconicLocation[variation]) {
                            return variation;
                        }
                    }
                    
                    return name;
                }
                
                // Create modified stops with iconic location descriptions
                const modifiedStops = {
                    type: 'FeatureCollection',
                    features: stops.features.map(stop => {
                        const stationName = stop.properties.name;
                        const normalizedName = normalizeStationName(stationName);
                        const iconicLocation = stationToIconicLocation[normalizedName] || stationToIconicLocation[stationName] || stationName;
                        
                        return {
                            ...stop,
                            properties: {
                                ...stop.properties,
                                iconicLocation: iconicLocation
                            }
                        };
                    })
                };

                map.addSource('stations', {
                    type: 'geojson',
                    data: modifiedStops
                });

                // Add invisible clickable layer - always has a minimum radius for easy clicking
                map.addLayer({
                    id: 'stations-clickable',
                    source: 'stations',
                    type: 'circle',
                    paint: {
                        'circle-radius': {
                            base: 1,
                            stops: [[9, 15], [11, 15], [13, 20], [15, 25]]
                        },
                        'circle-color': 'transparent',
                        'circle-stroke-width': 0
                    }
                });

                // Add visible stations layer
                map.addLayer({
                    id: 'stations',
                    source: 'stations',
                    type: 'circle',
                    paint: {
                        'circle-radius': {
                            base: 1,
                            stops: [[9, 3], [12, 4], [13, 5], [15, 10]]
                        },
                        'circle-color': '#333',
                        'circle-stroke-color': 'white',
                        'circle-stroke-width': {
                            base: 1,
                            stops: [[9, 0.5], [12, 0.5], [13, 1], [15, 2]]
                        }
                    }
                });

                // Add station labels (showing station names)
                map.addLayer({
                    id: 'stations-label',
                    source: 'stations',
                    type: 'symbol',
                    paint: {
                        'text-color': '#333',
                        'text-halo-color': 'white',
                        'text-halo-width': 1,
                        'text-halo-blur': 4
                    },
                    layout: {
                        'text-font': ['Open Sans Regular', 'Arial Unicode MS Regular'],
                        'text-field': '{name}',
                        'text-size': {
                            base: 12,
                            stops: [[9, 0], [12, 0], [14, 12], [17, 20]]
                        },
                        'text-anchor': 'right',
                        'text-offset': [-1.5, 0]
                    }
                });

                // Add click handler for stations (works on both visible and clickable layers)
                function handleStationClick(e) {
                    const feature = e.features[0];
                    const stationName = feature.properties.name;
                    const iconicLocation = feature.properties.iconicLocation || stationName;
                    const stationData = stationStories.get(stationName);
                    
                    if (stationData && stationData.story) {
                        const story = stationData.story;
                        const theme = stationData.theme;
                        const line = stationData.line;
                        
                        // Get location description - check if we have a description, otherwise create a generic one
                        let locationDescription = locationDescriptions[iconicLocation];
                        
                        // If no description found, check if iconicLocation is the same as stationName (meaning no mapping was found)
                        if (!locationDescription) {
                            if (iconicLocation === stationName) {
                                // Station wasn't mapped, create a generic description
                                locationDescription = `A subway station in New York City, connecting neighborhoods and communities across the city.`;
                            } else {
                                // Location was mapped but no description exists - add it
                                locationDescription = `A notable location in New York City near ${stationName}.`;
                            }
                        }
                        
                        // Update story panel
                        storyTitle.textContent = stationName;
                        storyIllustration.textContent = story.emoji;
                        storyLocation.innerHTML = `<div style="font-size: 1.4rem; font-weight: 600; margin-bottom: 12px; color: #333;">📍 ${iconicLocation}</div><div style="font-size: 1.1rem; font-weight: 400; color: #555; line-height: 1.6;">${locationDescription}</div>`;
                        // Hide the theme badge
                        storyLineBadge.style.display = 'none';
                        
                        // Show the panel
                        storyPanel.classList.remove('hidden');
                        
                        // Center map on clicked station
                        map.flyTo({
                            center: e.lngLat,
                            zoom: Math.max(map.getZoom(), 14),
                            duration: 1000
                        });
                    }
                }

                map.on('click', 'stations-clickable', handleStationClick);
                map.on('click', 'stations', handleStationClick);

                // Change cursor on hover (for both layers)
                function handleMouseEnter() {
                    map.getCanvas().style.cursor = 'pointer';
                }

                function handleMouseLeave() {
                    map.getCanvas().style.cursor = '';
                }

                map.on('mouseenter', 'stations-clickable', handleMouseEnter);
                map.on('mouseleave', 'stations-clickable', handleMouseLeave);
                map.on('mouseenter', 'stations', handleMouseEnter);
                map.on('mouseleave', 'stations', handleMouseLeave);
            }

            // Helper function to calculate distance between two coordinates (Haversine formula)
            function calculateDistance(lat1, lon1, lat2, lon2) {
                const R = 6371; // Earth's radius in kilometers
                const dLat = (lat2 - lat1) * Math.PI / 180;
                const dLon = (lon2 - lon1) * Math.PI / 180;
                const a = 
                    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
                    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
                    Math.sin(dLon / 2) * Math.sin(dLon / 2);
                const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
                return R * c; // Distance in kilometers
            }

            // Find closest subway station to a given coordinate
            function findClosestStation(lng, lat) {
                if (typeof stops === 'undefined' || !stops.features) {
                    return null;
                }
                
                let closestStation = null;
                let minDistance = Infinity;
                
                stops.features.forEach(stop => {
                    const [stopLng, stopLat] = stop.geometry.coordinates;
                    const distance = calculateDistance(lat, lng, stopLat, stopLng);
                    
                    if (distance < minDistance) {
                        minDistance = distance;
                        closestStation = stop.properties.name;
                    }
                });
                
                return closestStation;
            }

            // Geocode and add thrift store markers
            async function geocodeThriftStores() {
                // Geocode all stores in parallel for better performance
                const geocodingPromises = thriftStores.map(async (store) => {
                    try {
                        const response = await fetch(
                            `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(store.address)}.json?access_token=${mapboxgl.accessToken}&limit=1`
                        );
                        const data = await response.json();
                        
                        if (data.features && data.features.length > 0) {
                            const [lng, lat] = data.features[0].center;
                            // Find closest subway station
                            const closestStation = findClosestStation(lng, lat);
                            
                            return {
                                type: 'Feature',
                                geometry: {
                                    type: 'Point',
                                    coordinates: [lng, lat]
                                },
                                properties: {
                                    name: store.name,
                                    address: store.address,
                                    borough: store.borough,
                                    why_good: store.why_good,
                                    closestStation: closestStation,
                                    emoji: '🛍️'
                                }
                            };
                        }
                    } catch (error) {
                        console.error(`Error geocoding ${store.name}:`, error);
                    }
                    return null;
                });
                
                const geocodedStores = (await Promise.all(geocodingPromises)).filter(store => store !== null);
                
                // Add thrift stores as HTML markers with emojis
                if (geocodedStores.length > 0) {
                    const thriftMarkers = [];
                    
                    // Function to calculate marker size based on zoom
                    function getMarkerSize(zoom) {
                        if (zoom < 10) return { fontSize: '16px', size: '24px' };
                        if (zoom < 11) return { fontSize: '20px', size: '28px' };
                        if (zoom < 12) return { fontSize: '24px', size: '32px' };
                        if (zoom < 13) return { fontSize: '28px', size: '36px' };
                        return { fontSize: '32px', size: '40px' };
                    }
                    
                    // Function to update marker sizes
                    function updateMarkerSizes() {
                        const zoom = map.getZoom();
                        const { fontSize, size } = getMarkerSize(zoom);
                        thriftMarkers.forEach(marker => {
                            const el = marker.getElement();
                            if (el) {
                                el.style.fontSize = fontSize;
                                el.style.width = size;
                                el.style.height = size;
                            }
                        });
                    }
                    
                    geocodedStores.forEach(store => {
                        const [lng, lat] = store.geometry.coordinates;
                        const storeData = store.properties;
                        
                        // Get initial size based on current zoom
                        const currentZoom = map.getZoom();
                        const { fontSize, size } = getMarkerSize(currentZoom);
                        
                        // Create HTML element for emoji marker
                        const el = document.createElement('div');
                        el.className = 'thrift-marker';
                        el.innerHTML = '🛍️';
                        el.style.cssText = `
                            font-size: ${fontSize};
                            cursor: pointer;
                            filter: drop-shadow(0 2px 4px rgba(0,0,0,0.3));
                            transition: filter 0.2s ease, font-size 0.2s ease, width 0.2s ease, height 0.2s ease;
                            display: flex;
                            align-items: center;
                            justify-content: center;
                            width: ${size};
                            height: ${size};
                            transform-origin: center center;
                        `;
                        
                        // Add hover effect (using filter instead of transform to avoid jumping)
                        el.addEventListener('mouseenter', () => {
                            el.style.filter = 'drop-shadow(0 3px 6px rgba(0,0,0,0.6)) brightness(1.2)';
                        });
                        el.addEventListener('mouseleave', () => {
                            el.style.filter = 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))';
                        });
                        
                        // Create marker
                        const marker = new mapboxgl.Marker(el)
                            .setLngLat([lng, lat])
                            .addTo(map);
                        
                        // Store reference to marker and store data
                        marker._storeData = storeData;
                        thriftMarkers.push(marker);
                        
                        // Add click handler
                        el.addEventListener('click', () => {
                            const store = marker._storeData;
                            
                            // Build description with closest station
                            let description = store.why_good;
                            if (store.closestStation) {
                                description += ` Closest subway station: ${store.closestStation}.`;
                            }
                            
                            // Update story panel with thrift store info
                            storyTitle.textContent = store.name;
                            storyIllustration.textContent = '🛍️';
                            storyLocation.innerHTML = `
                                <div style="font-size: 1.4rem; font-weight: 600; margin-bottom: 12px; color: #333;">📍 ${store.address}</div>
                                <div style="font-size: 1rem; font-weight: 500; margin-bottom: 8px; color: #666;">${store.borough}</div>
                                <div style="font-size: 1.1rem; font-weight: 400; color: #555; line-height: 1.6; margin-top: 12px;">${description}</div>
                            `;
                            storyLineBadge.textContent = 'Thrift Store';
                            storyLineBadge.className = 'story-line-badge';
                            storyLineBadge.style.background = '#FF6B6B';
                            
                            // Show the panel
                            storyPanel.classList.remove('hidden');
                            
                            // Center map on clicked store
                            map.flyTo({
                                center: [lng, lat],
                                zoom: Math.max(map.getZoom(), 15),
                                duration: 1000
                            });
                        });
                    });
                    
                    // Update marker sizes when zoom changes
                    map.on('zoom', updateMarkerSizes);
                    map.on('zoomend', updateMarkerSizes);
                    
                    // Store markers for potential cleanup
                    window.thriftMarkers = thriftMarkers;

                }
            }

            // Geocode thrift stores after map loads
            geocodeThriftStores();
        });
    }
}

// Landing page functionality
const landingPage = document.getElementById('landing-page');
const enterButton = document.getElementById('enter-button');
const mapElement = document.getElementById('map');

enterButton.addEventListener('click', () => {
    landingPage.classList.add('hidden');
    mapElement.classList.remove('map-hidden');
    mapElement.classList.add('map-visible');
});

// Close button functionality
closeBtn.addEventListener('click', () => {
    storyPanel.classList.add('hidden');
});

// Close panel when clicking outside
document.addEventListener('click', (e) => {
    if (!storyPanel.contains(e.target) && !e.target.closest('#map')) {
        storyPanel.classList.add('hidden');
    }
});

// Add CSS animation for pulse effect
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.3); }
    }
`;
document.head.appendChild(style);
