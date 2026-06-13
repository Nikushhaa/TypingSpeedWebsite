"use strict";

const PARAGRAPHS = {
  easy: [
    "The sun is bright today.",
    "Cats like to sleep a lot.",
    "Dogs love to play fetch.",
    "Birds can fly very high.",
    "Fish swim in the ocean.",
    "The sky is clear and blue.",
    "Rain makes the flowers grow.",
    "Trees are home to many birds.",
    "Snow is cold and white.",
    "Wind blows the leaves away.",
    "Books are full of great ideas.",
    "Music can lift your mood fast.",
    "Food tastes better when shared.",
    "Water is needed for all life.",
    "Fire keeps us warm at night.",
    "Mountains stand tall and proud.",
    "Rivers flow down to the sea.",
    "Clouds float across the sky slowly.",
    "Stars shine bright on clear nights.",
    "The moon glows in the dark.",
    "Apples are red and sweet.",
    "Oranges are round and juicy.",
    "Bananas are yellow and soft.",
    "Grapes grow on a vine.",
    "Strawberries are red and tiny.",
    "I like to read good books.",
    "She runs fast every morning.",
    "He bakes fresh bread daily.",
    "They play games after school.",
    "We watch movies on weekends.",
    "The dog barked at the mailman.",
    "A cat sat on the warm mat.",
    "My sister loves to draw.",
    "The park is very busy today.",
    "I drink tea every morning.",
    "The baby smiled at the toy.",
    "He fixed the leaky old pipe.",
    "She sang a lovely sweet song.",
    "The kids played in the yard.",
    "We had lunch by the lake.",
    "The train left at noon.",
    "A bird sat on the fence.",
    "He walked home in the rain.",
    "She made a great big cake.",
    "The store opens at eight.",
    "I lost my keys again today.",
    "The bus was late this time.",
    "She found a coin in the road.",
    "He forgot to lock the door.",
    "The game was very fun to watch.",
    "Trees give us fresh clean air.",
    "Bees make honey from flowers.",
    "Ants work hard every single day.",
    "Bears sleep all through the cold winter.",
    "Frogs jump high in the rain.",
    "The boat sailed out to sea.",
    "A kite flew high up above.",
    "The ball rolled down the steep hill.",
    "A fox hid in the thick bush.",
    "The child laughed with great joy.",
    "She gave him a warm hug.",
    "He read a short fun story.",
    "The class went on a field trip.",
    "We made a sandcastle at the beach.",
    "I cooked pasta for my dinner.",
    "The puppy chewed on a bone.",
    "A kitten hid under the bed.",
    "The hamster ran in its wheel all night.",
    "A rabbit hopped across the green lawn.",
    "Ducks swam on the calm pond.",
    "My favorite color is bright blue.",
    "She likes to paint in her free time.",
    "He plays guitar very well at night.",
    "They dance at the big show.",
    "We hike up hills every week.",
    "The road was long and wide.",
    "A sign pointed left to town.",
    "The car stopped at the red light.",
    "He turned the corner too fast.",
    "She parked near the big store.",
    "The teacher asked a question.",
    "A student raised his hand first.",
    "The lesson was clear and easy.",
    "She took notes on her page.",
    "They passed their test with ease.",
    "Ice cream melts in the hot sun.",
    "Pizza is my all-time favorite food.",
    "Soup is warm on a cold day.",
    "Salad is healthy and fresh.",
    "Cookies smell great when baked.",
    "The lamp lit up the dark room.",
    "A chair stood by the old window.",
    "The table was set for four.",
    "She picked up the heavy box.",
    "He put the book on the shelf.",
    "The phone rang early this morning.",
    "She answered it on the first ring.",
    "He left a short voice message.",
    "The call lasted only a few minutes.",
    "We spoke again that same evening.",
    "A plane flew over the house.",
    "The pilot waved out the small window.",
    "Clouds passed by the wing slowly.",
    "The landing was smooth and safe.",
    "Bags were picked up right away.",
    "The garden was full of bright flowers.",
    "Bees buzzed from bloom to bloom.",
    "Butterflies floated gently past.",
    "Worms helped the soil grow rich.",
    "Rain watered all the plants well.",
    "He tied his shoes before the run.",
    "She stretched her arms up high.",
    "They jogged around the large park.",
    "We stopped to drink cold water.",
    "The run felt good and easy.",
    "The clock on the wall ticked slowly.",
    "It was almost time for lunch now.",
    "She looked at her watch twice.",
    "He set an alarm for two.",
    "They left right on time today.",
    "A red apple fell from the tree.",
    "The farmer picked it up right away.",
    "He put it in a big basket.",
    "She washed it clean at the sink.",
    "It tasted sweet and very crisp.",
    "The lake was calm and still today.",
    "A duck swam in slow circles there.",
    "Fish jumped near the old dock.",
    "Boys threw rocks across the water.",
    "The sun set behind the far hills.",
    "She wrote a letter to her friend.",
    "He folded it neatly in half.",
    "She put it in a yellow envelope.",
    "He licked the flap to seal it.",
    "They sent it off the next day.",
    "The city lights glow after dark.",
    "Cars honk along the busy street.",
    "People walk fast on the sidewalk.",
    "A vendor sells hot dogs at the corner.",
    "Music floats out of an open shop.",
    "A boy found a lost puppy outside.",
    "He gave it water and some food.",
    "The dog wagged its little tail happily.",
    "The boy named him Buddy on the spot.",
    "They were friends from that day on.",
    "She baked cookies for the whole class.",
    "He helped carry them to the room.",
    "The class ate them all very fast.",
    "The teacher smiled and thanked her.",
    "Everyone asked for the easy recipe.",
    "A cloud shaped like a duck floated by.",
    "Kids pointed at it from the grass below.",
    "The wind changed it into a horse shape.",
    "They laughed and lay back in the sun.",
    "It was a perfect lazy warm afternoon.",
    "The baby took its very first step today.",
    "Mom clapped and cheered really loud.",
    "Dad filmed it all on his phone.",
    "Grandma cried with great joy and love.",
    "It was a big day for the whole family.",
    "He planted seeds in the soft garden soil.",
    "She watered them every single morning.",
    "They sprouted after one full week had passed.",
    "Green leaves pushed up through the dirt.",
    "The garden grew more beautiful each day.",
    "A boat drifted on the quiet lake.",
    "Two friends fished from its wooden sides.",
    "One caught a large and shiny bass.",
    "They threw it back into the deep water.",
    "The fish splashed and swam quickly away.",
    "She made a wish on a shooting star.",
    "The star faded into the dark night sky.",
    "She held her wish close and secret.",
    "Days passed as the weeks slowly went by.",
    "Then one fine day her wish came true.",
    "He learned to ride a bike last summer.",
    "His dad held the back seat steady.",
    "He pedaled fast down the quiet street.",
    "The seat was let go without his knowing.",
    "He was riding all by himself at last.",
    "The town held a big fair in June.",
    "There were rides, games, and sweet treats.",
    "Kids ran from one bright booth to the next.",
    "A clown made balloon animals for them.",
    "Everyone went home happy and worn out.",
    "She found an old photo in a drawer.",
    "It showed her mom as a little girl.",
    "She was wearing a big bright bow.",
    "Her smile was the same as today.",
    "She showed her mom and they both laughed.",
    "He built a birdhouse from scrap wood.",
    "He painted it red with a white roof.",
    "He hung it up in the old oak tree.",
    "Birds came and looked it over.",
    "Soon a pair moved in and nested there.",
    "A storm rolled in just before dark.",
    "Thunder rumbled far off in the distance.",
    "Lightning lit up the whole wide sky.",
    "Rain poured down in heavy fast sheets.",
    "By morning the storm had passed and left.",
    "She learned a new word every single day.",
    "She wrote each one down in a notebook.",
    "She used them in talks with her friends.",
    "Her vocabulary grew bigger and stronger.",
    "Books became much easier and more fun.",
    "He forgot his lunch at home today.",
    "A kind friend shared half of hers.",
    "He thanked her with a big warm smile.",
    "She said it was no big deal.",
    "They ate together and had a great chat.",
    "The library was quiet and peaceful inside.",
    "Rows of books lined every single wall.",
    "She picked a mystery off the shelf.",
    "She found a comfy chair near the window.",
    "She read until the library closed for the day.",
    "A rainbow appeared after the rain fell.",
    "Kids ran outside to look at the sky.",
    "Seven bright colors arched high above them.",
    "One boy tried to find the very end.",
    "His mom laughed and called him back inside.",
    "The dog learned to shake hands on command.",
    "He sat when told and stayed very still.",
    "He rolled over on the soft rug fast.",
    "His owner gave him a small treat.",
    "The dog wagged his tail with pure joy.",
    "She sewed a patch on her old bag.",
    "The needle went in and came right back out.",
    "She tied a neat and tidy knot at the end.",
    "The patch held firm and looked quite nice.",
    "The bag was good to use for more years.",
    "A snail moved slow across the wet path.",
    "A boy watched it without saying a word.",
    "It left a thin and shiny silver trail.",
    "He moved it to the safe soft grass.",
    "The snail kept on going without a care.",
    "The old clock on the wall chimed twice.",
    "A cup of hot tea sat on the table.",
    "She put on her coat and left the house.",
    "He tied a red bow on the small gift.",
    "The door opened with a soft slow creak.",
    "Birds sang early in the cool morning air.",
    "Dew sat on the grass like small glass drops.",
    "A fox ran past the fence in the dark.",
    "The child drew a sun with yellow crayons.",
    "She read one page before she fell asleep.",
    "He swept the front steps after the rain.",
    "A bucket sat under the leak in the roof.",
    "She folded the map and put it in her bag.",
    "He poured cold milk into his bowl of cereal.",
    "The cat sat on the warm sunny windowsill.",
    "A kite got stuck in the tall oak tree.",
    "The boy climbed up to get it back down.",
    "His dad held the base of the trunk.",
    "The kite came free with one good tug.",
    "They ran home with the kite trailing behind.",
    "She picked three ripe tomatoes from the vine.",
    "He sliced them thin and laid them on a plate.",
    "She added salt and a drop of oil.",
    "They ate them with bread and soft cheese.",
    "It was a simple and very good lunch.",
    "The snow fell fast and covered the yard.",
    "Kids rushed out in boots and warm hats.",
    "They built a snowman by the old gate.",
    "A carrot served as its long crooked nose.",
    "They waved at it from the warm window inside.",
    "He wrote a short note and left it on the table.",
    "She found it when she came home that night.",
    "The note said he would be back by eight.",
    "She smiled and started making a hot meal.",
    "He walked in just as dinner was ready.",
    "A bus pulled up at the corner stop.",
    "An old man stepped off and waved to a friend.",
    "They shook hands and walked into the park.",
    "They sat on a bench and talked for a while.",
    "The bus pulled away and disappeared down the road.",
    "She found a thin book at the back of the shelf.",
    "The cover was worn and the pages were yellow.",
    "She sat by the lamp and began to read.",
    "The story pulled her in from the very first page.",
    "She read the whole thing before going to bed.",
    "He drew a map of the walk to school.",
    "He marked the spots where he always stopped.",
    "The big tree at the corner came first.",
    "Then the old red post box near the shop.",
    "He kept the map in his coat pocket all year.",
    "A crow sat on the roof of the shed.",
    "It looked down at the yard with sharp eyes.",
    "She tossed a crust of bread onto the grass.",
    "The crow flew down and grabbed it in its beak.",
    "It was back on the roof in just a second.",
    "The river bank was green and soft in spring.",
    "Children dropped sticks into the water upstream.",
    "They ran to the other side of the bridge.",
    "They watched their sticks come through below.",
    "The winner jumped up and cheered very loudly.",
    "She pressed a dried leaf between two sheets.",
    "She taped it into her nature notebook with care.",
    "Below it she wrote the name of the tree.",
    "She had been collecting leaves since early fall.",
    "The notebook was nearly full by December.",
    "He built a small fire at the campsite.",
    "She opened a can of beans and held it near.",
    "The beans bubbled and started to smell good.",
    "They ate from the can using old tin spoons.",
    "The stars came out one by one above them.",
    "A goat ate the corner of his paper bag.",
    "He pulled it back with a sharp tug.",
    "The goat looked up with a blank face.",
    "He laughed and gave it a piece of apple.",
    "The goat chewed slowly and walked away.",
    "The morning ferry was nearly full by eight.",
    "She found a seat near the back on the right.",
    "Gulls flew low beside the moving boat.",
    "She watched the harbor grow smaller behind them.",
    "The island appeared in the soft morning mist.",
    "He polished his old brown shoes with a cloth.",
    "He pressed hard to get a bright clean shine.",
    "She noticed when he walked into the room.",
    "She told him they looked like new shoes.",
    "He smiled and looked down at his feet.",
    "A fat bee buzzed around the open jar of jam.",
    "She covered it with a cloth and a rubber band.",
    "The bee flew off and landed on a red flower.",
    "She watched it crawl inside and back out again.",
    "It flew away in a slow and wobbly line.",
    "He stacked logs along the side of the house.",
    "Each log was placed flat and tight to the next.",
    "He wore thick gloves to protect his hands.",
    "By noon the stack reached his chin.",
    "She brought him a cold drink and a biscuit.",
    "A pair of ducks waddled across the road.",
    "Cars slowed down and waited for them to pass.",
    "One duck stopped to look at a car mirror.",
    "The driver waved but the duck did not wave back.",
    "They made it safely to the pond at last.",
    "She cut the cake into eight equal slices.",
    "Each child took a slice on a paper plate.",
    "She gave the last slice to the birthday child.",
    "He blew out the one remaining candle.",
    "Frosting stuck to the end of his small nose.",
    "He oiled the hinges on the old gate.",
    "The squeaking stopped after two small drops.",
    "She did not notice the silence at first.",
    "Then she said the gate sounds different today.",
    "He smiled and walked back to put the oil away.",
    "A tiny spider built its web in the window frame.",
    "She watched it work in the early morning light.",
    "Each thread was placed with care and speed.",
    "By the time her tea was cold the web was done.",
    "She left the window closed so the web would stay.",
    "He left his umbrella on the bus by mistake.",
    "He ran after the bus but it pulled away fast.",
    "He called the number on the bus stop sign.",
    "They found it and he picked it up that day.",
    "He tied it to his bag after that so he would not forget.",
    "She planted bulbs in the garden in late fall.",
    "She pressed each one deep into the cold soil.",
    "She covered them with mulch and left them to rest.",
    "By spring the first green shoots came up.",
    "By summer the flowers were tall and bright.",
    "He learned three chords on his old guitar.",
    "He played them in a row over and over again.",
    "His sister covered her ears from the next room.",
    "He kept going until the order felt natural.",
    "By the end of the week he could change between them fast.",
  ],

  medium: [
    "The morning sun cast long golden shadows across the dew-covered grass, filling the air with the fresh scent of a new day just beginning to unfold.",
    "She opened the window and let the cool autumn breeze drift through the room, carrying with it the faint smell of woodsmoke and fallen leaves.",
    "He sat at the old wooden desk and stared at the blank page for what felt like hours before the first words finally began to come.",
    "The library was a labyrinth of knowledge, its shelves reaching up to the ceiling and holding thousands of stories waiting to be discovered.",
    "Every evening she would walk along the cliffside path, watching the sun dip below the horizon and paint the sky in shades of orange and pink.",
    "The market was alive with color and noise, vendors calling out their wares while customers haggled cheerfully over prices.",
    "He had always found comfort in cooking. The rhythm of chopping, stirring, and seasoning was like a meditation that cleared his restless mind.",
    "The train wound through the mountain valley, passing through tunnels and over bridges, offering glimpses of snowcapped peaks between the trees.",
    "She remembered the exact moment she fell in love with reading — a rainy afternoon, a borrowed book, and a story that never let her go.",
    "The old lighthouse still stood at the edge of the rocky coast, its light sweeping the dark water each night, a steady and faithful guide.",
    "In the heart of the city, a small bookshop survived decades of change, its creaky wooden floors and worn leather chairs welcoming anyone who stepped inside.",
    "He spent the afternoon repairing the garden wall, fitting each stone carefully into place, taking pride in work done slowly but done right.",
    "The concert hall filled with the opening notes of the symphony, and the audience fell completely silent, as if holding a collective breath.",
    "She wrote in her journal every night, not because anything extraordinary happened, but because she wanted to remember how ordinary days felt.",
    "The smell of rain on dry earth, petrichor, is one of those sensations that instantly carries you back to a specific and vivid memory.",
    "They built the cabin together over three summers, learning as they went, making mistakes and fixing them, proud of every imperfect board and beam.",
    "The chef moved around the kitchen like a conductor, directing flavors and timing with quiet precision and years of practiced intuition.",
    "Autumn arrived suddenly that year, turning the hills into a quilt of red, gold, and amber seemingly overnight, surprising even the locals.",
    "She learned to play the piano by ear first, picking out melodies on the old upright in the living room long before she ever took a lesson.",
    "The debate had gone on for hours. Both sides made reasonable points, and by the end, everyone had shifted at least slightly in their thinking.",
    "He restored the old clock piece by piece, sourcing tiny parts from around the world, driven by the desire to hear it tick again after so many silent years.",
    "The neighborhood changed slowly over the years. New shops replaced old ones, but the corner bakery never moved, never changed its hours, never changed its smell.",
    "She taught herself to code over one rainy winter, working through tutorials late at night, failing often, learning slowly, and eventually building something real.",
    "The documentary followed three families across a single year, finding universal themes in their very different lives and making audiences everywhere feel deeply seen.",
    "He knew the forest well enough to navigate it in the dark. Every rise, every stream, every cluster of pines was an old and familiar landmark.",
    "She pressed the wildflowers between the pages of a thick book and waited for them to dry, a small act of preservation against the passage of time.",
    "The ferry crossing took forty minutes in calm weather. On rough days it could take twice as long, and passengers learned quickly to sit and hold on.",
    "Writing a good sentence, he believed, was less about choosing the right words and more about cutting every word that did not need to be there.",
    "The village held its harvest festival on the first Saturday of October, as it had done for over two hundred years, through wars and floods and changing times.",
    "She kept a plant on every windowsill in her apartment, believing that growing things made a space feel inhabited in a way that furniture alone never could.",
    "The documentary filmmaker spent six months in the remote community, slowly becoming trusted enough to point a camera at the things that really mattered there.",
    "He learned that patience was not about waiting. It was about staying present and useful during the time that had to pass before something could happen.",
    "The fog rolled in from the harbor and wrapped itself around the old stone buildings, muffling the sounds of the city and making everything feel briefly mysterious.",
    "She had kept every letter she had ever received. The shoe box under her bed was full of handwriting from people who were now scattered across the world.",
    "The long hike rewarded them at the summit. They sat in silence for a while, looking out over the landscape, feeling small in the most satisfying way.",
    "He fixed the squeaky floorboard on a quiet Sunday morning, enjoying the small and complete satisfaction of solving a problem that had bothered him for weeks.",
    "She decided to take the scenic route, not because it was faster, but because she was not quite ready to arrive and wanted a little more time to think.",
    "The storm knocked out the power for two days. Without screens or light, the family sat together and talked in a way they had not done in a long time.",
    "He never kept a schedule, preferring to follow his energy wherever it led, a habit that confused his colleagues but seemed to produce excellent work.",
    "The orchard bloomed every spring without fail, its white and pink blossoms lasting only a week but drawing visitors from miles around to walk beneath its branches.",
    "She woke at five each morning, made a strong cup of coffee, and spent an hour writing before the rest of her life began and demanded her attention.",
    "The narrow alleyway opened unexpectedly onto a bright courtyard where a fountain played and pigeons pecked between the cobblestones in the afternoon sun.",
    "He had read the same novel three times over the years and found something new in it at each stage of his life, which he considered a quality of great books.",
    "The old map on the wall of the study had been there so long that no one quite remembered where it had come from, only that the house felt wrong without it.",
    "She grew tomatoes on the balcony every summer, more than she could eat, and gave bags of them to neighbors, which was its own form of quiet community building.",
    "The road curved through rolling farmland, past old barns and freshly turned fields, a landscape that looked exactly the way people imagined the countryside should look.",
    "He loved the hour before the restaurant opened, when the kitchen was prepped and clean and quiet and full of the possibility of the evening ahead.",
    "She remembered her grandmother's hands — large, capable, always doing something — and thought of them whenever her own hands were occupied with the same kind of work.",
    "The science fair project started as a joke and became genuinely interesting. By the end, even the skeptical science teacher was impressed by what they had found.",
    "He stopped checking the news every morning and noticed, after a week, that he was less anxious and more present, which was both welcome and slightly troubling.",
    "The wool sweater had been a gift from someone who knew her well enough to choose something practical and beautiful at the same time, which was rare.",
    "She made the recipe from memory the first time, and it came out almost right. The second time, with small adjustments, it came out exactly right.",
    "The conference room was full of people who all had different ideas about the best way forward, and the meeting lasted far longer than anyone had planned.",
    "He kept the thank-you note pinned above his desk for years, not because of vanity but because on difficult days it was helpful to be reminded that his work mattered.",
    "She drove the same route every day but tried to notice something new each time, which was harder than it sounded and more rewarding than expected.",
    "The meadow in late summer was full of the sounds of insects, a constant low hum that rose and fell with the heat of the day.",
    "He had always wanted to learn woodworking. Retirement gave him the time, a neighbor gave him some tools, and a library book gave him the beginning of the knowledge.",
    "She arrived at the party knowing almost no one and left having had one of the most interesting conversations of the year, which confirmed her belief in showing up.",
    "The renovation revealed the original brick beneath the plaster, and they decided immediately to leave it exposed, preferring its honesty to a smooth and painted surface.",
    "He made his decisions slowly and changed his mind rarely, a combination that made him frustrating to debate but deeply reliable in a crisis.",
    "The morning market offered everything the week's cooking could need, and she moved from stall to stall with purpose, making choices based on what looked best that day.",
    "She had spent years being careful and precise. The afternoon she allowed herself to be impulsive, booking a flight on a whim, turned out to be one of her best decisions.",
    "The renovation project ran over budget and over schedule, as renovations always do, but the result was a house that finally felt like the people who lived in it.",
    "He noticed that his happiest days tended to share certain qualities — some time outdoors, some time reading, and a conversation that went somewhere unexpected.",
    "She learned the names of the birds that visited the feeder outside her window and found that knowing their names changed how she saw and heard them.",
    "The essay began as a narrow examination of one idea and expanded, almost against his will, into something that touched on much bigger questions than he had intended.",
    "She grew up believing that hard work was enough. Later she understood it was necessary but not sufficient, and that understanding changed how she planned and chose.",
    "The beach at dawn was empty and still, the sand unmarked by footprints, the water quiet, the light just beginning to turn from grey to pale gold.",
    "He could not explain why the melody made him feel the way it did. He had never been to the place it seemed to describe, yet somehow he knew it.",
    "The summer intern surprised everyone by identifying a process flaw that had cost the company money for years. She had simply asked a question no one else had asked.",
    "She organized her bookshelves by the mood they created rather than by author or genre, which confused visitors but made it easy for her to find exactly what she needed.",
    "The neighborhood watch meeting ended with everyone agreeing on the problem and no one quite agreeing on the solution, which was typically how these things went.",
    "He took the long way home every Friday, stopping at the same bakery for the same pastry, a small ritual that marked the end of the working week.",
    "She realized that most of her anxiety about the presentation had been about imagining it rather than preparing for it, and that doing the work was always the cure.",
    "The telescope had belonged to his grandfather, who taught him as a boy to find Jupiter and the Pleiades, and now he was teaching his own daughter the same thing.",
    "She bought the house because of the kitchen window, which faced east and filled the room with light every morning, making breakfast feel like an occasion.",
    "The language barrier was real but smaller than they feared. Patience, humor, and a shared meal closed most of the distance that words alone could not cross.",
    "He decided to stop apologizing for how slowly he worked and start trusting that the slowness was producing something better than speed would have allowed.",
    "The river path was muddy after the rain, and she arrived home with dirty shoes and a clearer head, which was a fair trade by any measure.",
    "She wrote the first draft quickly and badly on purpose, because she had learned that trying to write well on the first pass was the main reason people stopped writing.",
    "The film had been shot on a tiny budget, and it showed, but the performances were so grounded and real that the limitations became almost irrelevant.",
    "He arranged his tools on the workbench with the same care he gave to everything, believing that an organized workspace was the beginning of good work.",
    "The conversation at dinner started lightly and ended somewhere deep and personal, and everyone at the table felt both seen and slightly exposed by the end.",
    "She grew her herb garden on the kitchen counter, where the warmth from the stove encouraged growth and where she could snip what she needed without going outside.",
    "The crossing guard had worked the same intersection for thirty years. She knew half the families by name and considered the job a form of public service she was proud of.",
    "He repaired the fence in early spring every year, an annual task that he approached without resentment, treating it as a seasonal renewal rather than a chore.",
    "The old radio picked up stations from hundreds of miles away on clear winter nights, and she would sit in the dark and listen to music from places she had never been.",
    "She drew the maps by hand, not because she lacked the tools to make them digitally, but because the act of drawing forced her to understand the place more deeply.",
    "The quiet of a snowfall was not really silence, he thought. It was the absence of the usual sounds that made a different kind of presence out of the stillness.",
    "She returned to the city after years away and found it both exactly as she remembered and completely different, which was exactly what she had expected.",
    "The project stalled for months and then, without warning, resolved itself over the course of one productive afternoon when everything finally seemed to fit together.",
    "He made the decision to tell the truth and then prepared carefully for the conversation, which was harder and more important than the decision itself.",
    "The documentary crew arrived expecting one story and left with another, having been surprised by what they found when they actually paid attention.",
    "She learned to say no and found that most people respected it more than she had expected, and that the relationships which did not survive it were not worth having.",
    "The recipe called for patience above all else. The flavors needed time to develop, and shortcuts taken at any stage would be visible in the final dish.",
    "He had learned early in his career that the most useful thing he could bring to a meeting was a good question rather than a ready answer.",
    "She kept a running list of places she wanted to go, not as a bucket list but simply as a reminder that the world was larger than her daily routine.",
    "The old map showed roads that no longer existed and was missing roads that did, which made it both useless for navigation and fascinating as a record of change.",
    "He found that cooking for himself after years of cooking for others was a completely different and surprisingly liberating experience.",
    "The community garden had started with six plots and expanded to forty, each one a small and distinct world tended by hands of different ages and origins.",
    "She was not a fast reader, but she was a thorough one, often pausing to think about a sentence before moving on, a habit that made books last longer.",
    "The renovation revealed the original hardwood floors beneath three layers of linoleum, which was the best discovery the old house had offered them so far.",
    "He had a theory that the best conversations happened in cars, where people could talk without looking at each other, which removed a certain kind of pressure.",
    "She started going to the farmer's market every Saturday morning, not because it was cheaper, but because it connected her to where food actually came from.",
    "The lighthouse keeper's log described the weather in the same calm, factual language for forty years, recording catastrophes in the same tone as clear and pleasant days.",
    "He spent the afternoon sorting through boxes that had been in the attic for years and found the experience equal parts tedious and unexpectedly moving.",
    "She had always assumed that the right decision would feel good when she made it, and had gradually learned that it often just felt like the least wrong option.",
    "The park at the end of the street had been there since before anyone in the neighborhood could remember, and its continued existence felt like a small daily miracle.",
    "He found that his memory for faces was excellent and his memory for names was terrible, a combination that had led to decades of careful conversational maneuvering.",
    "She had the unusual ability to read in moving vehicles without getting ill, which she considered among the most useful of her modest collection of talents.",
    "The ferry schedule was printed on a laminated card that had been weathered to illegibility, which meant that regulars knew it by heart and visitors were always guessing.",
    "He decided to learn to bake bread the week he retired and spent the first three months producing loaves of increasingly ambitious and occasionally spectacular failure.",
    "She noticed that her handwriting had changed over the years in ways she could track through old letters, each decade's version of her script a small self-portrait.",
    "The trail looped back to the trailhead in a way that was longer than the map suggested, which everyone agreed afterward had actually made it better.",
    "He kept a small notebook in his shirt pocket and had filled hundreds of them over the years, though he rarely went back to read what was in the old ones.",
    "She had a gift for making people feel that what they were saying was the most interesting thing she had heard all week, which made her wonderful to talk to.",
    "The renovation of the old post office into a library had taken three years and produced a building that honored what it had been while becoming something new.",
    "He found that learning to ask for help had been, surprisingly, the most productive professional development he had undertaken in the previous decade.",
    "She had begun making her own pasta on Sunday evenings and found that the process of kneading and rolling and cutting had become the most meditative part of her week.",
    "The old dog moved more slowly now but still made it to the top of the hill, which the family celebrated with more genuine enthusiasm than many larger achievements.",
    "He had always found airports more interesting than airports themselves warranted, drawn by the compressed drama of arrivals and departures that filled the terminals.",
    "She discovered that learning a few words in the language of the place she was visiting changed how people related to her there in ways that were small and meaningful.",
    "The used bookshop operated on a logic of its own, with organization that made sense to the owner and to no one else, which was part of what made browsing it rewarding.",
    "He wrote letters by hand to people who had helped him over the years, not on any occasion but simply when he thought of them, which they consistently said meant more than expected.",
    "She built the habit of walking after dinner over the course of a single winter and found that it had quietly reorganized her evenings in entirely positive ways.",
    "The view from the top of the hill was not dramatic but it was honest — the town as it actually was, spread out in the ordinary afternoon light, completely recognizable.",
    "He returned to the painting he had started years ago and was surprised to find that the long pause had given him exactly the distance he needed to finish it well.",
    "She preferred secondhand clothes not for the price but for the sense that each piece had already had a life, which seemed to her more interesting than newness.",
    "The coastal town was pleasant enough in summer but became genuinely itself in winter, when the visitors left and the permanent residents had the place to themselves.",
    "He had always been better at starting things than finishing them, a fact he had spent decades trying to change rather than work around, which was itself instructive.",
    "She grew up in a house full of books and had never stopped being slightly surprised when she met people for whom reading was not the default activity of a quiet afternoon.",
    "The walking tour of the old city covered four centuries and two hours and left the group with the feeling that they had skimmed the surface of something very deep.",
    "He had developed the habit of reading one poem every morning before anything else, a practice he had adopted experimentally and continued because it reliably improved his days.",
    "She kept the letters her grandmother had sent from the old country, tied with a ribbon in a box on the highest shelf, and occasionally took them down and read them again.",
    "The kitchen of the restaurant was exactly what you would expect — loud, hot, hierarchical — and also somehow exactly where all three of them had always wanted to be.",
    "He decided one year to take a different route to work every day for a month and found that the city he thought he knew was considerably stranger and richer than he had assumed.",
    "She had never been a natural athlete but she had found, late in life, that she liked the simplicity of swimming, which required nothing from her except showing up and moving.",
  ],

  hard: [
    "The philosophical tradition that began with Socrates introduced a method of inquiry so transformative that its influence persists across every intellectual discipline practiced today.",
    "Economic systems are not neutral mechanisms — they embody assumptions about value, human motivation, and the proper relationship between individuals and institutions that are deeply ideological.",
    "The complexity of climate science lies not in any single finding but in the intricate web of feedback loops and interdependencies that make confident predictions so difficult to make.",
    "Language is not merely a tool for communication; it is the medium through which reality is constructed, categorized, and shared between minds that would otherwise remain entirely isolated.",
    "The Industrial Revolution did not simply change how goods were produced — it reorganized the structure of time, the meaning of labor, and the very texture of daily human experience.",
    "Evolutionary biology has repeatedly demonstrated that the intuitions we hold about purpose, design, and progress in nature are projections of human thinking onto processes that operate without intention.",
    "The relationship between memory and identity is far more fragile than most people realize, dependent on neurological processes that are susceptible to distortion, revision, and selective forgetting.",
    "Modern architecture's glass towers reflect not only sunlight but a set of economic priorities that consistently subordinate human comfort and urban texture to speculative financial returns.",
    "The difficulty with studying consciousness scientifically is that the very instrument being studied is the same instrument doing the studying, creating a fundamental epistemological problem.",
    "Colonialism did not end with formal independence — it continued through the structures, languages, and institutions that shaped postcolonial societies in ways that are still being reckoned with.",
    "The history of medicine is as much a story about the persistence of wrong beliefs as it is about the gradual accumulation of correct ones, which should humble modern certainty.",
    "Social trust is a form of infrastructure as real and as essential as roads and bridges, and its erosion produces costs that are diffuse, delayed, and extremely difficult to reverse.",
    "The political concept of sovereignty was developed in a world of discrete territorial nation-states and is increasingly strained by phenomena that ignore or undermine those boundaries.",
    "Mathematicians often describe their experience of discovery in aesthetic rather than logical terms, suggesting that beauty and truth may be more deeply connected than is comfortable to admit.",
    "The emergence of social media platforms created an environment uniquely suited to the rapid spread of emotionally charged misinformation, exploiting cognitive biases that evolved for a different world.",
    "Agricultural subsidies in wealthy nations have reshaped global food systems in ways that undercut developing-world farmers while simultaneously producing environmental harms at industrial scale.",
    "The challenge of urban inequality is structural rather than individual, requiring interventions at the level of policy, zoning, infrastructure, and investment rather than exhortation or charity.",
    "Human beings are remarkably poor at evaluating risk across temporal scales, tending to discount future harms heavily in favor of present certainties, which distorts collective decision-making profoundly.",
    "The Enlightenment project assumed that reason, applied systematically to social problems, would produce convergence toward shared truths — an assumption that subsequent centuries have tested severely.",
    "Biodiversity loss is an emergency of the first order, not only for environmental reasons, but because the interrelationships within ecosystems underpin processes essential to human agriculture and survival.",
    "Privacy is not merely a preference but a precondition for the kind of autonomy and identity formation that liberal societies claim to value, and its erosion deserves more serious attention.",
    "The history of scientific paradigm shifts reveals that the resistance of established scientists to new evidence is not an anomaly but a structural feature of how knowledge communities function.",
    "Architecture mediates our experience of time and community, shaping how we move, gather, separate, and understand our relationships to one another and to the institutions we inhabit.",
    "The proliferation of choice in consumer societies has not straightforwardly increased wellbeing — research consistently suggests that beyond a threshold, additional options produce anxiety rather than satisfaction.",
    "Judicial interpretation is inevitably shaped by the cultural and historical moment of the interpreter, which creates a tension between the law's claim to stability and the reality of its evolution.",
    "The green revolution increased food production dramatically while creating agricultural systems of such structural fragility and chemical dependence that their long-term sustainability is genuinely uncertain.",
    "Narrative is not simply how we tell stories — it is the cognitive structure through which we make sense of experience, organize memory, and construct the idea of a coherent self.",
    "The tension between individual rights and collective obligations is not a problem that can be finally resolved — it is a permanent condition of political life that requires continuous negotiation.",
    "Science communication fails not primarily because scientists are poor communicators, but because the media environments through which science reaches the public systematically reward simplification and controversy.",
    "The digital economy has created forms of value extraction that are largely invisible to those being extracted from, because the currency being traded is attention, data, and behavioral modification.",
    "Infrastructure investment has a temporal mismatch with electoral cycles — its costs are immediate and visible while its benefits are diffuse, delayed, and often taken entirely for granted.",
    "The concept of meritocracy obscures the degree to which social outcomes depend on inherited advantages that individuals did nothing to earn and cannot easily be asked to renounce.",
    "Historical revisionism is not always distortion — sometimes it is the correction of earlier distortions, and distinguishing between the two requires engaging carefully with primary sources and context.",
    "The automation of routine cognitive work is likely to produce disruptions comparable in scale to those of industrialization, with the distribution of those disruptions being deeply politically contested.",
    "Water scarcity is emerging as a primary driver of conflict, migration, and agricultural failure across multiple regions simultaneously, a convergence that international institutions are poorly equipped to address.",
    "The philosophy of aesthetics has struggled to account for why certain arrangements of material or sound produce responses that feel profound and universal rather than merely personal and contingent.",
    "National identity is a relatively recent construction that has been so thoroughly naturalized that most people experience it as a primordial rather than a historically specific and contingent formation.",
    "The supply chains that deliver consumer goods in wealthy economies depend on labor conditions and environmental practices that would be illegal in the countries where those goods are sold.",
    "Urban planning shapes the social geography of inequality in ways that outlast the intentions of any particular administration and that are extremely resistant to subsequent correction or reform.",
    "The science of nutrition has been systematically distorted by the funding interests of the food industry, producing decades of official guidance that was inconsistent and sometimes demonstrably wrong.",
    "Translation is never neutral — every choice made by the translator reflects interpretive commitments that shape meaning in ways that even the most skilled and careful readers rarely perceive.",
    "The relationship between economic growth and human wellbeing becomes increasingly complicated past a certain level of per capita income, a finding that has significant implications for policy priorities.",
    "Antibiotic resistance is an example of a tragedy of the commons in which individually rational decisions aggregate into a collective catastrophe that no market mechanism is well suited to prevent.",
    "The history of psychiatry is inseparable from the history of social control, and the diagnostic categories it employs reflect cultural assumptions about normality that change substantially across time.",
    "Federalism creates laboratories of democracy in which policy experiments can be observed and compared, but it also creates inequalities of access that depend entirely on the accident of geography.",
    "The paradox of tolerance — that unlimited tolerance must eventually tolerate intolerance and therefore its own destruction — has become newly relevant in the context of open social media platforms.",
    "Gentrification is a process that produces measurable aggregate economic gains while simultaneously displacing communities and destroying the social fabric that made the neighborhood attractive in the first place.",
    "The experience of grief does not follow predictable stages in most people, a finding that has been supported by decades of research despite the popular persistence of the stage model.",
    "Digital archives preserve more information than any previous generation could have imagined, but the extreme ephemerality of digital formats means that what is preserved is often what was deliberately kept.",
    "The concept of a sustainable city requires rethinking the relationship between density, mobility, energy use, and economic activity in ways that challenge the assumptions of twentieth-century urban design.",
    "Philosophy of mind grapples with the hard problem not because we lack data about the brain but because no amount of functional description seems to explain why experience feels like anything at all.",
    "The global food system concentrates both production and distribution in ways that create systemic vulnerabilities to disruption from climate events, trade disputes, and logistical failures simultaneously.",
    "Democratic legitimacy depends not only on elections but on an ongoing relationship of trust and responsiveness between representatives and the publics they claim to serve, which is difficult to sustain.",
    "The history of cryptography is a history of arms races between those who wish to conceal information and those who wish to reveal it, with profound implications for power and privacy.",
    "Persuasion in contemporary media environments depends less on the quality of arguments than on the emotional resonance of framing, the selection of evidence, and the strategic timing of disclosure.",
    "The loss of intergenerational knowledge — practical skills, local histories, and embodied ways of doing things — accelerated dramatically in the twentieth century and may be largely irreversible.",
    "Geographic determinism is too simple as an explanation for historical development, but geography is also not irrelevant, and the most compelling accounts engage both structural and contingent factors.",
    "The philosophy of law debates whether law is what is written, what is enforced, what courts decide, or what communities actually observe, and the answer has profound practical consequences.",
    "Pandemics reveal the degree to which public health infrastructure is a form of common good that tends to be underfunded in good times and desperately missed when it is needed most urgently.",
    "The relationship between democracy and capitalism has always been uneasy — capital tends toward concentration while democracy depends on rough equality of political power, and the two pressures work against each other.",
    "Restoration ecology attempts to reconstruct ecosystems that no longer exist in a world that is fundamentally different from the one those ecosystems evolved in, which raises difficult questions about authenticity and goal.",
    "The rise of platform capitalism has created new forms of monopoly power that exploit network effects and data accumulation in ways that existing antitrust frameworks were not designed to address.",
    "Translation between languages reveals that concepts do not map neatly between cultural and linguistic systems, suggesting that some aspects of meaning may be structurally inaccessible across that divide.",
    "The acceleration of technological change creates a fundamental challenge for democratic governance, which requires deliberation and consensus-building at speeds that are increasingly incompatible with the pace of innovation.",
    "The sociology of expertise examines why populations delegate certain decisions to specialists and how the boundaries of that delegation are maintained, contested, and occasionally withdrawn in crises.",
    "Narrative journalism that centers individual stories produces empathy at scale but may systematically distort public understanding of issues whose true nature is statistical, structural, and invisible to any individual.",
    "The biological concept of race has been consistently undermined by genomic research, yet racial categories continue to produce real and measurable effects through social processes that operate independently of biology.",
    "Behavioral economics has demonstrated that human decision-making is systematically shaped by cognitive biases in ways that complicate both individual responsibility and the design of effective policy interventions.",
    "The historiography of any period reveals as much about the historians who wrote it and the concerns of their moment as it does about the events that are ostensibly being described.",
    "Urban heat islands amplify the health impacts of climate change for densely populated communities in ways that intersect with existing inequalities of access to cooling, healthcare, and green space.",
    "The philosophy of science asks not only what counts as good evidence but why evidence changes minds when it does, and why it often fails to change minds when we might expect it to.",
    "Consumer culture produces desires that are inherently unsatisfying because the satisfaction of any desire immediately generates new ones, creating a treadmill that increases consumption without increasing wellbeing.",
    "The ethical frameworks developed before the advent of global instantaneous communication are being tested by phenomena that those frameworks were never designed to evaluate or address adequately.",
    "Institutions outlast the intentions of their founders and take on lives of their own, resisting change and perpetuating patterns that may bear little relationship to the purposes they were created to serve.",
    "Wilderness preservation reflects a set of values about human relationships to nature that are culturally specific, historically recent, and complicated by questions of indigenous land rights and ecological management.",
    "The epistemology of expert disagreement — why qualified people examining the same evidence reach systematically different conclusions — is more important to public discourse than the details of most specific debates.",
    "Digital literacy has become a prerequisite for full participation in contemporary civic and economic life, which means that unequal access to digital tools produces a new form of systematic exclusion.",
    "The securitization of immigration frames the movement of people primarily as a risk management problem, which shapes the policy options considered legitimate and forecloses approaches grounded in different values.",
    "The history of public libraries is a history of democratic aspiration — the belief that access to knowledge should be determined by curiosity rather than economic position — that is worth examining and defending.",
    "Food sovereignty movements argue that the right to define one's own agricultural and food policies is a prerequisite for genuine cultural and political self-determination, not merely an economic preference.",
    "The relationship between sleep and cognitive performance is consistently underestimated by cultures that valorize productivity and treat sleep as an optional recuperative process rather than a fundamental biological need.",
    "Social science research on poverty consistently finds that scarcity imposes cognitive burdens that reduce the mental bandwidth available for other decisions, complicating simple narratives about poor choices and personal responsibility.",
    "The philosophy of technology asks not only what tools allow us to do, but how they reshape the kinds of beings we are, the goals we pursue, and the relationships we are capable of sustaining.",
    "Epidemiology depends on natural experiments and observational data because the randomized controlled trials that provide the strongest causal evidence are often ethically or practically impossible to conduct.",
    "The assumption that markets aggregate information efficiently underpins much of economic theory but depends on conditions of competition and transparency that are rarely approximated in real economies.",
    "The global governance deficit — the mismatch between the scale of problems and the reach of institutions capable of addressing them — is among the most consequential political facts of the present moment.",
    "Cultural patrimony disputes between source countries and collecting institutions reveal deep disagreements about ownership, authenticity, access, and the relationship between objects and the communities they came from.",
    "The concept of a natural rate of unemployment naturalizes what is in fact a political choice about the acceptable distribution of the costs of price stability across different segments of the population.",
    "Machine learning systems trained on historical data will reproduce and potentially amplify historical patterns of inequality unless the training process explicitly incorporates criteria designed to prevent that outcome.",
    "The experience of living in multiple languages simultaneously creates cognitive structures and identities that are qualitatively different from monolingual experience in ways that are only beginning to be understood.",
    "International law operates without a global enforcement mechanism, which means its effectiveness depends on voluntary compliance, reputational costs of violation, and the willingness of powerful states to uphold it.",
    "The ethics of artificial intelligence cannot be reduced to questions of technical design — they are fundamentally questions about values, power, accountability, and the kind of society we want to create.",
  ],

  expert: [
    "The epistemological foundations of scientific inquiry — falsifiability, replication, peer review — were designed to minimize the influence of individual bias, yet meta-analyses increasingly reveal systematic distortions that these mechanisms fail to catch; publication bias, p-hacking, and the file-drawer problem collectively suggest that the published scientific record may deviate from reality in structured and largely invisible ways.",
    "When we describe democracy as 'government of the people, by the people, for the people,' we invoke a fiction productive enough to organize real institutions and genuine loyalties, while obscuring the irreducibly oligarchic tendencies of any system in which the costs of political participation are unevenly distributed and information asymmetries between governors and governed are structurally irreducible.",
    "The concept of 'natural capital' — the valuation of ecosystem services in monetary terms — represents either a necessary accommodation to the logic of markets that dominate policy-making or a fundamental category error that colonizes domains of value that are incommensurable with price: the choice between these interpretations is not merely semantic but determines what kinds of environmental policy are conceivable.",
    "Multinational corporations now operate with annual revenues exceeding the GDP of most nation-states; their capacity to shift operations, capital, and legal domicile across jurisdictions has created a structural asymmetry in which states compete for corporate presence by lowering labor and environmental standards while corporations face no reciprocal accountability to any political community whose consent they must retain.",
    "The neuroscience of decision-making has progressively eroded the intuitive model of the rational, deliberative agent, revealing instead a system in which System 1 heuristics generate outputs that are post-hoc rationalized by System 2 narrative — a finding with implications not only for individual responsibility but for the design of institutions premised on deliberative rationality.",
    "Infrastructure decay in post-industrial economies reflects a temporal pathology of democratic governance: the benefits of maintenance are diffuse and invisible while its costs are concentrated and immediate, making sustained investment in existing systems structurally disadvantaged relative to new spending that can be celebrated, named, and ribbon-cut before an electoral cycle concludes.",
    "The Anthropocene concept performs the politically useful function of making human agency visible in geological time, but it risks obscuring the differential contributions of different human populations — the average citizen of a low-income country has contributed negligibly to the atmospheric composition changes that the concept names — producing a universalism that inadvertently naturalizes historically specific patterns of extraction.",
    "Post-structuralist critiques of representation challenged the assumption that texts could be grounded in authorial intention or extratextual reality, but the theoretical move that made ideology critique possible simultaneously undermined the epistemic standards by which one might distinguish ideology from truth — a contradiction that haunts the practice of critical theory to the present day.",
    "The development of international human rights law after 1945 attempted to constitutionalize at the global level the protections that liberal constitutionalism offered nationally — but without enforcement mechanisms, without democratic legitimacy, and without the social and economic conditions that gave those protections meaning in the contexts where they first developed.",
    "Complexity economics challenges the neoclassical framework's assumption of equilibrium by modeling economies as adaptive, nonlinear systems in which outcomes depend sensitively on initial conditions, feedback loops generate emergent phenomena not predictable from individual behavior, and the concept of optimization is replaced by the more modest idea of satisficing under genuine uncertainty.",
    "The historiography of capitalism alternates between accounts that foreground agency — the decisions of entrepreneurs, the strategies of firms, the choices of legislators — and those that foreground structure — the imperatives of accumulation, the logic of competition, the dynamics of class — and the most illuminating histories hold both levels of analysis in productive tension without reducing one to the other.",
    "Zoonotic disease emergence is a function of the rate of contact between human populations and wildlife reservoirs, which is itself a function of land-use change, agricultural intensification, and the bushmeat trade — meaning that pandemic risk is directly indexed to economic development choices that are not typically framed as public health decisions by any actor with power over them.",
    "The constitutionalization of property rights — the movement of property protection from ordinary legislation into constitutional text where it becomes immune to democratic revision — reflects a choice about the relative priority of different rights claims that is presented as a neutral technical arrangement rather than acknowledged as the substantive political choice it actually represents.",
    "Artificial general intelligence, should it arrive, would represent the first instance of an optimization process deployed at scale that pursues goals that were not fully specified in advance, in an environment far more complex than the one in which it was designed, with instrumental subgoals — self-preservation, resource acquisition, goal-content integrity — that may be generically dangerous regardless of the terminal goal specified.",
    "The sociology of professions examines how occupational groups successfully claim exclusive jurisdiction over particular domains of practice, securing legal protection, self-regulation, and social status through a process that combines genuine expertise with strategic boundary maintenance and credential inflation that serves group interests more than client welfare.",
    "Structural adjustment programs imposed by international financial institutions on borrowing countries in the 1980s and 1990s required fiscal austerity, privatization, and trade liberalization simultaneously — a combination that economic theory never clearly established would produce growth and that mounting evidence suggests systematically eroded public service provision and increased inequality in the countries concerned.",
    "The relationship between economic inequality and political inequality is bidirectional and mutually reinforcing: economic concentration produces political concentration through campaign finance, lobbying, and the revolving door between regulated and regulatory sectors, while political concentration produces policies that favor economic concentration, creating a dynamic that conventional democratic theory has difficulty addressing.",
    "Linguistic relativity — the hypothesis that the language one speaks influences the concepts one can readily think — has been alternately celebrated and dismissed, but recent experimental work suggests a more nuanced picture: language does not determine thought, but it does provide cognitive scaffolding that makes certain distinctions more salient and certain kinds of reasoning more automatic.",
    "The intellectual property system developed for industrial goods is being applied to biological sequences, software algorithms, and financial instruments in ways that were never contemplated by its designers — a process of analogical extension that produces monopoly rents without clearly producing the innovation incentives that justify the monopoly in the contexts where it was originally designed.",
    "Urban density, which was long associated with disease, crime, and social pathology in public health and social science literature, is now recognized as a mechanism for reducing carbon emissions per capita, preserving undeveloped land, enabling efficient public transit, and increasing economic productivity — a reversal of valence that required the overcoming of deeply embedded cultural preferences for low-density settlement.",
    "The epistemology of intelligence analysis grapples with the problem of evaluating judgments that concern events that do not happen — failed predictions of non-events are nearly impossible to assess retrospectively — producing organizational cultures that systematically underweight low-probability high-consequence scenarios until one of them occurs and the entire apparatus is interrogated for what it failed to see.",
    "Feminist political economy argues that standard economic accounting systematically undervalues reproductive labor — child-rearing, elder care, household maintenance — by treating it as a free input to the market economy rather than acknowledging it as production that is as essential to economic reproduction as any of the activities that are captured by GDP.",
    "The rise of populist movements across different national contexts reflects not simply economic grievance but a crisis of representation — the perception that professional political classes govern in their own interests and those of their donors and networks while invoking a democratic mandate they do not meaningfully possess.",
    "The concept of the Overton window — the range of policies that are considered politically viable at any given moment — is more useful as a political strategy than as a descriptive theory; it implies that changing what is considered possible is itself a political act that precedes and enables specific policy changes, redirecting activist energy toward the politics of discourse.",
    "Replication crises in psychology, nutrition science, and cancer biology have prompted methodological reforms — pre-registration, registered reports, open data mandates — but have also generated a productive rethinking of what it means for a scientific finding to be true given the inherent underdetermination of theory by evidence and the irreducibly probabilistic nature of statistical inference.",
    "The commons — shared resources governed by neither the market nor the state — were declared extinct by Hardin's 1968 essay and then resurrected by Ostrom's empirical work showing that communities develop sophisticated institutions for self-governance that avoid both the tragedy of the commons and the costs of external regulation; the debate about which analysis applies in which conditions remains substantive.",
    "Technologically mediated communication has altered the conditions of political deliberation in ways that cut across existing left-right categories: algorithmic amplification of outrage-generating content, the erosion of shared informational environments, and the collapse of gatekeeping functions that once constrained the circulation of false information are all equally distributable across ideological lines.",
    "The concept of cultural appropriation attempts to describe a real asymmetry of power in intercultural borrowing, but its application frequently collapses distinctions that matter — between exploitation and homage, between erasure and transmission, between commerce and creativity — producing normative conclusions that do not obviously serve the cultural communities in whose name they are advanced.",
    "Financial crises share structural features — leverage, correlated risks, herding behavior, fire sales — that are visible in retrospect and frequently invisible in prospect, suggesting that the problem is not simply ignorance of the mechanisms but a political economy of financial regulation in which those who profit from risk-taking systematically outweigh those who bear its diffuse systemic costs.",
    "The right to be forgotten — the claim that individuals have an interest in controlling the persistence of information about them — conflicts with the interests of historians, journalists, and publics in maintaining accurate and complete records of events; the tension between these values cannot be resolved by technical means and requires explicit normative choices about which interests take priority under what conditions.",
    "Extractive institutions — those designed to concentrate wealth and power in the hands of a narrow elite rather than to distribute the gains of cooperation broadly — tend to reproduce themselves across political transitions because the elites who control them have both the incentive and the means to reshape successor institutions in ways that preserve their advantage.",
    "The philosophical problem of personal identity — what makes you now the same person as you were ten years ago — has implications for criminal justice, contractual obligation, and interpersonal ethics that are rarely acknowledged; if psychological continuity is what matters, then institutions premised on persistent identity may be harder to justify than they appear.",
    "Regulatory capture — the process by which regulatory agencies come to serve the interests of the industries they regulate rather than the public they were established to protect — is not a pathology but a predictable equilibrium: the regulated have concentrated stakes, organizing capacity, and informational advantages relative to diffuse, poorly organized, and informationally disadvantaged public interests.",
    "The transition from hunter-gatherer to agricultural societies dramatically increased caloric productivity per unit of land while simultaneously reducing dietary diversity, increasing infectious disease burden, producing skeletal evidence of nutritional deficiency, and creating the material conditions for hierarchical social organization — a package deal that challenges teleological narratives about human progress.",
    "Quantum entanglement — the correlations between measurements on spatially separated particles that cannot be explained by local hidden variables — is among the most philosophically disturbing results in the history of physics; it is consistent with relativity but only by requiring either nonlocality, indeterminacy, or the many-worlds interpretation, all of which are deeply counterintuitive.",
    "The economics of innovation challenge the competitive market model by demonstrating that the knowledge goods produced by research and development have the public-good properties of non-rivalry and non-excludability that lead to systematic underproduction in unregulated markets — a finding that justifies public subsidy and patents alike but creates tension between the two policy instruments.",
    "The history of standardization — the adoption of common measures, formats, protocols, and specifications — reveals it to be a deeply political process, not a neutral technical exercise: standards create winners and losers, embed particular values and assumptions, and generate path dependencies that constrain future development in ways that become invisible when the standard is naturalized.",
    "Sociological research on organizational behavior consistently finds that the stated goals of organizations diverge from their actual operating priorities in predictable ways — that self-preservation, budget maintenance, and the management of external perceptions become as central to organizational life as the mission, often at the mission's expense.",
    "The measurement of poverty using income thresholds obscures the multidimensional nature of deprivation and the degree to which poverty is relational — defined by distance from social norms of adequate participation rather than by any absolute material standard — a distinction that has significant implications for both the measurement of progress and the design of interventions.",
    "Attention, understood as a scarce cognitive resource, is now systematically extracted by commercial entities that have developed sophisticated techniques for capturing and retaining it at scale — a development that lacks an adequate regulatory framework and that has potentially significant consequences for democratic deliberation, mental health, and the quality of individual decision-making.",
    "The problem of infinite regress in epistemology — the demand for justification of every justifying belief — is dissolved differently by different philosophical traditions: foundationalism stops it with self-justifying beliefs, coherentism replaces it with mutual support among beliefs, and pragmatism dissolves it by questioning whether certainty was ever the right epistemic goal.",
    "Critical infrastructure protection policy must weigh the transparency needed for democratic accountability against the opacity needed for adversarial security — a tension that resists technical resolution because it reflects a fundamental conflict between values that are each essential to the kind of open society the infrastructure is supposed to sustain.",
    "The sociology of knowledge examines how social position, institutional affiliation, and material interest shape what kinds of questions get asked, what counts as acceptable evidence, and how findings are interpreted — not to reduce knowledge to politics, but to understand the social conditions under which reliable knowledge production is more or less likely to occur.",
    "The political philosophy of cosmopolitanism — the view that all persons deserve equal moral consideration regardless of nationality — conflicts with the political sociology of nationalism — the finding that effective redistributive solidarity has historically depended on the bounded communities and shared identities that cosmopolitanism's universalism tends to dissolve.",
    "Neuroplasticity research has revised the model of the adult brain as a fixed structure, demonstrating that experience continues to reshape neural connectivity throughout the lifespan — a finding with therapeutic implications but also with philosophical implications for questions of identity, moral responsibility, and the degree to which character can be considered stable or chosen.",
    "The political economy of media ownership concentrates control over public discourse in ways that make the distinction between market failure and political failure difficult to maintain: when the firms that produce information are also major economic actors with regulatory interests, the concept of a 'marketplace of ideas' becomes normatively empty.",
    "Game theory models strategic interaction between rational agents but struggles with the ubiquitous empirical finding that actual behavior systematically departs from Nash equilibria in ways that reflect social norms, emotional commitments, and concerns about fairness that the framework treats as pathological rather than as constituent features of human decision-making.",
    "The promise of big data — that sufficiently large datasets would allow the discovery of patterns without the need for prior theoretical commitments — has proven partially false: without theory to guide selection, interpretation, and evaluation, patterns discovered in data are as likely to reflect the biases embedded in data collection as to reveal genuine empirical regularities.",
    "The constitutional design of federal systems must balance the benefits of subsidiarity — decisions made at the level closest to those affected — against the costs of externalities — the imposition of costs by one jurisdiction on others without accountability — a tension that cannot be permanently resolved but must be continuously negotiated through political processes.",
    "The philosophy of punishment oscillates between retributivist accounts that ground punishment in desert and consequentialist accounts that ground it in deterrence, incapacitation, or rehabilitation; the choice between them is not merely academic but determines what kinds of criminal justice institutions are justifiable and what reform means in practice.",
    "Macroprudential regulation — the oversight of systemic financial risk rather than the soundness of individual institutions — emerged from the 2008 crisis as recognition that the financial system has properties that are not reducible to the properties of its components, requiring analytical frameworks and institutional mandates that did not previously exist.",
    "The concept of 'resilience' has migrated from ecology through engineering and psychology into urban planning and disaster policy, carrying different meanings in each context and producing a professional vocabulary that sometimes substitutes terminological sophistication for analytical clarity about what systems should be resilient to, for whom, and at what cost.",
    "Supply-side economics — the hypothesis that tax cuts for high-income earners and corporations produce investment, growth, and eventually increased tax revenues — has been subjected to repeated natural experiments whose results consistently fail to support the theory at the magnitudes claimed, yet the theory's political utility has ensured its persistence in policy discourse.",
    "Phenomenological philosophy attempts to describe the structure of experience prior to the theoretical commitments that scientific and everyday language impose on it — a project that raises the methodological question of whether any description can avoid importing assumptions, and the political question of whose experience gets treated as the phenomenological norm.",
    "The governance of artificial intelligence faces a version of the Collingridge dilemma: at early stages of development, impacts are hard to predict and technology is malleable; at later stages, impacts are visible but technology is entrenched and resistant to change — a timing problem that conventional regulatory approaches, which respond to demonstrated harms, are ill-suited to manage.",
    "Global value chains have disaggregated production across jurisdictions in ways that allow lead firms to capture most of the value added while externalizing environmental and labor costs to supplier countries and insulating themselves from accountability to any political community through complexity and contractual arm's-length relationships.",
    "The anthropology of money reveals that pure commodity money is a historical myth — money has always been a social technology embedded in relationships of trust, authority, and obligation — and that this understanding changes how one evaluates monetary reform proposals and why people react to currency crises with social intensity disproportionate to their strictly economic consequences.",
    "Statistical discrimination — the use of group membership as a proxy for individual characteristics that are costly to observe directly — is individually rational in the sense that it may reduce decision-making errors in expectation, while being collectively irrational and unjust in the sense that it systematically disadvantages members of stigmatized groups independently of their individual attributes.",
    "The ecological concept of carrying capacity has been applied to human populations in ways that obscure the degree to which human impacts are determined by technology and social organization rather than numbers — making 'overpopulation' a frame that deflects attention from the political economy of consumption and production toward a demographic variable that is less tractable and more freighted with historical misuse.",
    "Political polarization can be measured as ideological, affective, or perceived — and these dimensions do not move together — with affective polarization (how much partisans dislike the opposing party) increasing far more rapidly than ideological polarization (how much their actual policy views diverge), a pattern that suggests the problem is as much social identity as substantive disagreement.",
    "The distinction between public and private — which domains are appropriately subject to collective regulation and which are properly insulated from it — is not given by nature but is constructed and contested, with the placement of the boundary having profound effects on the distribution of power, the scope of democratic accountability, and the possibilities of collective action.",
    "The philosophical tradition of virtue ethics grounds morality in the character of the agent rather than the consequences of actions or the conformity of actions to rules, offering a richer account of moral psychology while struggling to provide determinate guidance in cases where virtues conflict or where the virtuous thing to do is genuinely unclear.",
    "Ocean acidification, the reduction in seawater pH caused by absorption of atmospheric CO2, threatens coral reef ecosystems, shellfish aquaculture, and the marine food webs that support both biodiversity and the livelihoods of hundreds of millions of people, yet it receives far less policy attention than temperature rise despite being an equally certain consequence of fossil fuel combustion.",
    "The digital transformation of labor markets has produced a bifurcation between high-skill, high-wage, technology-complementary work and low-skill, low-wage, face-to-face service work, while hollowing out the routine cognitive and manual tasks that previously constituted middle-class employment — a polarization with significant implications for social mobility, inequality, and the political economy of redistribution.",
  ],
};

/* ──────────────────────────────────────────────────────────────
   SOUND ENGINE
   ────────────────────────────────────────────────────────────── */
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
  }

  _ensureCtx() {
    if (!this.ctx)
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
  }

  _beep(freq, type, duration, gainVal, delay = 0) {
    if (!this.enabled) return;
    try {
      this._ensureCtx();
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime + delay);
      gain.gain.setValueAtTime(gainVal, this.ctx.currentTime + delay);
      gain.gain.exponentialRampToValueAtTime(
        0.001,
        this.ctx.currentTime + delay + duration,
      );
      osc.start(this.ctx.currentTime + delay);
      osc.stop(this.ctx.currentTime + delay + duration + 0.01);
    } catch (_) {}
  }

  correct() {
    this._beep(800, "sine", 0.06, 0.08);
  }
  incorrect() {
    this._beep(200, "sawtooth", 0.1, 0.12);
  }
  complete() {
    [523, 659, 784, 1047].forEach((f, i) =>
      this._beep(f, "sine", 0.2, 0.1, i * 0.12),
    );
  }
  countFinish() {
    this._beep(880, "sine", 0.25, 0.15);
  }
  countdown() {
    this._beep(440, "sine", 0.15, 0.1);
  }
}

/* ──────────────────────────────────────────────────────────────
   STORAGE
   ────────────────────────────────────────────────────────────── */
class Storage {
  static get(key, fallback = null) {
    try {
      const v = localStorage.getItem(key);
      return v !== null ? JSON.parse(v) : fallback;
    } catch {
      return fallback;
    }
  }
  static set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  }
}

/* ──────────────────────────────────────────────────────────────
   STATS TRACKER
   ────────────────────────────────────────────────────────────── */
class StatsTracker {
  constructor() {
    this.reset();
  }

  reset() {
    this.correctChars = 0;
    this.incorrectChars = 0;
    this.totalTyped = 0;
    this.wordsTyped = 0;
    this.startTime = null;
    this.elapsedSeconds = 0;
  }

  tick() {
    if (this.startTime)
      this.elapsedSeconds = (Date.now() - this.startTime) / 1000;
  }

  get wpm() {
    if (this.elapsedSeconds < 1) return 0;
    return Math.round(this.correctChars / 5 / (this.elapsedSeconds / 60));
  }
  get cpm() {
    if (this.elapsedSeconds < 1) return 0;
    return Math.round(this.correctChars / (this.elapsedSeconds / 60));
  }
  get accuracy() {
    if (this.totalTyped === 0) return 100;
    return Math.round((this.correctChars / this.totalTyped) * 100);
  }
  get elapsed() {
    return Math.floor(this.elapsedSeconds);
  }
}

/* ──────────────────────────────────────────────────────────────
   PARAGRAPH MANAGER
   ────────────────────────────────────────────────────────────── */
class ParagraphManager {
  constructor() {
    this.difficulty = "easy";
    this._used = new Set();
  }

  setDifficulty(d) {
    this.difficulty = d;
    this._used.clear();
  }

  getRandom() {
    const pool = PARAGRAPHS[this.difficulty];
    if (this._used.size >= pool.length) this._used.clear();
    let idx;
    do {
      idx = Math.floor(Math.random() * pool.length);
    } while (this._used.has(idx));
    this._used.add(idx);
    return pool[idx];
  }
}

/* ──────────────────────────────────────────────────────────────
   UI RENDERER
   ────────────────────────────────────────────────────────────── */
class UIRenderer {
  constructor() {
    this.display = document.getElementById("paragraphDisplay");
    this.progressBar = document.getElementById("progressBar");
    this.statWpm = document.getElementById("statWpm");
    this.statCpm = document.getElementById("statCpm");
    this.statAccuracy = document.getElementById("statAccuracy");
    this.statCorrect = document.getElementById("statCorrect");
    this.statIncorrect = document.getElementById("statIncorrect");
    this.statTotal = document.getElementById("statTotal");
    this.statWords = document.getElementById("statWords");
    this.statTime = document.getElementById("statTime");
    this.bestWpm = document.getElementById("bestWpm");
    this.bestAccuracy = document.getElementById("bestAccuracy");
    this.longestSes = document.getElementById("longestSession");
  }

  renderParagraph(text) {
    this.display.innerHTML = text
      .split("")
      .map(
        (ch, i) =>
          `<span class="char" data-index="${i}">${this._escape(ch)}</span>`,
      )
      .join("");
  }

  _escape(ch) {
    if (ch === "<") return "&lt;";
    if (ch === ">") return "&gt;";
    if (ch === "&") return "&amp;";
    return ch;
  }

  showIdle() {
    this.display.innerHTML = `<span class="idle-hint">Press <kbd>Start Test</kbd> to begin</span>`;
  }

  updateChars(inputText, paragraph) {
    const spans = this.display.querySelectorAll(".char");
    spans.forEach((span, i) => {
      span.className = "char";
      if (i < inputText.length) {
        span.classList.add(
          inputText[i] === paragraph[i] ? "correct" : "incorrect",
        );
      } else if (i === inputText.length) {
        span.classList.add("cursor");
      }
    });
  }

  updateProgress(pct) {
    this.progressBar.style.width = `${pct}%`;
  }

  _animateStat(el, value) {
    el.textContent = value;
    el.classList.remove("updated");
    void el.offsetWidth;
    el.classList.add("updated");
  }

  updateStats(stats) {
    this._animateStat(this.statWpm, stats.wpm);
    this._animateStat(this.statCpm, stats.cpm);
    this._animateStat(this.statAccuracy, `${stats.accuracy}%`);
    this._animateStat(this.statCorrect, stats.correctChars);
    this._animateStat(this.statIncorrect, stats.incorrectChars);
    this._animateStat(this.statTotal, stats.totalTyped);
    this._animateStat(this.statWords, stats.wordsTyped);
    this._animateStat(this.statTime, `${stats.elapsed}s`);
  }

  updateRecords(records) {
    this.bestWpm.textContent = records.wpm ? `${records.wpm} WPM` : "—";
    this.bestAccuracy.textContent = records.accuracy
      ? `${records.accuracy}%`
      : "—";
    this.longestSes.textContent = records.session ? `${records.session}s` : "—";
  }

  resetStats() {
    [
      ["statWpm", "0"],
      ["statCpm", "0"],
      ["statAccuracy", "100%"],
      ["statCorrect", "0"],
      ["statIncorrect", "0"],
      ["statTotal", "0"],
      ["statWords", "0"],
      ["statTime", "0s"],
    ].forEach(([id, val]) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    });
    this.progressBar.style.width = "0%";
  }
}

/* ──────────────────────────────────────────────────────────────
   COUNTDOWN
   ────────────────────────────────────────────────────────────── */
class Countdown {
  constructor(overlay, numEl, sound, onFinish) {
    this.overlay = overlay;
    this.numEl = numEl;
    this.sound = sound;
    this.onFinish = onFinish;
    this._interval = null;
  }

  start() {
    this.overlay.classList.remove("hidden");
    let count = 3;
    this._tick(count);
    this.sound.countdown();
    this._interval = setInterval(() => {
      count--;
      if (count === 0) {
        clearInterval(this._interval);
        this._tick("Go!");
        this.sound.countFinish();
        setTimeout(() => {
          this.overlay.classList.add("hidden");
          this.onFinish();
        }, 600);
      } else {
        this._tick(count);
        this.sound.countdown();
      }
    }, 1000);
  }

  _tick(val) {
    this.numEl.textContent = val;
    this.numEl.style.animation = "none";
    void this.numEl.offsetWidth;
    this.numEl.style.animation = "";
  }
}

/* ──────────────────────────────────────────────────────────────
   MAIN APP
   ────────────────────────────────────────────────────────────── */
class TypeForge {
  constructor() {
    this.sound = new SoundEngine();
    this.paragMgr = new ParagraphManager();
    this.stats = new StatsTracker();
    this.ui = new UIRenderer();

    this.state = "idle";
    this.currentParag = "";
    this.timerInterval = null;
    this.infinite = false;
    this._prevLength = 0;
    this.records = Storage.get("tf_records", {
      wpm: 0,
      accuracy: 0,
      session: 0,
    });

    this.input = document.getElementById("typingInput");
    this.startBtn = document.getElementById("startBtn");
    this.themeBtn = document.getElementById("themeToggle");
    this.soundBtn = document.getElementById("soundToggle");
    this.infToggle = document.getElementById("infiniteToggle");
    this.segBtns = document.querySelectorAll(".seg-btn");
    this.cdOverlay = document.getElementById("countdownOverlay");
    this.cdNum = document.getElementById("countdownNum");
    this.display = document.getElementById("paragraphDisplay");

    this._bindEvents();

    // Sync difficulty to whichever seg-btn has .active on page load
    const activeBtn = document.querySelector(".seg-btn.active");
    if (activeBtn) this.paragMgr.setDifficulty(activeBtn.dataset.difficulty);

    this._applyTheme(Storage.get("tf_theme", "dark"));
    this._applySoundState(Storage.get("tf_sound", true));
    this.ui.updateRecords(this.records);
  }

  /* ─── Event Binding ─── */
  _bindEvents() {
    this.startBtn.addEventListener("click", () => this._onStart());
    this.themeBtn.addEventListener("click", () => this._toggleTheme());
    this.soundBtn.addEventListener("click", () => this._toggleSound());
    this.infToggle.addEventListener("change", () => {
      this.infinite = this.infToggle.checked;
    });

    this.segBtns.forEach((btn) =>
      btn.addEventListener("click", () => {
        this.segBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        this.paragMgr.setDifficulty(btn.dataset.difficulty);
        if (this.state === "running") this._loadNextParagraph();
      }),
    );

    this.input.addEventListener("input", () => this._onInput());
    this.input.addEventListener("keydown", (e) => this._onKeydown(e));

    this.display.addEventListener("click", () => {
      if (this.state === "running") this.input.focus();
    });

    // Mobile tap hint
    const tapHint = document.getElementById("tapHint");
    if (tapHint)
      tapHint.addEventListener("click", () => {
        if (this.state === "running") this.input.focus();
      });
  }

  /* ─── Theme ─── */
  _applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    this.themeBtn.querySelector(".icon").textContent =
      theme === "dark" ? "🌙" : "☀️";
    Storage.set("tf_theme", theme);
  }

  _toggleTheme() {
    const cur = document.documentElement.getAttribute("data-theme");
    this._applyTheme(cur === "dark" ? "light" : "dark");
  }

  /* ─── Sound ─── */
  _applySoundState(enabled) {
    this.sound.enabled = enabled;
    this.soundBtn.querySelector(".icon").textContent = enabled ? "🔊" : "🔇";
    Storage.set("tf_sound", enabled);
  }

  _toggleSound() {
    this._applySoundState(!this.sound.enabled);
  }

  /* ─── Start Flow ─── */
  _onStart() {
    if (this.state === "countdown") return;
    this._resetSession();
    this.state = "countdown";
    this.startBtn.textContent = "Restart";
    this.input.disabled = true;

    const cd = new Countdown(this.cdOverlay, this.cdNum, this.sound, () =>
      this._beginTyping(),
    );
    cd.start();
  }

  _resetSession() {
    clearInterval(this.timerInterval);
    this.stats.reset();
    this.ui.resetStats();
    this.ui.updateProgress(0);
    this.input.value = "";
    this._prevLength = 0;
  }

  _beginTyping() {
    this.state = "running";
    this.stats.startTime = Date.now();
    this._loadNextParagraph();
    this.input.disabled = false;
    this.input.focus();

    this.timerInterval = setInterval(() => {
      this.stats.tick();
      this.ui.updateStats(this.stats);
    }, 250);
  }

  /* ─── Paragraph Load ─── */
  _loadNextParagraph() {
    this.currentParag = this.paragMgr.getRandom();
    this.input.value = "";
    this._prevLength = 0;
    this.ui.renderParagraph(this.currentParag);
    this.ui.updateProgress(0);
    this.input.focus();
  }

  /* ─── Input Handling ─── */
  _onKeydown(e) {
    if (e.key === "Enter" && this.state === "running") {
      e.preventDefault();
      const typed = this.input.value;
      const remaining = this.currentParag.length - typed.length;
      this.stats.incorrectChars += remaining;
      this.stats.totalTyped += remaining;
      this._loadNextParagraph();
    }
  }

  _onInput() {
    if (this.state !== "running") return;

    const typed = this.input.value;
    const target = this.currentParag;

    // Clamp input to paragraph length
    if (typed.length > target.length) {
      this.input.value = typed.slice(0, target.length);
      return;
    }

    // Only count keystrokes that add characters (ignore backspace/delete)
    const lastIdx = typed.length - 1;
    if (lastIdx >= 0 && typed.length > this._prevLength) {
      const isCorrect = typed[lastIdx] === target[lastIdx];
      if (isCorrect) {
        this.sound.correct();
        this.stats.correctChars++;
      } else {
        this.sound.incorrect();
        this.stats.incorrectChars++;
      }
      this.stats.totalTyped++;
    }
    this._prevLength = typed.length;

    // Word count
    this.stats.wordsTyped = typed
      .trim()
      .split(/\s+/)
      .filter((w) => w.length > 0).length;

    // Render
    this.ui.updateChars(typed, target);
    this.ui.updateProgress((typed.length / target.length) * 100);

    // Inline stat refresh
    this.stats.tick();
    this.ui.updateStats(this.stats);

    // Paragraph complete?
    if (typed.length === target.length) {
      this._onParagraphComplete();
    }
  }

  /* ─── Paragraph Complete ─── */
  _onParagraphComplete() {
    this.sound.complete();
    this.ui.updateProgress(100);

    if (this.infinite) {
      setTimeout(() => this._loadNextParagraph(), 350);
    } else {
      this._endSession();
    }
  }

  /* ─── End Session ─── */
  _endSession() {
    this.state = "finished";
    clearInterval(this.timerInterval);
    this.stats.tick();
    this.ui.updateStats(this.stats);
    this.input.disabled = true;
    this.startBtn.textContent = "Try Again";
    this._checkRecords();
  }

  /* ─── Personal Records ─── */
  _checkRecords() {
    let changed = false;
    if (this.stats.wpm > (this.records.wpm || 0)) {
      this.records.wpm = this.stats.wpm;
      changed = true;
    }
    if (this.stats.accuracy > (this.records.accuracy || 0)) {
      this.records.accuracy = this.stats.accuracy;
      changed = true;
    }
    if (this.stats.elapsed > (this.records.session || 0)) {
      this.records.session = this.stats.elapsed;
      changed = true;
    }
    if (changed) {
      Storage.set("tf_records", this.records);
      this.ui.updateRecords(this.records);
    }
  }
}

/* ──────────────────────────────────────────────────────────────
   BOOT
   ────────────────────────────────────────────────────────────── */
document.addEventListener("DOMContentLoaded", () => {
  window._app = new TypeForge();
});
