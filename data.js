/* ============================================================
   STEAM Camp content — Multi-Week
   - Week 1: STEAM Explorers
   - Week 2: Creative STEAM
   Each day = 1 morning Idea Lab + 1 afternoon segment.
   Each segment can hold multiple activities (Welcome, Ice Breaker,
   Module, Stations, etc.) and an optional `notice` banner.
   ============================================================ */
window.CAMP_DATA = {
  weeks: {
    week1: {
      id: "week1",
      label: "Week 1",
      title: "STEAM Explorers",
      tagline: "Walk-In Ready · Ages 5–11 · Week 1: STEAM Explorers",

      days: {
        mon: {
          label: "Monday",
          segments: [
            {
              id: "w1-mon-idealab",
              theme: "orange",
              icon: "🧠",
              eyebrow: "Idea Lab",
              title: "Welcome to Idea Lab",
              time: "10:40 – 11:50 AM",
              activities: [
                {
                  badge: "Welcome · Day 1 Kickoff",
                  title: "What is a STEAM Explorer?",
                  hook: "“Welcome to IDEA LAB — this is the place where your brain gets to be BIG! In here, there are NO wrong ideas. Every day we’ll learn how to take an idea that lives in our brain and turn it into something REAL!”",
                  steps: [
                    "Gather all campers in a circle on the rug. Make sure everyone can see you.",
                    "Hold both hands up: ‘Big idea hands! Show me YOUR big idea hands!’",
                    "Say: ‘Today you become a STEAM Explorer. STEAM means Science, Tech, Engineering, Art, and Math — but really it means we GET to play, build, and wonder!’",
                    "Repeat after me: ‘I AM a STEAM Explorer!’ (have kids shout it back twice).",
                    "Set the 4 Idea Lab rules together — point at each finger as you say them: try your best, share your ideas, take care of materials, listen to friends.",
                    "Tease the week: ‘This week we are EXPLORERS — we’ll watch water walk, build sky-tall towers, splash with science, and design crazy mazes!’",
                    "Transition: ‘Are you ready to use your senses? It’s time for our first explorer challenge…’"
                  ],
                  supplies: [
                    "Carpet squares or rug spots for circle time",
                    "STEAM Specialist enthusiasm (the most important supply!)",
                    "Optional: ‘STEAM Explorer’ name stickers",
                    "Visual of the 4 Idea Lab rules (poster or hand-drawn)"
                  ],
                  script: [
                    "“Welcome to Idea Lab — this is where your brain gets to be BIG!”",
                    "“There are NO wrong ideas in this room. Say it with me: ‘NO wrong ideas!’”",
                    "“Today, we make our ideas REAL. Real things you can SEE, TOUCH, and SHOW your family!”",
                    "“Repeat after me, loud and proud: ‘I AM… a STEAM… EXPLORER!’”",
                    "“Are you ready, Explorers? Let’s GO!”"
                  ],
                  challenge: "Older campers help LEAD — they recite the 4 Idea Lab rules to the group and model the ‘I AM a STEAM Explorer’ chant for the younger kids."
                },
                {
                  badge: "Ice Breaker",
                  title: "Mystery Object Bag — Touch + Guess",
                  hook: "“I have a mystery bag right here in my hands… and ONLY a STEAM Explorer can figure out what’s inside! No peeking — just your fingers and your BRAIN!”",
                  steps: [
                    "Show the closed mystery bag to the whole group. Shake it gently. ‘What do you HEAR?’",
                    "Call up 1–2 campers at a time. Have them put one hand inside — eyes UP at the ceiling, no peeking!",
                    "Ask the toucher 3 questions: ‘What does it FEEL like? Is it HARD or SOFT? What do you THINK it is?’",
                    "Let the rest of the group shout their guesses out loud. Cheer for every guess — wild ideas welcome!",
                    "REVEAL — pull the object out S-L-O-W-L-Y and dramatically. ‘Was your guess right?!’",
                    "Repeat with all objects so every camper gets a turn touching at least one.",
                    "Big finish — Teaching Moment: ‘STEAM Explorers use CLUES to figure things out — even when they can’t see!’"
                  ],
                  supplies: [
                    "1 fabric bag, pillowcase, or box you can’t see into",
                    "Feather",
                    "Smooth rock",
                    "Magnet",
                    "Sponge",
                    "Small toy car",
                    "Bonus mystery item (your pick — pinecone, pom-pom, etc.)"
                  ],
                  script: [
                    "“Eyes up to the sky, friends — your fingers are the SCIENTISTS today!”",
                    "“Use your words: is it bumpy or smooth? Heavy or light? Cold or warm?”",
                    "“Wild guesses are the BEST guesses — say it loud and proud!”",
                    "“Drumroll, please… ta-DA! Was your guess right?”",
                    "“Remember: STEAM Explorers use CLUES to figure things out — even when they can’t see!”"
                  ],
                  challenge: "Older campers must describe 3 properties using science words (texture, weight, temperature) BEFORE guessing — and estimate the object’s weight in grams."
                },
                {
                  badge: "Science · Module 1",
                  title: "Rainbow Walking Water",
                  hook: "“What if water could WALK from one cup to another? Today our colors are going on a tiny adventure — and you are the scientist who makes it happen!”",
                  steps: [
                    "Set out 6 clear cups in a row on the table.",
                    "Fill cups #1, #3, and #5 about ¾ full with water.",
                    "Add 6 drops of red food coloring to cup #1, yellow to #3, blue to #5.",
                    "Fold a paper towel long-ways into a thin strip. Make 5 strips.",
                    "Bend each strip into an arch, one end in a colored cup, one end in an empty cup.",
                    "Predict! Ask kids what color cup #2 will turn. Watch for 20 minutes.",
                    "Check back after lunch — new rainbow colors will have appeared!"
                  ],
                  supplies: [
                    "6 clear plastic cups",
                    "Paper towels (1 roll)",
                    "Red, yellow, and blue food coloring",
                    "Pitcher of water",
                    "Tray or baking sheet (to catch drips)",
                    "Prediction sheet + crayons"
                  ],
                  script: [
                    "“Scientists, put on your thinking caps! What do you SEE happening?”",
                    "“Show me a thumbs up if you think the water will move. Thumbs down if it won’t!”",
                    "“Whoa — look at that color sneaking across the bridge! What two colors made that new color?”",
                    "“Great noticing, friend! That’s called CAPILLARY ACTION — a big word for tiny climbing water.”"
                  ],
                  challenge: "Older campers predict the EXACT color order in cups #2, #4, and #6 and use a stopwatch to time how long it takes for color to first appear in each."
                }
              ]
            },
            {
              id: "w1-mon-library",
              theme: "lavender",
              icon: "📚",
              eyebrow: "Library Expedition",
              title: "Build It Strong!",
              time: "1:30 – 3:30 PM",
              activities: [
                {
                  badge: "Literacy + Engineering",
                  title: "Story-Powered House Challenge",
                  hook: "“The Big Bad Wolf is coming — and YOU are the engineer who has to build a house that won’t blow down! First, let’s read what happened to the three pigs…”",
                  steps: [
                    "Gather kids on the rug. Read aloud: ‘The Three Little Pigs’ (any picture-book version).",
                    "After the story, ask: ‘Which house was strongest? Why?’ Chart kid answers on a flip pad.",
                    "Move to tables. Each kid gets ONE bag with straws, ONE with popsicle sticks, ONE with mini blocks.",
                    "Challenge: Build 3 small houses (one of each material) on a paper plate.",
                    "Test each house with the ‘Wolf’ (a small battery hand-fan or hair dryer on low).",
                    "Record results: ✏️ Which house stood up? Draw the winner on the worksheet.",
                    "Group share: Each kid shows their strongest house and tells WHY it worked."
                  ],
                  supplies: [
                    "‘The Three Little Pigs’ picture book (library copy)",
                    "Plastic drinking straws (1 box)",
                    "Jumbo popsicle sticks (1 bag)",
                    "Mega Bloks or duplo bricks (1 tub)",
                    "Paper plates (10)",
                    "Battery-powered hand fan (the ‘wolf’)",
                    "Engineer worksheet + pencils",
                    "Flip-chart paper + marker"
                  ],
                  script: [
                    "“Snuggle in close, friends — we’re going on a STORY adventure!”",
                    "“Engineer ears on! What did the brick house do that the straw house couldn’t?”",
                    "“Builders ready? Show me your strong-house pose!”",
                    "“Whoooo, here comes the wolf-wind! Hold your breath… is your house standing?”",
                    "“High five if your house was the WINNER! What made it strong?”"
                  ],
                  challenge: "Older campers build a 4th HYBRID house combining all 3 materials AND a real roof — then test it against the fan on HIGH speed."
                }
              ]
            }
          ]
        },

        tue: {
          label: "Tuesday",
          segments: [
            {
              id: "w1-tue-idealab",
              theme: "pink",
              icon: "🗼",
              eyebrow: "Idea Lab",
              title: "Marshmallow Sky Towers",
              time: "10:40 – 11:50 AM",
              activities: [
                {
                  badge: "Engineering · Module 2",
                  title: "How Tall Can YOU Go?",
                  hook: "“Architects, today’s mission is HUGE — like, sky-scraping huge! You have squishy marshmallows and tiny toothpicks. Can your team build a tower taller than a juice box?”",
                  steps: [
                    "Put kids in pairs. Give each pair a paper plate ‘worksite.’",
                    "Hand out 30 mini marshmallows + 30 toothpicks per pair.",
                    "Show one example: 3 marshmallows + 3 toothpicks = a triangle. Explain triangles are SUPER strong.",
                    "Set a 15-minute build timer (use a visual timer kids can see).",
                    "Halfway through, do a ‘pause and peek’ — pairs walk around to see ideas.",
                    "When timer dings: STOP. Measure each tower with a juice-box ruler.",
                    "Take a photo of every team with their tower — for the Camper Journal this afternoon!"
                  ],
                  supplies: [
                    "Mini marshmallows (1 large bag)",
                    "Toothpicks, round (1 box)",
                    "Paper plates (10)",
                    "Visual countdown timer",
                    "Juice box (for measuring)",
                    "Camera or tablet (photos go in the Camper Journal!)",
                    "Wet wipes (sticky fingers!)"
                  ],
                  script: [
                    "“Engineer the third! What strong shape did we just make? That’s right — a TRIANGLE!”",
                    "“Don’t eat the bricks! Marshmallows today are BUILDING materials, not snacks.”",
                    "“Wow, look at that wide bottom — that’s called a BASE. Bases keep towers from tipping.”",
                    "“Five, four, three, two, ONE — hands UP, towers DONE!”"
                  ],
                  challenge: "Older campers must build a FREE-STANDING tower taller than 12 inches with at least 3 triangles in the structure (no leaning on the table edge!)."
                }
              ]
            },
            {
              id: "w1-tue-craft",
              theme: "pink",
              icon: "📓",
              eyebrow: "Craft Corner",
              title: "Camper Journal + Digital Literacy Games",
              time: "1:30 – 3:30 PM",
              notice: "🔁 Two groups, two stations — split campers in half. Each group spends ~50 minutes at one station, then SWAP at 2:30 so everyone does both!",
              activities: [
                {
                  badge: "Station A · Camper Journal",
                  title: "Camper Journal — Day 1: Cover + First Photos",
                  hook: "“Authors and photographers, today we start your CAMPER JOURNAL — a special book where YOU are the writer, the artist, AND the photographer of your camp adventures! At the end of the week, you take it home to show your family everything you did!”",
                  steps: [
                    "Hand each kid a pre-stapled blank journal (8 pages, construction-paper cover).",
                    "Page 1 — COVER: Big bubble letters ‘MY STEAM SUMMER.’ Decorate with crayons + stickers.",
                    "Page 2 — ALL ABOUT ME: Self-portrait + STEAM Specialist scribes name, age, favorite color.",
                    "Page 3 — MONDAY: Glue in the printed Walking-Water photo. STEAM Specialist scribes 1 sentence: ‘I learned ___.’",
                    "Page 4 — TUESDAY: Glue in the Marshmallow Tower photo. Draw a triangle around it (triangles are STRONG!).",
                    "Add smile-or-frown stickers showing how each activity FELT.",
                    "Stack finished journals in the labeled ‘Camper Journal Bin’ for Thursday.",
                    "Free-draw any extra time on the ‘blank canvas’ page."
                  ],
                  supplies: [
                    "Pre-stapled blank journals (1 per camper)",
                    "Construction paper (assorted)",
                    "Glue sticks (4)",
                    "Washable crayons + markers (1 box per table)",
                    "Stickers: smile faces, frown faces, stars, animals",
                    "Printed photos from Mon + Tue (STEAM Specialist prints at lunch)",
                    "Tape (1 dispenser per table)",
                    "Camper name labels",
                    "Labeled ‘Camper Journal Bin’ (for storage til Thursday)"
                  ],
                  script: [
                    "“Authors and artists — it’s JOURNAL time! What does an author do? They TELL their story.”",
                    "“Your cover is the FIRST thing your family will see. Make it as bright as YOU!”",
                    "“Use your finger to find your name tag, then bring it to your page.”",
                    "“Photographers, what was your favorite part of marshmallow towers? Let’s tape THAT photo in!”",
                    "“Tell me ONE word about how Monday felt: silly? gooey? amazing?”"
                  ],
                  challenge: "Older campers write a 3-sentence paragraph on each page (not just one sentence) and add a Table of Contents on page 2."
                },
                {
                  badge: "Station B · Craft Corner",
                  title: "Write It, Measure It, Build It!",
                  hook: "“Writers, architects, AND diorama designers — today’s station has THREE big jobs: write a mini story book, measure with a ruler, and build a tiny 3D world you can hold in your hands!”",
                  steps: [
                    "WRITING BOOKS: Fold 4 sheets of paper in half and staple to make an 8-page mini book. This is YOUR story about your camp adventures!",
                    "Page 1 — COVER: Write your title + your name as author. Decorate with crayons.",
                    "Pages 2–5 — STORY PAGES: Write or dictate at least one sentence per page and draw an illustration. What happened at camp today?",
                    "Page 6 — THE END: Draw your favorite camp moment so far.",
                    "MEASURING WITH RULERS: Use a ruler to measure 3 objects at your table (pencil, book, journal). Write each measurement on your tally sheet in inches AND centimeters!",
                    "DIORAMAS: Use your pre-folded shoebox half or cardstock box to build a 3D mini-scene from your story. Add characters, a setting backdrop, and at least 1 labeled measuring note (‘This tree is 4 inches tall!’).",
                    "SHARE: Hold up your diorama and read one sentence from your mini book to the group!"
                  ],
                  supplies: [
                    "White paper (4 sheets per camper, for mini books)",
                    "Ruler (1 per camper)",
                    "Measurement tally sheet (printed, 1 per camper)",
                    "Shoebox halves or pre-folded cardstock boxes (1 per camper)",
                    "Washable crayons + markers",
                    "Glue sticks + tape (1 dispenser per table)",
                    "Safety scissors",
                    "Small diorama supplies: tissue paper scraps, toothpicks, sticker characters, mini foam trees",
                    "Stapler for mini books (STEAM Specialist use)"
                  ],
                  script: [
                    "“Authors — your mini book is YOUR story, in YOUR words. Even ONE sentence per page makes a REAL book!”",
                    "“Rulers measure in inches AND centimeters — look at both sides! What number is the pencil closest to?”",
                    "“Your diorama is a tiny world YOU built — tell me: who lives in it? What are they doing?”",
                    "“Read me one line from your story in your LOUDEST author voice — this is your publishing moment!”"
                  ],
                  challenge: "Older campers write 3 sentences per story page (not just one), measure 5 objects and calculate which is longest vs. shortest, AND add a labeled map to their diorama showing where each scene takes place."
                }
              ]
            }
          ]
        },

        wed: {
          label: "Wednesday",
          segments: [
            {
              id: "w1-wed-idealab",
              theme: "green",
              icon: "💧",
              eyebrow: "Idea Lab",
              title: "Sink or Float Splash Lab",
              time: "10:40 – 11:50 AM",
              activities: [
                {
                  badge: "Science · Module 3",
                  title: "Predict, Splash, Discover!",
                  hook: "“Scientists, our giant tub of water is feeling LONELY. Today we fill it with mystery objects and ask the BIG question — will it SINK to the bottom or FLOAT on top? You decide first, then we test!”",
                  steps: [
                    "Fill the tub ¾ full with water. Lay towels under and around it.",
                    "Show kids the ‘Sink or Float’ chart — 2 columns, big icons.",
                    "Pull objects out of the Mystery Bag one at a time (cork, penny, sponge, Lego, leaf, key, ping-pong ball, apple slice).",
                    "BEFORE testing each: kids vote with thumbs (up = float, down = sink).",
                    "Drop the object in. Cheer for both outcomes. Mark the chart.",
                    "Pattern hunt: ‘What do all the floaters have in common?’ Talk about heavy vs. light.",
                    "Bonus: Give each kid a ball of foil. Can they make it FLOAT? Can they make it SINK?"
                  ],
                  supplies: [
                    "Large plastic tub (clear if possible)",
                    "Old towels (4)",
                    "Mystery Bag with: cork, penny, sponge, Lego, leaf, key, ping-pong ball, apple slice",
                    "‘Sink or Float’ chart on poster board",
                    "Aluminum foil squares (1 per kid)",
                    "Pitcher to refill tub",
                    "Sharpie + sticky dots for chart"
                  ],
                  script: [
                    "“Hypothesis time! That’s scientist-talk for ‘best guess.’”",
                    "“One, two, THREE — splash! Was your guess right?”",
                    "“Floaters and sinkers, line up! Let’s sort our discoveries.”",
                    "“Hmm, the foil BALL sank but the foil BOAT floated. Why do you think that is?”"
                  ],
                  challenge: "Older campers design a foil BOAT to hold the most pennies — count, rank, and graph everyone’s boats from highest to lowest."
                }
              ]
            },
            {
              id: "w1-wed-park",
              theme: "green",
              icon: "🌳",
              eyebrow: "Park Lab",
              title: "Nature Bridge Builders",
              time: "1:30 – 3:30 PM",
              activities: [
                {
                  badge: "Outdoor Engineering",
                  title: "Cross the Tiny Canyon!",
                  hook: "“Park Engineers, the BUGS need our help! There’s a tiny ‘canyon’ in the dirt and they can’t get across. Use sticks, leaves, and pebbles to build a bridge strong enough for a toy bug to walk over!”",
                  steps: [
                    "At the park, gather kids in a shady spot for a safety talk (boundaries, buddy system, what NOT to touch).",
                    "Hand out reusable tote bags. 5-minute ‘Nature Treasure Hunt’: collect 5 sticks, 5 leaves, 5 pebbles each.",
                    "Walk to the build zone. STEAM Specialist draws a 6-inch ‘canyon’ in dirt with a stick.",
                    "Each kid (or pair) builds a bridge across using their gathered materials only.",
                    "Test it! Roll a small toy car or walk a plastic bug across.",
                    "Engineer share-out: ‘What worked? What broke?’ Try again.",
                    "Tuck a single small leaf or pebble in your pocket — it’s for the Camper Journal tomorrow!",
                    "Leave No Trace: scatter all OTHER materials back where they came from. Pack out trash."
                  ],
                  supplies: [
                    "10 small reusable tote bags",
                    "First-aid kit + sunscreen + bug spray",
                    "Water bottles (1 per kid)",
                    "Plastic toy bugs or small toy cars (8)",
                    "Park permit / supervisor radio",
                    "Backup snack",
                    "Hand sanitizer",
                    "1 zip bag per kid (to bring back ONE journal keepsake)"
                  ],
                  script: [
                    "“Park rules first! Show me where our boundary is. Point with me.”",
                    "“Find a friend! Park engineers ALWAYS use the buddy system.”",
                    "“Look down low — what could be a bridge piece? A long stick? A flat rock?”",
                    "“Test, don’t stress! If your bridge breaks, that’s called LEARNING. Try again!”",
                    "“Pick ONE tiny treasure to take back — it’s going in your Camper Journal!”",
                    "“Leave No Trace — let’s give nature back her treasures before we go.”"
                  ],
                  challenge: "Older campers must build a bridge that holds 5 pennies AND spans at least 8 inches — measure the span with a ruler before testing!"
                }
              ]
            }
          ]
        },

        thu: {
          label: "Thursday",
          segments: [
            {
              id: "w1-thu-idealab",
              theme: "lavender",
              icon: "🌀",
              eyebrow: "Idea Lab",
              title: "Paper Plate Marble Mazes",
              time: "10:40 – 11:50 AM",
              activities: [
                {
                  badge: "Math + Engineering · Module 4",
                  title: "Design YOUR Maze!",
                  hook: "“Maze masters, here’s your mission: design a twisty, turny, ZIG-ZAGGY path on a paper plate so a marble has to roll allllll the way to the finish line. Every maze in the world starts with YOU drawing the first line!”",
                  steps: [
                    "Give each kid 1 paper plate, 1 marker, and 4 pre-cut paper-strip ‘walls.’",
                    "Together, draw a big START circle on one side, FINISH star on the other.",
                    "Demo a simple maze: tape 1 strip across, 1 across the other way (zig-zag).",
                    "Kids design their own walls — encourage curves, dead-ends, and bridges.",
                    "Tape walls down. (STEAM Specialist helps with tape for younger kiddos.)",
                    "Test with a marble! Tilt the plate gently. Adjust walls if too easy or too hard.",
                    "Trade plates with a friend and try theirs. Cheer for finishers!",
                    "Snap a photo of every camper with their maze for the Camper Journal!"
                  ],
                  supplies: [
                    "Sturdy paper plates (1 per kid)",
                    "Pre-cut card-stock strips (~4 per kid, 1 inch tall)",
                    "Washable markers",
                    "Masking tape or painter’s tape (low-tack)",
                    "Marbles or small pom-poms (safer for younger campers!)",
                    "‘START’ and ‘FINISH’ stickers",
                    "Camera or tablet (photos for the Camper Journal!)"
                  ],
                  script: [
                    "“Designers, ready your markers! Where will your start be? Your finish?”",
                    "“Walls are like fences — they tell the marble which way it CAN’T go.”",
                    "“Test it! Roll the marble. Did it find the finish? If not, that’s a clue!”",
                    "“Trade and try! Be a kind tester — say something you LIKE about your friend’s maze.”"
                  ],
                  challenge: "Older campers design a 2-LEVEL maze (fold a card-stock tab as a ramp) and time their marble’s run with a stopwatch — fastest run wins!"
                }
              ]
            },
            {
              id: "w1-thu-craft",
              theme: "lavender",
              icon: "📓",
              eyebrow: "Craft Corner",
              title: "Camper Journal + Digital Literacy Games",
              time: "1:30 – 3:30 PM",
              notice: "🔁 Two groups, two stations — split campers in half, swap at 2:30. EVERY camper finishes their journal AND the Rainbow Math Hunt today!",
              activities: [
                {
                  badge: "Station A · Camper Journal",
                  title: "Camper Journal — Final Pages",
                  hook: "“Journal artists, today is the BIG DAY — we finish your story of the week and you take it HOME so your family can see EVERYTHING you made, learned, and laughed about!”",
                  steps: [
                    "Pull journals from the Camper Journal Bin. Hand each kid theirs.",
                    "Page 5 — WED: Tape in the leaf or pebble from yesterday’s park trip. STEAM Specialist scribes 1 sentence.",
                    "Page 6 — THU: Paste the marble-maze photo. Draw your maze design next to it!",
                    "Page 7 — ‘MY FAVORITE DAY’: Kids circle Mon/Tue/Wed/Thu and draw a picture of WHY.",
                    "Page 8 — AUTOGRAPHS: Walk around and have friends + Program Leaders sign each other’s books.",
                    "Inside cover: STEAM Specialist sticks a printed ‘Thanks for an amazing week!’ family note.",
                    "Pack journals in cubbies for pickup. CLEAN UP AS A TEAM — supplies back in bins."
                  ],
                  supplies: [
                    "All Camper Journals (from Tuesday’s bin)",
                    "Printed photos: marble-maze (1 per kid)",
                    "Park keepsakes from Wednesday (in zip bags)",
                    "Glue sticks + tape",
                    "Markers + crayons",
                    "Pre-printed family thank-you notes (1 per kid)",
                    "Autograph stickers (gold stars work great)",
                    "Camper name labels"
                  ],
                  script: [
                    "“This week we LEARNED, we BUILT, we LAUGHED — and it’s ALL right here in your journal.”",
                    "“Find a friend, ask: ‘Will you sign my journal?’ in your kindest voice.”",
                    "“Your turn to be the AUTHOR — tell me ONE thing you’ll show your family.”",
                    "“Clean up as a TEAM! Show me your fastest cleanup pose!”"
                  ],
                  challenge: "Older campers write a paragraph CAPTION under each photo and add a ‘What I Learned This Week’ reflection page at the very end."
                },
                {
                  badge: "Station B · Craft Corner",
                  title: "Rainbow Math Hunt + Sort",
                  hook: "“Detective mathematicians, today we hunt for a rainbow — but not just any rainbow! A COUNTING rainbow! Find ONE red, TWO orange, THREE yellow… can you count all the way to SEVEN?”",
                  steps: [
                    "Set the boundary FIRST: ‘You may hunt anywhere from the door to the fence — STAY where I can see you.’",
                    "Each kid (or pair) gets a Rainbow Math Hunt card: 1 red, 2 orange, 3 yellow, 4 green, 5 blue, 6 purple, 7 pink.",
                    "10-minute hunt timer. Find the EXACT amount of each color.",
                    "Bring finds back, lay them out on the table by color.",
                    "COUNT TOGETHER as a group: ‘1 red! 1, 2 oranges! 1, 2, 3 yellows!’ Touch each item as you count.",
                    "COMPARE: ‘Which color did we find the MOST of? FEWEST?’ Hold up matching cards.",
                    "Make a giant ‘RAINBOW NUMBER LINE’ on the table — line items up from 1 (red) to 7 (pink).",
                    "Snap a team photo for the Camper Journal!"
                  ],
                  supplies: [
                    "Pre-printed Rainbow Math Hunt cards (1 per kid or pair)",
                    "Small bucket per camper (or per pair)",
                    "Visual countdown timer",
                    "‘MOST / FEWEST’ picture cards",
                    "Painter’s tape (to mark the rainbow number line on the table)",
                    "Camera or tablet (photos for the Camper Journal!)",
                    "Clipboard + pencil for tally"
                  ],
                  script: [
                    "“Detective math ears ON! Today our hunt is ALSO a counting mission!”",
                    "“Stay with your partner — TWO mathematicians are stronger than one!”",
                    "“Count them out LOUD: one… two… THREE yellows!”",
                    "“Look at our number line — the colors get MORE and MORE as we go!”",
                    "“Show me your MOST card. Show me your FEWEST card!”"
                  ],
                  challenge: "Older campers tally totals on a clipboard and graph them as a BAR CHART on poster paper — then label which color is the MODE (most found)."
                }
              ]
            }
          ]
        }
      }
    },

    /* ============================================================
       WEEK 2 — Creative STEAM
       Theme: imagination, art-meets-science, invent + design.
       ============================================================ */
    week2: {
      id: "week2",
      label: "Week 2",
      title: "Creative STEAM",
      tagline: "Walk-In Ready · Ages 5–11 · Week 2: Creative STEAM",

      days: {
        mon: {
          label: "Monday",
          segments: [
            {
              id: "w2-mon-idealab",
              theme: "orange",
              icon: "🎨",
              eyebrow: "Idea Lab",
              title: "Salt + Watercolor Magic",
              time: "10:40 – 11:50 AM",
              activities: [
                {
                  badge: "Art + Science · Module 1",
                  title: "Painting Without a Paintbrush!",
                  hook: "“Artists and scientists, today’s a SPECIAL day — you’ll paint without ever picking up a paintbrush! How? With glue, salt, and one tiny dropper of color. Watch what happens when they meet…”",
                  steps: [
                    "Give each kid 1 black or dark cardstock sheet on a tray.",
                    "Squeeze a glue design (a heart, swirl, name, anything) — keep glue lines THICK.",
                    "Sprinkle table salt over ALL the glue. Tilt the paper to dump the extra salt back into a bowl.",
                    "Demo the magic: Use a pipette to drop ONE color onto the salt line. Watch the color RUN!",
                    "Kids try it — encourage 3 different colors per painting.",
                    "Set finished pieces flat to dry on a windowsill or drying rack.",
                    "Cleanup: salt into trash bowl, droppers into rinse cup, wipe trays.",
                    "Snap a photo of every kid with their salt painting — for the Camper Journal!"
                  ],
                  supplies: [
                    "Black or dark cardstock (1 per kid + extras)",
                    "White school glue (3 bottles)",
                    "Table salt (1 large container)",
                    "Liquid watercolors OR food coloring + water",
                    "Pipettes / eye droppers (10)",
                    "Trays or baking sheets (1 per kid)",
                    "Small bowls + paper towels",
                    "Drying rack or windowsill space",
                    "Camera or tablet (photos for the Camper Journal!)"
                  ],
                  script: [
                    "“Artists, today the SALT is your paintbrush — isn’t that wild?”",
                    "“Watch closely — what happens when the color hits the salt?”",
                    "“The color is TRAVELING along the glue line! Scientists call that ABSORBING.”",
                    "“Three colors max so we don’t end up with mud-paintings — try red, then yellow, then blue!”"
                  ],
                  challenge: "Older campers create a COLOR WHEEL using only the 3 primary colors and predict where orange, green, and purple will form when colors meet."
                }
              ]
            },
            {
              id: "w2-mon-library",
              theme: "lavender",
              icon: "📚",
              eyebrow: "Library Expedition",
              title: "‘The Dot’ — Make Your Mark!",
              time: "1:30 – 3:30 PM",
              activities: [
                {
                  badge: "Literacy + Art",
                  title: "Read, Make, Sign Your Dot",
                  hook: "“Today’s book is about a girl named Vashti who said ‘I CAN’T draw!’ — until her teacher asked her to make ONE little dot. By the end, you’ll see what one dot can become…”",
                  steps: [
                    "Gather on the rug. Read aloud: ‘The Dot’ by Peter H. Reynolds.",
                    "After the story, ask: ‘What did Vashti learn? What was she GOOD at?’ Chart answers on a flip pad.",
                    "Move to tables. Each kid gets 1 white circle (cut from cardstock) and a tray of art supplies.",
                    "Challenge: Make YOUR dot — but make it the most amazing dot in the world. Markers, dots of paint, tissue collage, glitter glue — anything!",
                    "When dots are done, sign your name big at the bottom (just like Vashti).",
                    "Tape every dot to a long banner of butcher paper labeled ‘OUR GALLERY.’",
                    "Walk-around art show: each kid stands by their dot and tells one thing they LIKE about it."
                  ],
                  supplies: [
                    "‘The Dot’ by Peter H. Reynolds (library copy)",
                    "Pre-cut white cardstock circles (8 inches across)",
                    "Markers, crayons, washable paint + brushes",
                    "Glitter glue, sequins, tissue paper scraps",
                    "Glue sticks",
                    "Long roll of butcher paper for the ‘gallery’ banner",
                    "Painter’s tape"
                  ],
                  script: [
                    "“Snuggle in — story time! Eyes on me, ears wide open.”",
                    "“Vashti THOUGHT she couldn’t draw — but she made ONE dot. Just one!”",
                    "“There are NO wrong dots in this gallery, friends. Make YOUR mark!”",
                    "“Sign your name big and proud — every artist signs their work!”",
                    "“Walk like a museum visitor — hands behind your back, eyes wide, voice quiet.”"
                  ],
                  challenge: "Older campers write a 3-sentence ‘What I’m great at’ note next to their dot, OR turn the dot into a story-scene with a title."
                }
              ]
            }
          ]
        },

        tue: {
          label: "Tuesday",
          segments: [
            {
              id: "w2-tue-idealab",
              theme: "pink",
              icon: "🦄",
              eyebrow: "Idea Lab",
              title: "Invent-a-Creature Lab",
              time: "10:40 – 11:50 AM",
              activities: [
                {
                  badge: "Imagination · Module 2",
                  title: "Mix, Match, Create a NEW Animal!",
                  hook: "“Inventors, the world has lions, sharks, and butterflies… but it does NOT yet have a PURPLE-WINGED-TURTLE-PUPPY! That’s YOUR job today. Today YOU invent an animal nobody has ever seen!”",
                  steps: [
                    "Pre-cut 3 stacks of cards: HEAD cards, BODY cards, LEG/TAIL cards (animal pictures from magazines or pre-printed).",
                    "Each kid pulls 1 card from each stack — randomly. Surprise!",
                    "Tape the 3 cards to a sheet of paper to plan the creature.",
                    "Draw your invented creature — combine the parts however you want!",
                    "Name it! STEAM Specialist scribes the name BIG on the page (e.g. ‘SHARKAFLY’).",
                    "Each kid shares with the group: ‘What does it eat? Where does it live? What sound does it make?’",
                    "Hang creatures on the ‘Invented Animals Zoo’ wall.",
                    "Snap a photo of every camper with their creature — for the Camper Journal!"
                  ],
                  supplies: [
                    "Pre-cut animal-part cards (heads, bodies, legs/tails)",
                    "White paper (1 per kid)",
                    "Tape or glue sticks",
                    "Crayons + markers (lots of colors!)",
                    "Painter’s tape for the ‘Zoo’ wall",
                    "Big bold marker (STEAM Specialist scribe)",
                    "Camera or tablet (photos for the Camper Journal!)"
                  ],
                  script: [
                    "“Inventors, no rules today — the WILDER your animal, the better!”",
                    "“What does it EAT? Where does it LIVE? What sound does it MAKE?”",
                    "“Three claps for that name — SHAR-KA-FLY! Let me hear it!”",
                    "“Welcome to our zoo, friends — a zoo full of animals nobody has EVER seen!”"
                  ],
                  challenge: "Older campers write a HABITAT card for their creature — what it eats, where it sleeps, who its predators are, and one special adaptation."
                }
              ]
            },
            {
              id: "w2-tue-craft",
              theme: "pink",
              icon: "📓",
              eyebrow: "Craft Corner",
              title: "Camper Journal + Digital Literacy Games",
              time: "1:30 – 3:30 PM",
              notice: "🔁 Two groups, two stations — split campers in half. Each group spends ~50 minutes at one station, then SWAP at 2:30 so everyone does both!",
              activities: [
                {
                  badge: "Station A · Camper Journal",
                  title: "Camper Journal — Day 1: Imagination Cover",
                  hook: "“Authors and photographers, today we start your CAMPER JOURNAL — a special book all about your CREATIVE adventures! At the end of the week, you take it home to show your family every wild idea you made!”",
                  steps: [
                    "Hand each kid a pre-stapled blank journal (8 pages, construction-paper cover).",
                    "Page 1 — COVER: ‘MY CREATIVE SUMMER.’ Decorate with stamps, stickers, or markers.",
                    "Page 2 — ALL ABOUT MY IMAGINATION: Kids draw their happy place. STEAM Specialist scribes: ‘When I close my eyes I see…’",
                    "Page 3 — MONDAY: Tape in a SMALL piece of yesterday’s salt painting (cut a corner off!).",
                    "Page 4 — TUESDAY: Tape in the printed photo of their invented creature + write its NAME.",
                    "Add smile-or-frown stickers showing how each activity FELT.",
                    "Stack finished journals in the labeled ‘Camper Journal Bin’ for Thursday.",
                    "Free-draw any extra time on the ‘blank canvas’ page."
                  ],
                  supplies: [
                    "Pre-stapled blank journals (1 per camper)",
                    "Construction paper (assorted)",
                    "Glue sticks + tape (1 per table)",
                    "Crayons, markers, stamps, stickers",
                    "Printed creature photos (STEAM Specialist prints at lunch)",
                    "Salt-painting scraps from Monday",
                    "Camper name labels",
                    "Labeled ‘Camper Journal Bin’ (for storage til Thursday)"
                  ],
                  script: [
                    "“Authors and artists — it’s JOURNAL time! What does an author do? They TELL their story.”",
                    "“Your cover is the FIRST thing your family will see. Make it as bright as YOU!”",
                    "“Close your eyes — what do you SEE? That’s your imagination! Now draw it.”",
                    "“Tell me — what was your favorite part of inventing creatures?”"
                  ],
                  challenge: "Older campers write a multi-sentence ‘All About My Imagination’ entry and design a custom mini-title page before each daily section."
                },
                {
                  badge: "Station B · Craft Corner",
                  title: "Creature Counting Lab",
                  hook: "“Math inventors, this morning you invented WILD creatures — now let’s give them MATH bodies! Roll the dice and let the NUMBERS decide what your creature looks like! Five eyes? Eight legs? Roll and see!”",
                  steps: [
                    "Each kid gets a sheet of paper, a crayon set, and a pair of dice.",
                    "Roll #1 — count the dots. That’s how many EYES your creature has!",
                    "Roll #2 — count the dots. That’s how many LEGS!",
                    "Roll #3 — count the dots. That’s how many SPOTS!",
                    "Roll #4 — that’s how many TEETH!",
                    "DRAW your dice-creature with all the parts the numbers gave you.",
                    "Compare with a friend: ‘Whose has the MOST eyes? FEWEST legs?’ Use fingers to count!",
                    "Class share: count ALL the legs in the room together. STEAM Specialist tracks the number line on a clipboard."
                  ],
                  supplies: [
                    "White paper (1 per kid)",
                    "Crayons or markers",
                    "1 pair of dice per kid (foam dice are great for little hands)",
                    "‘MOST / FEWEST’ picture cards",
                    "Big counting clipboard (STEAM Specialist)",
                    "Number-line poster (1 to 12) on the wall"
                  ],
                  script: [
                    "“Mathematicians AND inventors today — count your dice DOTS, then DRAW!”",
                    "“Five eyes? WOW! Where will you put them — top, bottom, sides?”",
                    "“Compare with a friend: who has MORE? Use your fingers to count!”",
                    "“Let’s count ALL the legs in this room. Ready? One, two, THREE…”"
                  ],
                  challenge: "Older campers roll 3 dice and either ADD or MULTIPLY the results — then make a data table comparing every classmate’s creature stats."
                }
              ]
            }
          ]
        },

        wed: {
          label: "Wednesday",
          segments: [
            {
              id: "w2-wed-idealab",
              theme: "green",
              icon: "🥛",
              eyebrow: "Idea Lab",
              title: "Magic Milk Color Explosion",
              time: "10:40 – 11:50 AM",
              activities: [
                {
                  badge: "Science + Art · Module 3",
                  title: "Watch Colors Run for Their Lives!",
                  hook: "“Color scientists, today milk is going to BURST into a rainbow right in front of your eyes — and we only need ONE drop of dish soap to make the magic happen!”",
                  steps: [
                    "Pour milk into a shallow plate (just enough to cover the bottom). One plate per pair.",
                    "Add 1 drop each of red, blue, yellow, and green food coloring — close together in the middle.",
                    "Predict! ‘What will happen when I add ONE drop of soap?’ Take guesses.",
                    "Dip a cotton swab in dish soap, then touch the center of the milk. WATCH!",
                    "Colors will explode outward, swirl, and dance. Don’t stir — just watch.",
                    "Try touching another spot with a fresh soapy swab. New explosion!",
                    "Big wonder question: ‘Why do you think the soap pushes the colors away?’ (Soap breaks the milk’s skin — surface tension!)"
                  ],
                  supplies: [
                    "Whole milk (1 carton — full fat works best!)",
                    "Shallow plates (5)",
                    "Food coloring (red, blue, yellow, green)",
                    "Cotton swabs (1 box)",
                    "Dish soap (small bottle)",
                    "Paper towels",
                    "Trays under plates (catch drips)"
                  ],
                  script: [
                    "“Eyes ON the milk — don’t blink, you might miss it!”",
                    "“Watch what one tiny drop of soap can do!”",
                    "“Whoa — did you SEE that? The colors are RUNNING away from the soap!”",
                    "“Scientists call milk’s top a ‘skin’ — and soap pops the skin to make the magic!”"
                  ],
                  challenge: "Older campers run 3 trials — cold milk, warm milk, and water — and record the results in a chart to find which ‘pops’ the fastest."
                }
              ]
            },
            {
              id: "w2-wed-park",
              theme: "green",
              icon: "🌿",
              eyebrow: "Park Lab",
              title: "Nature Sculpture Studio",
              time: "1:30 – 3:30 PM",
              activities: [
                {
                  badge: "Outdoor Art + Engineering",
                  title: "Build with What Nature Gives You",
                  hook: "“Park artists, the park is your studio today — and you don’t need glue, scissors, or paint! Just sticks, leaves, rocks, and pinecones. Can you make a piece of art using only what you find?”",
                  steps: [
                    "Gather kids in a shady spot. Safety talk: boundaries, buddy system, what NOT to touch.",
                    "Show 2 example sculptures: a stacked-rock tower, and a leaf rainbow on the ground.",
                    "Send pairs on a 5-minute ‘material hunt’ with a tote bag.",
                    "Pick a flat patch of dirt or grass. Each pair builds ONE sculpture using only their finds.",
                    "STEAM Specialist walks around taking photos for the Camper Journal.",
                    "Gallery walk! Pairs visit each other’s sculptures and share one thing they NOTICED.",
                    "Tuck a single small leaf or pebble in your zip bag — it’s for tomorrow’s journal page!",
                    "Leave No Trace: scatter all OTHER materials back where they came from."
                  ],
                  supplies: [
                    "10 small reusable tote bags",
                    "First-aid kit + sunscreen + bug spray",
                    "Water bottles (1 per kid)",
                    "Camera or tablet (photos for the Camper Journal!)",
                    "Park permit / supervisor radio",
                    "Backup snack",
                    "Hand sanitizer",
                    "1 zip bag per kid (for the journal keepsake)"
                  ],
                  script: [
                    "“Park rules first! Show me where our boundary is. Point with me.”",
                    "“Find a friend! Park artists ALWAYS use the buddy system.”",
                    "“Look UP, look DOWN, look all around — what could be ART?”",
                    "“No two sculptures will look the same — that’s called BEING ORIGINAL.”",
                    "“Pick ONE tiny treasure to take back — it’s going in your Camper Journal!”",
                    "“Leave No Trace — let’s give nature back her treasures before we go.”"
                  ],
                  challenge: "Older campers must build using a STRICT design rule — perfect symmetry, a repeating color pattern, OR ‘tallest possible’ — and explain their rule on the gallery walk."
                }
              ]
            }
          ]
        },

        thu: {
          label: "Thursday",
          segments: [
            {
              id: "w2-thu-idealab",
              theme: "lavender",
              icon: "🤖",
              eyebrow: "Idea Lab",
              title: "Cardboard Robot Builders",
              time: "10:40 – 11:50 AM",
              activities: [
                {
                  badge: "Engineering + Art · Module 4",
                  title: "Build Your Own Junk-Box Robot!",
                  hook: "“Inventors, before us is a giant pile of recycling — but to a STEAM Explorer this is NOT trash. This is a giant pile of ROBOT PARTS! Today you’ll build a robot nobody has ever built before!”",
                  steps: [
                    "Lay all the recycled materials in the middle of the table (a ‘Robot Buffet’).",
                    "Each kid grabs ONE big body piece (a small box or tube), then 4 smaller pieces.",
                    "Use masking tape (lots of it!) to attach the parts. Program Leaders help with tricky spots.",
                    "Decorate with markers, googly eyes, foil, pipe cleaners — give your robot a FACE.",
                    "Name your robot. STEAM Specialist writes the name on a tape ‘name tag.’",
                    "Robot parade! Each kid walks their robot around and shares its NAME and SUPERPOWER.",
                    "Photo time for the Camper Journal!"
                  ],
                  supplies: [
                    "Clean recycled boxes, tubes, bottle caps, egg cartons",
                    "Masking tape (lots — 4 rolls)",
                    "Markers (chunky, washable)",
                    "Googly eyes (1 jar)",
                    "Pipe cleaners + foil scraps",
                    "Camper name labels + tape",
                    "Camera or tablet (photos for the Camper Journal!)"
                  ],
                  script: [
                    "“Builder pose, ready! Today recycling becomes ROBOTS.”",
                    "“Use your tape like a SUPERPOWER — wrap, stick, repeat!”",
                    "“Tell me — what is your robot’s SUPERPOWER? Can it fly? Make pancakes?”",
                    "“Robots, MARCH! Show your robot off in the parade!”"
                  ],
                  challenge: "Older campers must add at least ONE moving part — spinning wheels, swinging arms, or a rubber-band spring — and explain how it works."
                }
              ]
            },
            {
              id: "w2-thu-craft",
              theme: "lavender",
              icon: "📓",
              eyebrow: "Craft Corner",
              title: "Camper Journal + Digital Literacy Games",
              time: "1:30 – 3:30 PM",
              notice: "🔁 Two groups, two stations — split campers in half, swap at 2:30. EVERY camper finishes their journal AND the Robot Math Station today!",
              activities: [
                {
                  badge: "Station A · Camper Journal",
                  title: "Camper Journal — Final Pages",
                  hook: "“Journal artists, today is the BIG DAY — we finish your story of the week and you take it HOME so your family can see all your CREATIVE adventures!”",
                  steps: [
                    "Pull journals from the Camper Journal Bin. Hand each kid theirs.",
                    "Page 5 — WED: Tape in the leaf or pebble from yesterday’s park sculpture. STEAM Specialist scribes 1 sentence.",
                    "Page 6 — THU: Paste the robot photo + write your robot’s NAME and SUPERPOWER.",
                    "Page 7 — ‘MY FAVORITE DAY’: Kids circle Mon/Tue/Wed/Thu and draw a picture of why.",
                    "Page 8 — AUTOGRAPHS: Walk around and have friends + Program Leaders sign each other’s books.",
                    "Inside cover: STEAM Specialist sticks a printed ‘Thanks for an amazing CREATIVE week!’ family note.",
                    "Pack journals in cubbies for pickup. CLEAN UP AS A TEAM!"
                  ],
                  supplies: [
                    "All Camper Journals (from Tuesday’s bin)",
                    "Printed robot photos (1 per kid)",
                    "Park keepsakes from Wednesday (in zip bags)",
                    "Glue sticks + tape",
                    "Markers + crayons",
                    "Pre-printed family thank-you notes",
                    "Autograph stickers",
                    "Camper name labels"
                  ],
                  script: [
                    "“This week we IMAGINED, we BUILT, we INVENTED — and it’s ALL right here in your journal.”",
                    "“Find a friend, ask: ‘Will you sign my journal?’ in your kindest voice.”",
                    "“Your turn to be the AUTHOR — tell me ONE thing you’ll show your family.”",
                    "“Clean up as a TEAM! Show me your fastest cleanup pose!”"
                  ],
                  challenge: "Older campers write a paragraph CAPTION under each photo and add a ‘What I Imagined This Week’ reflection page at the very end."
                },
                {
                  badge: "Station B · Craft Corner",
                  title: "Sort, Count & Pattern Station",
                  hook: "“Math engineers, yesterday’s recycling pile was full of robot parts — today it’s full of MATH challenges! Sort, count, and pattern your way through the robot junk pile!”",
                  steps: [
                    "Dump the recycled materials in the middle of the table (caps, lids, tubes, scraps).",
                    "SHAPE SORT: separate items into 3 piles — circles, rectangles, triangles. STEAM Specialist checks!",
                    "SIZE SORT: now sort each pile into small / medium / large.",
                    "COUNT TOGETHER: ‘How many bottle caps are in our pile?’ Touch and count aloud.",
                    "PATTERN: string a cap necklace using big-hole caps and yarn — make an AB pattern (red-blue-red-blue).",
                    "NUMBER LINE: lay 1 small thing, then 2 medium things, then 3 large things — that’s a number line!",
                    "Class share: each kid points to their pile and SAYS the number. ‘I have FIVE caps!’"
                  ],
                  supplies: [
                    "Clean recycled materials (lots of bottle caps, lids, tubes)",
                    "Yarn or thick string for cap necklaces (1 per kid)",
                    "Shape-sort cards (circle/rectangle/triangle)",
                    "‘small / medium / large’ picture cards",
                    "Counting clipboard (STEAM Specialist)",
                    "Number-line poster (1 to 10) on the wall",
                    "Hole-punched caps (so yarn can thread through)"
                  ],
                  script: [
                    "“Mathematicians, sorting is a SUPERPOWER!”",
                    "“Count those caps — point at each ONE as you count!”",
                    "“Patterns are predictable — what color comes NEXT?”",
                    "“Show me your number line — one, two, THREE!”",
                    "“Tell me your number BIG and PROUD: ‘I have ___ caps!’”"
                  ],
                  challenge: "Older campers weigh each pile on a kitchen scale, measure cap diameters with a ruler, and graph the results as a BAR CHART."
                }
              ]
            }
          ]
        }
      }
    },

    week3: {
      id: "week3",
      label: "Week 3",
      title: "Sports Around the World",
      tagline: "Walk-In Ready · Ages 5–11 · Week 3: Sports Around the World",

      days: {
        mon: {
          label: "Monday",
          segments: [
            {
              id: "w3-mon-idealab",
              theme: "orange",
              icon: "🏅",
              eyebrow: "Idea Lab",
              title: "Sports Science Warm-Up",
              time: "10:40 – 11:50 AM",
              activities: [
                {
                  badge: "Welcome · Day 1 Kickoff",
                  title: "Welcome to Sports World!",
                  hook: "Freeze! Everyone in their BEST superhero athlete pose — hold it, hold it… GO!",
                  steps: [
                    "Gather the group in a circle",
                    "Ask: 'Name a sport — any sport!' — go around the circle fast",
                    "High-five welcome: everyone high-fives 3 new friends",
                    "Post the week banner: 'Sports Around the World'",
                    "Review the 4 Idea Lab rules — athletes need rules too!"
                  ],
                  supplies: [
                    "Week 3 banner",
                    "Name tags",
                    "High-five poster"
                  ],
                  script: [
                    "“Athletes, take your starting position — feet shoulder-width apart, arms wide!”",
                    "“Every sport in the world starts with ONE thing — can you guess? A TEAM!”",
                    "“This week we're traveling the globe through SPORTS. One new country every day!”",
                    "“Repeat after me: 'I am… a WORLD… ATHLETE!'”",
                    "“Are you ready? Let's PLAY!”"
                  ],
                  challenge: "Older campers lead the circle — they call on friends and repeat each sport name back with the country it's most popular in (e.g., 'Soccer — Brazil!')."
                },
                {
                  badge: "Ice Breaker",
                  title: "Reach & Freeze Counting Challenge",
                  hook: "Show me 10 jumping jacks! Count with me: one, two, three…",
                  steps: [
                    "Enrichment Specialist calls out a number 1–20",
                    "Everyone does that many jumping jacks, hops, or arm circles — counting out loud",
                    "Freeze! and hold the final pose",
                    "Next round: a camper can be the caller",
                    "End with a group stretch — reach to the sky, touch your toes"
                  ],
                  supplies: [
                    "Open floor space",
                    "Optional: number cards 1–20"
                  ],
                  script: [
                    "“Bodies awake! Show me your BIGGEST stretch — reach the ceiling!”",
                    "“I'm going to call a number. Your job: count EVERY rep out loud so the whole team hears!”",
                    "“Freeze like a champion trophy — and HOLD it!”",
                    "“Who wants to be the CALLER? Pick your number — make it tricky!”",
                    "“Give your body a big hug — you EARNED it, athlete!”"
                  ],
                  challenge: "Older campers call out an addition problem (e.g., '4 + 3') — teammates must solve it and do that many reps."
                },
                {
                  badge: "Science · Module 1",
                  title: "Forces + Flight — Why Does a Ball Move?",
                  hook: "Hold your ball up high. If I let go… what will happen? Let's find out!",
                  steps: [
                    "Give each pair a different ball (rubber, foam, yarn)",
                    "Drop each ball from the same height — observe which bounces highest",
                    "Roll balls across the table — which rolls farthest with one push?",
                    "Toss a ball up — watch the arc it makes",
                    "Record: draw the arc shape on whiteboards or paper"
                  ],
                  supplies: [
                    "Rubber ball",
                    "Foam ball",
                    "Yarn ball",
                    "Whiteboard or large paper",
                    "Markers"
                  ],
                  script: [
                    "“Who can tell me: what's pulling the ball DOWN every single time? That's right — GRAVITY!”",
                    "“Watch my arc — up, up, up… then what? DOWN! Gravity always wins.”",
                    "“Your turn! Give your ball ONE push and count how far it rolls.”",
                    "“Scientists call this FORCE — the push or pull that makes things move.”",
                    "“Every sport uses force. When you kick a soccer ball, YOU are the force!”"
                  ],
                  challenge: "Older campers measure the bounce height of each ball using a ruler held next to the wall — record results in a data table and rank balls from highest to lowest bouncer."
                }
              ]
            },
            {
              id: "w3-mon-library",
              theme: "yellow",
              icon: "📚",
              eyebrow: "Library",
              title: "Sports Around the World Museum",
              time: "1:00 – 2:00 PM",
              activities: [
                {
                  badge: "Library · Story + Explore",
                  title: "Sports Around the World Museum",
                  hook: "Museum visitors, put your hands behind your back — we're in the SPORTS HALL OF FAME!",
                  steps: [
                    "Read aloud a world sports picture book or show illustrated world sports cards",
                    "Lay out 6 World Sports cards: Soccer/Brazil, Cricket/India, Sumo/Japan, Hurling/Ireland, Capoeira/Brazil, Baseball/USA",
                    "Campers pick their favorite and stand by that card",
                    "Each group shares ONE fun fact from the card",
                    "Vote with sticky dots: which sport would you most want to try?"
                  ],
                  supplies: [
                    "World sports picture book OR printed sport cards (6)",
                    "Globe or world map poster",
                    "Sticky dot stickers (1 per camper)",
                    "Whiteboard for tally"
                  ],
                  script: [
                    "“Travelers, today we're visiting 6 countries WITHOUT leaving this room!”",
                    "“When I show each card, give me a thumbs-up if you've heard of that sport!”",
                    "“Cricket is HUGE in India — more popular than soccer. Wild, right?”",
                    "“Look at capoeira — is it a sport or a DANCE? It's BOTH!”",
                    "“Walk to your favorite sport card — show me your best fan pose!”"
                  ],
                  challenge: "Older campers write a 2-sentence fun-fact caption under their chosen sport card and read it aloud to the group like a real sports commentator."
                }
              ]
            }
          ]
        },

        tue: {
          label: "Tuesday",
          segments: [
            {
              id: "w3-tue-idealab",
              theme: "green",
              icon: "⚙️",
              eyebrow: "Idea Lab",
              title: "Olympiad Engineering — Design Your Game",
              time: "10:40 – 11:50 AM",
              activities: [
                {
                  badge: "Engineering · Module 2",
                  title: "Design Your Own Game!",
                  hook: "You have a hoop, a ball, and 5 feet of tape. Your mission: invent a game in 10 minutes. GO!",
                  steps: [
                    "Teams of 3–4 get materials: 1 hoop, 1 soft ball, tape, 2 cups",
                    "Rules the game must follow: has scoring, 2+ players, safe indoors",
                    "Teams spend 8 minutes designing — draw the 'court' on paper first",
                    "Playtest with a neighboring team",
                    "Share: each team presents their game name + 1 rule to the group"
                  ],
                  supplies: [
                    "Pool noodle or hula hoop (1 per group)",
                    "Soft foam ball (1 per group)",
                    "Painter's tape",
                    "Plastic cups (2 per group)",
                    "Paper for drawing the court"
                  ],
                  script: [
                    "“Engineers first PLAN, then BUILD, then TEST. Same order every time!”",
                    "“What's the name of your sport? Every sport needs a cool name — 10 seconds, GO!”",
                    "“I see a RULE being invented right now — someone just said 'no running.' That's great game design!”",
                    "“Playtest time! Try your neighbor's game — give them ONE kind note and ONE suggestion.”",
                    "“Champions: tell me ONE rule that made your game fair for everyone.”"
                  ],
                  challenge: "Older campers write a complete rule sheet — name, objective, how to score, 3 rules, how to win — on an index card, just like a real game designer."
                }
              ]
            },
            {
              id: "w3-tue-craft",
              theme: "lavender",
              icon: "🎨",
              eyebrow: "Craft Corner",
              title: "Camper Journal + Digital Literacy Games",
              time: "1:00 – 2:50 PM",
              notice: "Two groups, two stations — split campers in half. Each group spends ~50 minutes at one station, then SWAP at 2:00 so everyone does both!",
              activities: [
                {
                  badge: "Station A · Camper Journal",
                  title: "Day 1: My World Sports Page",
                  hook: "Artists AND athletes — your journal is your TROPHY today!",
                  steps: [
                    "Tape in the mini World Sports card of your favorite sport",
                    "Draw yourself playing that sport (stick figures are GREAT!)",
                    "Write or dictate: 'My favorite sport is ___ because ___'",
                    "Add the flag of that sport's home country using the reference sheet",
                    "Decorate the border with sports equipment doodles"
                  ],
                  supplies: [
                    "Camper Journal Bin",
                    "Mini World Sports cards (printed)",
                    "Country flag reference sheet",
                    "Glue sticks",
                    "Colored pencils + markers"
                  ],
                  script: [
                    "“Authors and artists — it's JOURNAL time!”",
                    "“Your journal page today is like a trading card — except YOU made it!”",
                    "“Use your BEST colors for the flag — look at the reference sheet!”",
                    "“Even if you can't spell the country name, try your best — authors always try!”",
                    "“Tell me: why did you pick THAT sport?”"
                  ],
                  challenge: "Older campers write 3 sentences — sport name, home country, and one fact they learned — then draw a mini map showing where that country sits on the globe."
                },
                {
                  badge: "Station B · Craft Corner",
                  title: "Sports Stats Station",
                  hook: "Sports teams keep SCORE — and today, YOU are the scorekeeper!",
                  steps: [
                    "Pair up — each pair gets 2 dice and a score sheet",
                    "Roll dice: highest number scores a 'point' for that round",
                    "Play 5 rounds — tally each player's wins with a tally mark",
                    "After 5 rounds: who has MORE? Count and compare",
                    "Bonus: add both dice together — whose total is the BIGGEST?"
                  ],
                  supplies: [
                    "Pair of dice (1 set per pair)",
                    "Printed score sheets or blank paper",
                    "Pencils",
                    "Comparison cards (MORE / FEWER / SAME)"
                  ],
                  script: [
                    "“Mathematicians, ready your scorecards! Every game needs a SCOREKEEPER.”",
                    "“Roll it! Who got the higher number? Circle that player's name!”",
                    "“Tally marks are the secret tool of every coach — one line per point, four then a slash!”",
                    "“After 5 rounds: count those tallies — who is the CHAMPION?”",
                    "“Sports math is just COUNTING in disguise — and you're already good at it!”"
                  ],
                  challenge: "Older campers calculate the TOTAL points scored across all 5 rounds and find the DIFFERENCE between the two players' scores — then write the subtraction equation."
                }
              ]
            }
          ]
        },

        wed: {
          label: "Wednesday",
          segments: [
            {
              id: "w3-wed-idealab",
              theme: "teal",
              icon: "🏹",
              eyebrow: "Idea Lab",
              title: "Science of Throwing + Catching",
              time: "10:40 – 11:50 AM",
              activities: [
                {
                  badge: "Science · Module 3",
                  title: "Arcs + Gravity — Science of Throwing",
                  hook: "Throw this scarf in the air — watch carefully! What shape does it make coming down?",
                  steps: [
                    "Demonstrate 3 throw angles: straight up, flat/horizontal, and at 45°",
                    "Campers predict which angle sends the ball farthest",
                    "Each camper throws a foam ball at low, medium, and high angles — observe each arc",
                    "Mark landing spots with sticky note flags",
                    "Discuss: which angle sent it farthest? Why?"
                  ],
                  supplies: [
                    "Foam balls (1 per pair)",
                    "Silk scarves or paper streamers",
                    "Sticky note flags",
                    "Tape measure or ruler",
                    "Open indoor space (hallway or gym)"
                  ],
                  script: [
                    "“Scientists first PREDICT — thumbs up if you think the high throw goes farthest!”",
                    "“Watch the arc — it's shaped like a SMILE! What does gravity do to that smile?”",
                    "“Measure with your steps — count how many steps from the throw line to landing!”",
                    "“The best angle in most sports is 45 degrees — halfway between flat and straight up!”",
                    "“Try it! Which throw landed the FARTHEST? Were you right?”"
                  ],
                  challenge: "Older campers measure landing distances in inches using a tape measure, record 3 throws in a data table, then calculate the average by adding all 3 and dividing by 3."
                }
              ]
            },
            {
              id: "w3-wed-park",
              theme: "green",
              icon: "🌳",
              eyebrow: "Park Day",
              title: "Global Sports Relay",
              time: "1:00 – 2:00 PM",
              activities: [
                {
                  badge: "Outdoor · Park Activity",
                  title: "Global Sports Relay",
                  hook: "Five countries, five stations, ONE winner — your whole team! Let's GO!",
                  steps: [
                    "Set up 5 stations with cones: Soccer Dribble (Brazil), Basketball Pass (USA), Frisbee Toss (Canada), Balance Beam Walk (gymnastics/world), Hula Hoop Spin (Polynesia)",
                    "Teams of 4 rotate through all stations — ~4 minutes each",
                    "At each station a card names the country and sport",
                    "After all rotations: group vote — which was most fun? Hardest?",
                    "Cool-down lap: jog together, each camper calls out their favorite station"
                  ],
                  supplies: [
                    "Soccer ball or foam ball",
                    "Rubber basketball or large ball",
                    "Frisbee",
                    "Tape or rope for balance beam line",
                    "Hula hoop",
                    "Country sport cards (5 laminated)",
                    "Cones or markers"
                  ],
                  script: [
                    "“Park rules first! Show me where our boundary is. Point with me.”",
                    "“Find your relay team — athletes need a team!”",
                    "“Station 1 is… BRAZIL! What sport? SOCCER! Dribble around the cone and back!”",
                    "“Switch on my whistle — hustle, athletes, hustle!”",
                    "“Pick ONE tiny treasure to take back — it's going in your Camper Journal!”",
                    "“Leave No Trace — let's give nature back her treasures before we go.”"
                  ],
                  challenge: "Older campers are 'coaches' at each station — they demonstrate proper form and give 1 piece of kind, specific feedback to each teammate before the rotation."
                }
              ]
            }
          ]
        },

        thu: {
          label: "Thursday",
          segments: [
            {
              id: "w3-thu-idealab",
              theme: "orange",
              icon: "🏆",
              eyebrow: "Idea Lab",
              title: "Invent Your Own Sport",
              time: "10:40 – 11:50 AM",
              activities: [
                {
                  badge: "Engineering + Art · Module 4",
                  title: "Build + Name Your Own Sport!",
                  hook: "Sticky note in hand — write a sport name you just made up. It can be silly. ANYTHING. GO!",
                  steps: [
                    "Solo brainstorm: write 3 made-up sport names on sticky notes",
                    "Choose 1 — sketch the 'field' or 'court' on paper",
                    "Write 3 rules using the template: 'Players must ___'",
                    "Draw or build the equipment from recyclables (paper tubes, cups, balls)",
                    "Pitch your sport to the group in 30 seconds — name, 1 rule, win condition"
                  ],
                  supplies: [
                    "Sticky notes",
                    "Paper for court drawing",
                    "Markers",
                    "Recyclable materials (paper tubes, cups)",
                    "Tape",
                    "Index cards for rule sheets"
                  ],
                  script: [
                    "“The person who invented BASKETBALL just had a peach basket and a soccer ball — that's ALL!”",
                    "“Your sport needs 3 things: a NAME, a GOAL, and at least 1 rule. Easy!”",
                    "“Show me your court drawing — where do the players start?”",
                    "“30-second pitch — ready? Name, 1 rule, how you WIN. GO!”",
                    "“I'm calling it now — one of you will be a famous game designer someday!”"
                  ],
                  challenge: "Older campers create a complete 1-page 'Game Design Document' — sport name, number of players, equipment list, 5 rules, and exactly how a winner is determined."
                }
              ]
            },
            {
              id: "w3-thu-craft",
              theme: "lavender",
              icon: "🎨",
              eyebrow: "Craft Corner",
              title: "Camper Journal + Digital Literacy Games",
              time: "1:00 – 2:50 PM",
              notice: "Two groups, two stations — split campers in half. Each group spends ~50 minutes at one station, then SWAP at 2:00 so everyone does both!",
              activities: [
                {
                  badge: "Station A · Camper Journal",
                  title: "Final Pages: My Sports Week",
                  hook: "Sports reporters write about the games they saw — and YOU are the reporter today!",
                  steps: [
                    "Tape in any park day or game day photo",
                    "Draw your invented sport's court + equipment",
                    "Write: 'My favorite sport I tried this week was ___'",
                    "Write: 'Something I learned about the world this week: ___'",
                    "Autograph page — friends sign and write their favorite sport next to their name"
                  ],
                  supplies: [
                    "Camper Journal Bin",
                    "Week 3 activity photos (printed)",
                    "Glue sticks",
                    "Markers",
                    "Autograph stickers"
                  ],
                  script: [
                    "“This week we TRAVELED to six countries and never left this room!”",
                    "“Find a friend and ask: 'What sport would you play at the Olympics?' in your biggest announcer voice!”",
                    "“Your turn to be the REPORTER — tell me ONE sport fact you'll share with your family.”",
                    "“Clean up as a TEAM! Show me your fastest cleanup pose!”"
                  ],
                  challenge: "Older campers write a paragraph CAPTION under each photo and add a 'My Sports Career Plan' page — what sport, what position, and what team they'd play for."
                },
                {
                  badge: "Station B · Craft Corner",
                  title: "Champion's Tally + Number Hunt",
                  hook: "Scoreboard on! Every champion's career is just a big number — let's build yours!",
                  steps: [
                    "Lay out numbered sports cards 1–20 face-down",
                    "Flip 3 cards — arrange from smallest to largest",
                    "Flip 2 more — add them together, find the matching sum card",
                    "Challenge: arrange ALL 20 in order — race the clock!",
                    "Bonus: count by 2s to 20 using only the even-number cards"
                  ],
                  supplies: [
                    "Numbered sport cards 1–20 (printed)",
                    "Pencils",
                    "Score tally sheet",
                    "Comparison cards (LESS / MORE / EQUAL)"
                  ],
                  script: [
                    "“Mathematicians, today we're ordering numbers like a sports record book!”",
                    "“Flip 3 — smallest to biggest. Point to each as you say it!”",
                    "“Now ADD your two cards — find the card with that number!”",
                    "“Who can arrange ALL 20 from smallest to biggest? Set your timer!”",
                    "“Count by 2s — two, four, six, EIGHT — you're a math champion!”"
                  ],
                  challenge: "Older campers arrange cards 1–20, then write a 'Sports Record Book' — next to each even number they write a sports fact using that number (e.g., '6 — a football field has 6 points for a touchdown')."
                }
              ]
            }
          ]
        }
      }
    },

    week4: {
      id: "week4",
      label: "Week 4",
      title: "Little Chefs, Big Flavors",
      tagline: "Walk-In Ready · Ages 5–11 · Week 4: Little Chefs, Big Flavors",

      days: {
        mon: {
          label: "Monday",
          segments: [
            {
              id: "w4-mon-idealab",
              theme: "orange",
              icon: "👨‍🍳",
              eyebrow: "Idea Lab",
              title: "Kitchen Science Kickoff",
              time: "10:40 – 11:50 AM",
              activities: [
                {
                  badge: "Welcome · Day 1 Kickoff",
                  title: "Welcome, Little Chefs!",
                  hook: "Close your eyes. It's round… red… juicy… it's in pizza sauce… raise your hand when you know what it is!",
                  steps: [
                    "Gather in a circle — each camper names their FAVORITE food",
                    "Post the week banner: 'Little Chefs, Big Flavors'",
                    "Review kitchen safety rules: no running, careful with utensils, taste only when invited",
                    "Each camper writes their name on a paper chef's toque to wear all week",
                    "Kitchen vocabulary warm-up: mix, measure, taste, observe, predict"
                  ],
                  supplies: [
                    "Week 4 banner",
                    "Paper chef toques (folded, 1 per camper)",
                    "Markers for decorating hats",
                    "Name labels"
                  ],
                  script: [
                    "“Chefs, toques ON — you are now officially Little Chefs of this kitchen!”",
                    "“In EVERY kitchen, safety comes first. What's rule number 1? Right — NO running!”",
                    "“Food is science. Every recipe is an EXPERIMENT. What do scientists do first? They PREDICT!”",
                    "“Repeat after me: 'I am… a LITTLE CHEF… with BIG flavors!'”",
                    "“Are you ready to cook UP some science? Let's GO!”"
                  ],
                  challenge: "Older campers lead the vocabulary warm-up — they define each kitchen word in their own words and invent a hand motion for each one."
                },
                {
                  badge: "Ice Breaker",
                  title: "Mystery Ingredients — Smell + Touch",
                  hook: "No peeking! Can you NAME an ingredient using only your nose?",
                  steps: [
                    "Prepare 5 paper bags with: cinnamon, vanilla on cotton ball, dried citrus peel, cocoa powder, peanut-free option (check allergies!)",
                    "Pass each bag around — no looking, only sniffing",
                    "Campers whisper their guess to their partner",
                    "Reveal each ingredient — tally how many guesses were right",
                    "Discuss: what food memory does this smell remind you of?"
                  ],
                  supplies: [
                    "5 small paper bags (stapled shut)",
                    "Cinnamon (ground)",
                    "Vanilla extract on a cotton ball",
                    "Dried citrus peel",
                    "Cocoa powder",
                    "Allergy-safe substitute if needed"
                  ],
                  script: [
                    "“Chefs use ALL their senses — today we're using our noses as DETECTORS!”",
                    "“Close your eyes, take a deep breath, and tell me: what food do you smell?”",
                    "“This one is sneaky — it's IN a lot of holiday cookies. Any guesses?”",
                    "“Great noses, team! Scientists call smelling OLFACTION — your nose is a science tool!”",
                    "“These smells all have MEMORIES attached — food and feelings go together!”"
                  ],
                  challenge: "Older campers rank the 5 smells from STRONGEST to WEAKEST, explain their ranking, then brainstorm one recipe they'd use each ingredient in."
                },
                {
                  badge: "Science · Module 1",
                  title: "Why Does Bread Rise? (Baking Soda Science)",
                  hook: "I'm going to mix two things together. Watch what happens. Ready… WHOOSH!",
                  steps: [
                    "Demo: add 1 tsp baking soda to a cup, pour in 1 tbsp vinegar — observe the reaction",
                    "Explain: baking soda + acid = CO2 gas. Gas makes bubbles. Bubbles make bread fluffy!",
                    "Each pair gets a cup, baking soda, and vinegar to try their own reaction",
                    "Vary the amount: does more baking soda make a bigger reaction?",
                    "Show a photo of a bread cross-section — 'the gas got TRAPPED inside the dough!'"
                  ],
                  supplies: [
                    "Baking soda",
                    "White vinegar",
                    "Small plastic cups (1 per pair)",
                    "Measuring spoons",
                    "Tray to catch overflow",
                    "Photo of bread cross-section"
                  ],
                  script: [
                    "“Scientists, predict: what do you think will happen when I mix these?”",
                    "“THREE… TWO… ONE — look at those BUBBLES!”",
                    "“Those bubbles are carbon dioxide gas — the same gas in your soda bottle!”",
                    "“More baking soda — more gas. Less — less gas. You're controlling a REACTION!”",
                    "“Now imagine that gas getting TRAPPED inside dough — it puffs up and that's your BREAD!”"
                  ],
                  challenge: "Older campers design a controlled experiment — test ¼ tsp, ½ tsp, and 1 tsp of baking soda and record the bubble height after 30 seconds in a data table."
                }
              ]
            },
            {
              id: "w4-mon-library",
              theme: "yellow",
              icon: "📚",
              eyebrow: "Library",
              title: "Everybody Cooks Rice — Food Around the World",
              time: "1:00 – 2:00 PM",
              activities: [
                {
                  badge: "Library · Story + Explore",
                  title: "Everybody Cooks Rice — Food Around the World",
                  hook: "Hands up if you've eaten rice! Keep it up if you've had it more than once this week. Look around — EVERYBODY cooks rice!",
                  steps: [
                    "Read aloud 'Everybody Cooks Rice' by Norah Dooley OR show illustrated food cards from 6 cultures",
                    "Pause on each culture — point to that country on the map",
                    "Each camper picks a food they'd most want to try — draw it on a sticky note",
                    "Post sticky notes on the world map ('World Flavor Map')",
                    "Vote with dot stickers: which country has the most flavor adventurers?"
                  ],
                  supplies: [
                    "'Everybody Cooks Rice' book OR world food culture cards",
                    "Large printed world map",
                    "Sticky notes",
                    "Markers",
                    "Dot stickers (1 per camper)"
                  ],
                  script: [
                    "“Travelers, today we're eating our way around the WORLD without leaving our seats!”",
                    "“In Vietnam, people have PHO for breakfast! How do you feel about soup at 7 AM?”",
                    "“Point to the map — which country would you visit just for the FOOD?”",
                    "“Your sticky note meal is now ON THE MAP — you're a culinary explorer!”",
                    "“Look at our map — food connects EVERY country in the world. Food is friendship!”"
                  ],
                  challenge: "Older campers write a 2-sentence food review of the dish they chose — flavor, texture, who would love it — then read it aloud like a restaurant critic."
                }
              ]
            }
          ]
        },

        tue: {
          label: "Tuesday",
          segments: [
            {
              id: "w4-tue-idealab",
              theme: "green",
              icon: "🌈",
              eyebrow: "Idea Lab",
              title: "Rainbow Fruit Kebabs — Color Your Plate!",
              time: "10:40 – 11:50 AM",
              activities: [
                {
                  badge: "Science + Art · Module 2",
                  title: "Rainbow Fruit Kebabs — Color Your Plate!",
                  hook: "Real chefs say: eat the rainbow! Can you build a kebab with ALL 6 rainbow colors?",
                  steps: [
                    "Show the color chart: Red (strawberry), Orange (cantaloupe/mandarin), Yellow (pineapple/banana), Green (green grapes/kiwi), Blue/Purple (blueberries/purple grapes)",
                    "Each camper designs their kebab on paper first — draw each fruit piece in color order",
                    "Assemble on blunt skewers or wide paper straws — pattern must match drawing",
                    "Stand the kebab in a small cup of playdough",
                    "Gallery walk — peer vote for Most Colorful and Most Creative Pattern"
                  ],
                  supplies: [
                    "Pre-cut fruit (check allergy list!): strawberry, orange, pineapple, green grapes, blueberries",
                    "Blunt wooden skewers or wide paper straws",
                    "Small cups of playdough (1 per camper)",
                    "Paper for planning sketch",
                    "Colored pencils"
                  ],
                  script: [
                    "“Chefs always do MISE EN PLACE — that's French for 'everything in its place.' Ready your ingredients!”",
                    "“Design first, build second — sketch your rainbow before you pick up a single fruit!”",
                    "“Pattern check — is your design AB, AABB, or rainbow order? Tell me!”",
                    "“Gentle hands — we're building, not squishing!”",
                    "“Stand back and look at our gallery — that is a FEAST for the eyes!”"
                  ],
                  challenge: "Older campers must create a specific repeating pattern (ABCABC or AABBAABB) AND write a 3-step recipe card using measurement words (e.g., '1 piece of strawberry')."
                }
              ]
            },
            {
              id: "w4-tue-craft",
              theme: "lavender",
              icon: "🎨",
              eyebrow: "Craft Corner",
              title: "Camper Journal + Digital Literacy Games",
              time: "1:00 – 2:50 PM",
              notice: "Two groups, two stations — split campers in half. Each group spends ~50 minutes at one station, then SWAP at 2:00 so everyone does both!",
              activities: [
                {
                  badge: "Station A · Camper Journal",
                  title: "My Recipe Card Page",
                  hook: "Every chef writes their recipes down — so they can make it AGAIN and share it with the world!",
                  steps: [
                    "Glue the fruit kebab planning sketch to the journal page",
                    "Write or dictate the recipe: Ingredients + 3 Steps",
                    "Draw the finished kebab in full color",
                    "Write: 'My favorite color on the kebab was ___ because ___'",
                    "Add a chef's star rating: 1–5 stars (draw them!)"
                  ],
                  supplies: [
                    "Camper Journal Bin",
                    "Recipe card template (printed)",
                    "Glue sticks",
                    "Markers + colored pencils",
                    "Star stickers for rating"
                  ],
                  script: [
                    "“Authors and artists — today we're writing our FIRST recipe!”",
                    "“A recipe has two parts: INGREDIENTS and STEPS. Just like a science experiment!”",
                    "“What did your kebab smell like? Taste like? Write that down — that's flavor writing!”",
                    "“Draw your kebab so beautiful that someone just LOOKING at the page gets hungry!”",
                    "“Tell me your chef rating — and WHY you gave it that many stars!”"
                  ],
                  challenge: "Older campers write a full recipe with exact quantities (e.g., '3 strawberry pieces, 2 orange pieces') and add a 'Chef's Notes' section with one tip for making it even better."
                },
                {
                  badge: "Station B · Craft Corner",
                  title: "Measuring Cup Math",
                  hook: "Bakers measure EVERYTHING — too much sugar and your cake is a rock. Too little and it's just… sad.",
                  steps: [
                    "Set up: blue-colored water, measuring cups (¼ cup, ½ cup, 1 cup)",
                    "Task 1: Fill to exactly ½ cup — check against the line carefully",
                    "Task 2: How many ¼ cups fill a ½ cup? Count as you pour",
                    "Task 3: Fill the 1-cup measure using only the ¼ cup — count every pour",
                    "Sort the cups smallest to largest, then order them on the mat"
                  ],
                  supplies: [
                    "Clear measuring cups: ¼, ½, and 1 cup",
                    "Water with blue food coloring",
                    "Small plastic pitcher",
                    "Towel for spills",
                    "Sorting mat printed with LEAST to MOST"
                  ],
                  script: [
                    "“Measuring is a superpower — it means the recipe turns out the SAME every time!”",
                    "“Slow pour — watch the water line rise. Stop at the ½ line!”",
                    "“How many quarter cups in a half? Count — one, two — LOOK! It's exactly 2!”",
                    "“Now fill the whole cup with only the quarter cup. Count every pour out loud!”",
                    "“Chefs and mathematicians both measure — you're BOTH today!”"
                  ],
                  challenge: "Older campers explore fractions — they write ½ = ___/4 and fill in the blank by measuring, then explain why ¼ + ¼ = ½ to a partner using the cups as proof."
                }
              ]
            }
          ]
        },

        wed: {
          label: "Wednesday",
          segments: [
            {
              id: "w4-wed-idealab",
              theme: "teal",
              icon: "🌱",
              eyebrow: "Idea Lab",
              title: "Seed + Plant Science",
              time: "10:40 – 11:50 AM",
              activities: [
                {
                  badge: "Science · Module 3",
                  title: "Where Does Food Come From?",
                  hook: "I'm holding something tiny — smaller than your thumb — but it can grow into a tree. Anyone know what it is? A SEED!",
                  steps: [
                    "Show 6 real fruits/vegetables + their seeds: apple, bean, corn, strawberry, bell pepper, sunflower",
                    "Mix-and-match game: match each food to its seed card",
                    "Label plant parts together on a diagram: root, stem, leaf, flower, fruit, seed",
                    "Cut open an apple — count the seeds inside",
                    "Predict: how many seeds does a strawberry have? Count the outside dots!"
                  ],
                  supplies: [
                    "6 fruit/vegetable specimens or photo cards",
                    "Matching seed cards (printed)",
                    "Plant parts diagram worksheet",
                    "Apple (to cut open)",
                    "Plastic knife (teacher use only)",
                    "Magnifying glasses"
                  ],
                  script: [
                    "“Scientists, pick up your magnifying glass — we're going TINY today!”",
                    "“Every food you eat GREW from the ground — or from a tree, or a vine!”",
                    "“When you eat a strawberry, you're eating the FRUIT — the seeds are on the OUTSIDE!”",
                    "“How many seeds in our apple? Let's count them together!”",
                    "“Plants make HUNDREDS of seeds — so one apple could grow an entire orchard!”"
                  ],
                  challenge: "Older campers draw a labeled cross-section of both the apple and a strawberry — label every visible part using the diagram, then write one fact about seeds they didn't know before today."
                }
              ]
            },
            {
              id: "w4-wed-park",
              theme: "green",
              icon: "🌳",
              eyebrow: "Park Day",
              title: "Farm-to-Table Scavenger Hunt",
              time: "1:00 – 2:00 PM",
              activities: [
                {
                  badge: "Outdoor · Park Activity",
                  title: "Farm-to-Table Scavenger Hunt",
                  hook: "Chefs and farmers LOVE the outdoors — today we're finding nature's grocery store!",
                  steps: [
                    "Each pair gets a hunt list: something red, something with a seed, something leafy, something bumpy, something that smells pleasant",
                    "Explore the park — collect or sketch each item (don't pick living plants)",
                    "Back together: share finds and discuss what each category had in common",
                    "Sort finds on a nature tray: food-like / not food-like",
                    "Pick ONE tiny keepsake for the Camper Journal"
                  ],
                  supplies: [
                    "Scavenger hunt list (printed, 1 per pair)",
                    "Small collection bags or trays",
                    "Pencils for sketching",
                    "Magnifying glasses",
                    "Optional: small sketch notebook page"
                  ],
                  script: [
                    "“Park rules first! Show me where our boundary is. Point with me.”",
                    "“Find a buddy — farm-to-table explorers always go in pairs!”",
                    "“Nature is the ORIGINAL grocery store — farmers learned from the wild first!”",
                    "“Find something bumpy — is it a seed pod? A pine cone? What would happen if you planted it?”",
                    "“Pick ONE tiny treasure to take back — it's going in your Camper Journal!”",
                    "“Leave No Trace — let's give nature back her treasures before we go.”"
                  ],
                  challenge: "Older campers sketch each found item in detail with a label and write a sentence connecting it to a real food they've eaten (e.g., 'This acorn is a NUT — like the walnuts in my grandma's cookies')."
                }
              ]
            }
          ]
        },

        thu: {
          label: "Thursday",
          segments: [
            {
              id: "w4-thu-idealab",
              theme: "orange",
              icon: "🐜",
              eyebrow: "Idea Lab",
              title: "Ants on a Log — Team Chef Assembly Line",
              time: "10:40 – 11:50 AM",
              activities: [
                {
                  badge: "Engineering + Math · Module 4",
                  title: "Ants on a Log — Team Chef Assembly Line",
                  hook: "Ford invented the assembly line for CARS. Today we're inventing one for SNACKS!",
                  steps: [
                    "Set up 3 stations: Station 1 — celery pieces ready (pre-cut by STEAM Specialist for safety), Station 2 — spread sunflower butter or peanut butter with a kid-safe spreader, Station 3 — place raisins in an ABAB pattern",
                    "Each camper rotates through all 3 stations",
                    "Counting challenge: place EXACTLY 5 raisins per log",
                    "Design challenge: arrange raisins in a pattern (2 groups of 2 + 1, or 5 in a row)",
                    "Eat and celebrate — every chef deserves a taste!"
                  ],
                  supplies: [
                    "Celery stalks (pre-cut by teacher into 4-inch pieces)",
                    "Sunflower butter or peanut butter (check allergies!)",
                    "Raisins",
                    "Kid-safe plastic spreaders",
                    "Paper plates",
                    "Napkins"
                  ],
                  script: [
                    "“Line up, chefs! Station 1, Station 2, Station 3 — just like a REAL kitchen!”",
                    "“Spreaders, spread all the way to the EDGES — that's what chefs call 'even coverage!'”",
                    "“Raisin artists — place them in a pattern, not just a blob! AB, AB, AB…”",
                    "“Counters — how many raisins landed on that log? Let's check together!”",
                    "“Chefs, look at what you MADE. You engineered a snack from scratch. Incredible!”"
                  ],
                  challenge: "Older campers are 'head chefs' — they write the assembly line instructions as numbered steps, count the total raisins used by the whole team, and calculate the average raisins per log."
                }
              ]
            },
            {
              id: "w4-thu-craft",
              theme: "lavender",
              icon: "🎨",
              eyebrow: "Craft Corner",
              title: "Camper Journal + Digital Literacy Games",
              time: "1:00 – 2:50 PM",
              notice: "Two groups, two stations — split campers in half. Each group spends ~50 minutes at one station, then SWAP at 2:00 so everyone does both!",
              activities: [
                {
                  badge: "Station A · Camper Journal",
                  title: "My Chef Journal — Final Pages",
                  hook: "Every great chef writes a cookbook — today you're adding the LAST chapter!",
                  steps: [
                    "Tape in week's activity photos (fruit kebab, seed science, park find)",
                    "Write: 'A food from another country I want to try: ___'",
                    "Write or draw: 'My Dream Snack Recipe'",
                    "Write: 'My favorite thing I made this week: ___ because ___'",
                    "Autograph page — friends sign and write their favorite food next to their name"
                  ],
                  supplies: [
                    "Camper Journal Bin",
                    "Week 4 activity photos (printed)",
                    "Glue sticks",
                    "Markers",
                    "Autograph stickers"
                  ],
                  script: [
                    "“This week we cooked, discovered, and tasted our way around the WORLD!”",
                    "“Find a friend and ask: 'If you could eat anywhere in the world, where would you go?' in your BEST food-show host voice!”",
                    "“Your turn to be the AUTHOR — tell me ONE recipe you want to make at home.”",
                    "“Clean up as a TEAM! Show me your fastest cleanup pose!”"
                  ],
                  challenge: "Older campers write a paragraph CAPTION under each photo and add a 'My Future Restaurant' page — restaurant name, specialty dish, and a drawn menu cover."
                },
                {
                  badge: "Station B · Craft Corner",
                  title: "Flavor Voting Graph",
                  hook: "Every restaurant does market research — today we're finding out what flavors this camp LOVES!",
                  steps: [
                    "Set up a large poster with 4 labeled columns: Sweet, Salty, Sour, Spicy",
                    "Each camper gets 3 dot stickers — place on their top 3 favorites (or all 3 on 1!)",
                    "Count the dots in each column together as a group",
                    "Ask: which flavor won? Which had the FEWEST votes?",
                    "Discuss: why do you think that flavor won at THIS camp?"
                  ],
                  supplies: [
                    "Large poster paper with 4 labeled columns",
                    "Dot stickers (3 per camper)",
                    "Markers for tallying",
                    "Comparison cards (MOST / FEWEST / EQUAL)"
                  ],
                  script: [
                    "“Mathematicians today are MARKET RESEARCHERS — they find out what people want!”",
                    "“Walk up and place your dot stickers — where does YOUR flavor heart belong?”",
                    "“Let's count column by column — point with me!”",
                    "“SWEET has the most! How many MORE does it have than SALTY?”",
                    "“Tell me your number BIG and PROUD: 'My favorite flavor is ___ and it got ___ votes!'”"
                  ],
                  challenge: "Older campers convert dot totals into fractions of the whole class (e.g., 8 out of 20 = 8/20) and draw a simple pie chart dividing a circle into 4 proportional sections."
                }
              ]
            }
          ]
        }
      }
    }
  }
};
