// Cover artwork is front matter, separate from the numbered story-page files.
// Mark only each arc's first chapter with arc: 1..4 and opensArc: true.
// Chapter IDs are assigned during production, not inferred from story IDs.
window.REFLECTIONS_COVERS = {
  "1": {
    "src": "/images/covers/arc-01-three-become-one.webp",
    "alt": "Reflections, Arc 1: Three Become One. Morgan, Ethan and Ruby sit around a kitchen table with coffee in warm morning light.",
    "width": 1024,
    "height": 1536
  },
  "2": {
    "src": "/images/covers/arc-02-the-invisible-weight.webp",
    "alt": "Reflections, Arc 2: The Invisible Weight. Ethan sits with his hands clasped while Morgan stands by the window and Ruby sits beside a basket of laundry.",
    "width": 1024,
    "height": 1536
  },
  "3": {
    "src": "/images/covers/arc-03-fractured-reflections.webp",
    "alt": "Reflections, Arc 3: Fractured Reflections. A cracked mirror separates the reflections of Morgan, Ethan and Ruby as they look in different directions.",
    "width": 1024,
    "height": 1536
  },
  "4": {
    "src": "/images/covers/arc-04-the-choice.webp",
    "alt": "Reflections, Arc 4: The Choice. Morgan, Ethan and Ruby stand with space between them near their open front door, with daylight entering behind them.",
    "width": 1024,
    "height": 1536
  },
  "series": {
    "src": "/images/covers/reflections-cover.webp",
    "alt": "Reflections manga cover. Morgan, Ethan and Ruby stand together at a window at dusk, their reflections visible behind them.",
    "width": 1024,
    "height": 1536
  }
};

// Arc names, used by the reader when Next or Previous moves into another arc.
window.REFLECTIONS_ARCS = { 1: "Three Become One", 2: "The Invisible Weight", 3: "Fractured Reflections", 4: "The Choice" };

window.REFLECTIONS_CHAPTER_COVERS = {
  "001": {
    "src": "/images/covers/arc-01-chapter-01-three-hearts-different-needs.webp",
    "alt": "Reflections: Three Hearts, Different Needs. Ethan faces his reflection in a mirror while Ruby and Morgan watch from the kitchen.",
    "width": 1024,
    "height": 1536
  },
  "002": {
    "src": "/images/covers/arc-01-chapter-02-different-languages.webp",
    "alt": "Reflections: Different Languages. Morgan holds Ethan's shirt near the collar while Ruby rests her hand on his arm; the three are reflected in the window behind them.",
    "width": 1024,
    "height": 1536
  },
  "003": {
    "src": "/images/covers/arc-01-chapter-03-right-beside-you.webp",
    "alt": "Reflections: Right Beside You. Ethan and Ruby sit near one another on a sofa while Morgan knits in an armchair behind them.",
    "width": 1024,
    "height": 1536
  },
  "004": {
    "src": "/images/covers/arc-01-chapter-04-always-the-one-who-reaches.webp",
    "alt": "Reflections: Always the One Who Reaches. Ethan and Morgan sit on a sofa with their hands close but separate. Ruby stands behind them holding a mug.",
    "width": 1024,
    "height": 1536
  }
};

// End-of-chapter cards: shown as the last image of each chapter, after its story pages.
window.REFLECTIONS_CHAPTER_END_CARDS = {
  "001": {
    "src": "/images/covers/arc-01-chapter-01-end-three-hearts-different-needs.webp",
    "alt": "Ruby and Morgan lean against Ethan on either side as the three sit together at dusk. Text: “I know how to be needed. I’m still learning how to be myself.” End of Chapter 1: Three Hearts, Different Needs. Akira. To be continued.",
    "width": 1024,
    "height": 1536
  },
  "002": {
    "src": "/images/covers/arc-01-chapter-02-end-different-languages.webp",
    "alt": "Ruby and Morgan lean on a table on either side of Ethan, who talks with open hands. Text: “I thought I was showing you love. I didn’t realize you were still waiting to feel it.” End of Chapter 2: Different Languages. Akira. To be continued.",
    "width": 1024,
    "height": 1536
  },
  "003": {
    "src": "/images/covers/arc-01-chapter-03-end-right-beside-you.webp",
    "alt": "Ethan and Ruby sit apart on a sofa, glancing at each other, while Morgan reads in an armchair behind them. Text: “I missed you while you were sitting right beside me.” End of Chapter 3: Right Beside You. Akira. To be continued.",
    "width": 1024,
    "height": 1536
  },
  "004": {
    "src": "/images/covers/arc-01-chapter-04-end-always-the-one-who-reaches.webp",
    "alt": "Ethan and Morgan stand facing each other as their hands reach and almost touch, while Ruby sits on the sofa behind them holding a mug. Text: “I wanted you to reach for me. I didn’t know how to ask.” End of Chapter 4: Always the One Who Reaches. Akira. End of Arc 1.",
    "width": 1024,
    "height": 1536
  }
};

// Chapters available in the reader, including clearly marked cover previews.
// To publish pages: add page images under site/pages/chapter-001/ and list them here,
// each with descriptive alt text (what happens on the page, including dialogue).
//
// Example page entry:
//   { src: "pages/chapter-001/001.webp", alt: "Ethan stands alone in the kitchen at night...", width: 1200, height: 1700 }
//
// cast: character ids (as used on characters.html) who appear in the chapter.
// Each listed character's bio gets an "Appears in" link to this chapter.
window.REFLECTIONS_CHAPTERS = [
  {
    id: "001",
    arc: 1,
    opensArc: true,
    title: "Three Hearts, Different Needs",
    note: "All 30 pages are up as an early look. The artwork is still in draft and may be revised.",
    cast: ["ethan-walker", "morgan-hayes", "ruby-bennett-walker", "rowan-hayes-walker", "riley-hayes-walker", "avery-bennett-walker"],
    // Version 2 retelling. Version 1 pages are hidden from the reader and kept in
    // site/pages/chapter-001/version_1/ (see index.json there).
    pages: [
      { src: "/pages/chapter-001/001.webp", alt: "An open photo album shows a wedding portrait in a cream pocket. Narration: \"Morgan, Ruby and Ethan on the day they were married.\" Morgan in a lace gown stands on the left, Ethan in a dark suit and pink tie in the middle, and Ruby in a lace gown and veil on the right. In the kitchen, Ruby opens the album on a low wooden cabinet, the wedding photo beside an empty pocket. Morgan points at the empty pocket: \"Saving this one for something?\" Ruby: \"For us. With the kids this time.\" Ruby looks up at Ethan, who smiles down at her: \"We should get one with all six of us before anybody grows another inch.\" Ethan holds up his phone to take a picture of Morgan and Ruby standing together: \"Okay, squeeze in.\" Ruby, one eyebrow raised: \"That means you too, Ethan.\"", width: 1024, height: 1536 },
      { src: "/pages/chapter-001/002.webp", alt: "Ruby, Morgan, Rowan, Riley and Avery gather around the open folding album. Narration: \"When Rowan and Riley were born, Ethan held Morgan's hand. When Avery was born, Ruby held his.\" Rowan discovers another fold and asks Ruby, \"Mommy, how long does this thing get?\" Ruby: \"Longer than my sewing table. I had to finish it on the floor.\" Morgan stops Rowan reaching across Avery's fold: \"Hang on, Rowan. Let Avery have a turn.\" Avery uncovers the empty photo pocket. Riley curls her hands like cat paws and asks Ruby, \"Mommy, can we do one with cat faces?\" Ruby: \"One where I can see your freckles first. Then cats.\"", width: 1024, height: 1536 },
      { src: "/pages/chapter-001/003.webp", alt: "At the back window Morgan points through the window at the line of sunlight just short of the shaded steps. Ethan follows her pointing finger, phone lowered. Morgan: \"Let's use the steps while they're still in the shade.\" Ethan: \"Yes, ma'am.\" Morgan gives him a quick kiss on the mouth. His grin reaches his eyes. Her bare left hand rests on his shoulder. Morgan: \"Oh, now you listen to your wife?\" Ruby collects her mug from the table. Her left wedding band catches against the handle. Her thumb settles against it for a beat. She sees Morgan already working out the angle. Ruby's thought caption: \"Ask for the picture you want. Before it turns into a joke.\" Ruby speaks across Ethan to Morgan, the easy shorthand of best friends. Ethan looks from her to his phone. Ruby: \"Think he'll let us take his picture?\" Morgan: \"I'll get him to the steps. You can talk him into smiling.\"", width: 1024, height: 1536 },
      { src: "/pages/chapter-001/004.webp", alt: "At the open kitchen door Morgan holds a palm level, showing Ethan where the phone could rest on the broad porch rail. No one sets it down yet. Morgan: \"Set the timer. I'll test the spot with you.\" Morgan has taken a cheeky sip while holding Ruby's distinctive rose mug. Draw her lowering it from her mouth as Ruby finishes adjusting her sleeve and reaches to take it back. Ruby: \"That's mine.\" Morgan: \"I know. Yours always tastes better.\" Morgan studies Ethan fiddling with the phone, his back to them. Her grin fades. Morgan's thought caption: \"Turn around, handsome. Just because.\" Ruby catches her looking. They exchange a small crooked smile. Ethan glances back a beat too late. Ruby: \"I saw that.\" Morgan: \"Best friends are supposed to look away.\"", width: 1024, height: 1536 },
      { src: "/pages/chapter-001/005.webp", alt: "Wide view from inside the back door. Morgan leads the three kids onto the shaded porch steps. Ruby puts her mug on the broad windowsill inside before following. Ethan stays at the threshold, phone in hand. Ruby: \"You're coming too, right?\" Ethan: \"I'm right here, Babe.\" Avery taps the step she wants as Riley starts to sit there. Morgan pats the next space along to guide Riley over beside Rowan. Ruby joins the group. Morgan: \"That's Avery's spot. Why don't you scoot this way, Cat?\" View from beside Ethan at the threshold. His shoulder and raised phone frame the left foreground. Beyond him, Ruby and Morgan sit with the three kids on the steps. Ruby looks over the phone at Ethan and pats the open step between her and Morgan. Keep that space plainly visible and point the balloon tail at Ruby's mouth. Ruby: \"There's room right here, Ethan.\" Wide, low shot from behind the porch rail. In the left foreground, Ethan's phone sits horizontally on the broad flat rail, braced against the heavy planter. Its illuminated screen faces the reader and shows a clear, active stopwatch icon over the camera preview. Its rear lens faces the steps. Ethan has just started the countdown and is already jogging from the rail toward the gap beside Ruby on the right. Show him mid-stride, hands empty, with Ruby and the family waiting on the steps. The countdown is still running.", width: 1024, height: 1536 },
      { src: "/pages/chapter-001/006.webp", alt: "At the porch rail Ethan holds the phone beside the planter. Ruby stands by the open door. Ethan: \"Hang on. I think the phone's crooked.\" He closes his eyes, phone still in hand, as Ruby looks on with her wedding band visible. Ethan thinks, \"Some mornings even the things I like feel like one more thing to get through.\" He gives Ruby a small smile: \"You got me outside. That's usually the hard part.\" Ruby replies, \"Come sit by me. Just for this one.\"", width: 1024, height: 1536 },
      { src: "/pages/chapter-001/007.webp", alt: "At the open doorway, Ruby turns her wedding band while Ethan keeps his phone at his side. Ruby thinks: \"I could let him off. I'm very good at that.\" She looks at Ethan: \"When the kids open that book, I want them to see you there with us.\" Ethan leans down until their foreheads touch, phone still at his side: \"Yeah. I want you to have it.\" Ruby thinks: \"I'd like you to want it too.\"", width: 1024, height: 1536 },
      { src: "/pages/chapter-001/008.webp", alt: "Morgan and the children wait on the shaded porch steps. Rowan in his navy and orange hoodie says, \"If I go up there, I can see the phone.\" Avery, in her pastel music-note shirt, points to the step: \"Here.\" Morgan crouches and points toward the grass: \"We'll take this one on your step. Then you can all be cats on the grass.\" Riley makes cat paws: \"Is that the cat song?\" Avery taps her knee: \"Faster.\" Rowan copies Riley. Morgan joins the rhythm and thinks, \"If I keep everybody moving, nobody has time to ask if I'm having fun.\"", width: 1024, height: 1536 },
      { src: "/pages/chapter-001/009.webp", alt: "Ethan holds his phone by the porch rail and asks Morgan, \"Help me get this level, Hun?\" Together they prop it horizontally against the planter, the children visible in the camera preview. Morgan says, \"There. Let go.\" Ethan replies, \"Bossy.\" Morgan: \"Steady now, isn't it?\" Ethan opens his hand and laughs with visible relief. He thinks, \"Soon as she says where she wants me, I can breathe again.\"", width: 1024, height: 1536 },
      { src: "/pages/chapter-001/010.webp", alt: "Ethan reaches toward the horizontally propped phone while Morgan heads back to the steps. He says, \"Ten seconds. Keep the cat on the steps.\" On the steps Ethan sits between Morgan and Ruby, with Rowan, Riley and Avery in front. Ruby: \"There you are.\" Ethan smiles and thinks, \"Her face just lit up. Whatever I'm doing with mine, keep it there.\" The final silent panel is the family photo: Morgan, Ethan and Ruby behind Rowan, Riley and Avery; Riley raises both hands like cat ears and Avery rests her hand on her knee.", width: 1024, height: 1536 },
      { src: "/pages/chapter-001/011.webp", alt: "Ethan brings the phone back to Morgan and Ruby on the steps: \"Look at Riley's ears.\" Close on Ruby in profile as she pinches to enlarge the stored family photo on the phone and asks, \"Is that the smile you put on for pictures?\" Morgan smiles down at the screen and says, \"That's his smile.\" Ethan glances toward Morgan; Ruby replies, \"I know his smile.\"", width: 1024, height: 1536 },
      { src: "/pages/chapter-001/012.webp", alt: "Riley runs down the steps toward the lawn, followed by Avery and Rowan: \"Cat picture!\" Morgan turns toward them: \"A deal's a deal.\" Ruby sits on the bottom step while Ethan holds up his phone toward Morgan and the three children, saying, \"Show me your meanest whiskers.\" On the lawn Morgan crouches behind Rowan, Riley and Avery; Rowan grimaces, Riley curls her hands into claws, and Avery scrunches her nose. Ruby laughs from the side and thinks, \"There. That's the face. Now who's going to see it?\"", width: 1024, height: 1536 },
      { src: "/pages/chapter-001/013.webp", alt: "At the foot of the steps, Ruby smiles at Ethan: \"That was the smile I meant.\" Ethan holds his phone: \"It's easier when somebody's being a cat.\" Ruby asks, \"Did it bother you when Morgan said that?\" Ethan pockets the phone and replies, \"It's just a picture, Babe.\" He thinks, \"I wanted to tell her to shut up.\" Ruby withdraws her hand into her cardigan sleeve as Ethan turns away. She says, \"Okay.\" She thinks, \"I don't want to find out if he'd pull away.\"", width: 1024, height: 1536 },
      { src: "/pages/chapter-001/014.webp", alt: "Ruby sits on the bottom step with Ethan as Morgan returns from the lawn. Ruby asks, \"Did I push you too hard about being in it?\" Ethan looks down at his empty palm: \"No, Babe. You wanted a picture. I figured I could at least do that.\" Morgan sits one step above Ruby and says, \"We asked for ten seconds.\" Ethan looks up at her: \"I know. I was counting.\"", width: 1024, height: 1536 },
      { src: "/pages/chapter-001/015.webp", alt: "Morgan tips her head back on the porch, pausing before responding. She tells Ruby, \"I thought it was a good picture. I still do.\" Morgan thinks, \"I didn't even look at him when I said it.\" Ruby replies, \"So do I. I just saw his face when he put the phone down.\" Ethan stands with open hands: \"I thought we were trying to fix the picture.\" Ruby asks, \"What would you fix?\"", width: 1024, height: 1536 },
      { src: "/pages/chapter-001/016.webp", alt: "Seen over Ethan's shoulder, the phone displays the six-person family photograph as Morgan and Ruby look on. Ethan: \"I could do another one.\" Ruby keeps her hands in her cardigan pockets: \"What's wrong with this one?\" Ethan spreads two fingers over the screen until his smiling face becomes pixelated. He thinks, \"That smile.\" As he pockets the phone between Morgan and Ruby, he says, \"I don't want to take another one today.\"", width: 1024, height: 1536 },
      { src: "/pages/chapter-001/017.webp", alt: "Morgan stands on the porch steps with her hands in her pockets, saying, \"Okay. Then we're done for today.\" Ruby looks at Ethan, one hand near her cardigan pocket: \"I'm disappointed.\" Ethan asks, \"With me?\" Ruby holds his gaze: \"I thought you were having fun with us. I wish I'd caught on sooner.\"", width: 1024, height: 1536 },
      { src: "/pages/chapter-001/018.webp", alt: "Riley, in a purple hoodie and grass-stained trousers, asks Morgan at the back door, \"Mom, can I have the sour kind?\" Morgan replies, \"One lemon coming up.\" At the kitchen counter, Rowan hands Ruby a cup and says, \"Mommy, don't squeeze it in mine.\" Ruby replies, \"I remember.\" Avery points to her cup; Ethan watches from the doorway. Ethan holds up a lemon wedge and puckers his face as Morgan smiles and Riley laughs: \"That's your cat face!\"", width: 1024, height: 1536 },
      { src: "/pages/chapter-001/019.webp", alt: "In the afternoon Ruby and Morgan sit together by the closed brown album; empty cups stand near the sink and sunlight falls across the porch steps. Narration: \"By afternoon, sunlight reached the bottom step.\" Ruby tucks a loose thread into the album binding while Morgan holds the book. Ruby: \"I left the pocket empty so he'd see it.\" Morgan: \"I thought you just hadn't printed one.\" Ruby smiles sheepishly: \"I thought he'd see that empty spot and say, 'Get in one with me.'\"", width: 1024, height: 1536 },
      { src: "/pages/chapter-001/020.webp", alt: "Morgan runs her fingertips across the wooden cabinet: \"I wanted him on those steps with me. I made it sound like a job.\" Ruby nudges Morgan's arm as Morgan holds the closed album. Ruby: \"To be fair, you did give him a ten-second shift.\" Morgan: \"With two supervisors.\" The friends laugh as Ruby places the album closed on the cabinet. Ruby: \"Next time I start answering for him, give me a nudge?\" Morgan: \"You get to nudge me back.\"", width: 1024, height: 1536 },
      { src: "/pages/chapter-001/021.webp", alt: "After the children are in bed, Ruby reads at the kitchen table as Ethan passes the open door. She draws an empty chair toward her with her foot and asks for a minute with her husband. Ethan sits with her; she admits reading the same page three times.", width: 1024, height: 1536 },
      { src: "/pages/chapter-001/022.webp", alt: "Ethan asks about Ruby's book. She closes it around her stitched bookmark and explains that she missed him that morning even while he was there. Ethan opens his hands on his knees; Ruby wonders whether she ever asked what he needed.", width: 1024, height: 1536 },
      { src: "/pages/chapter-001/023.webp", alt: "Ethan describes feeling as if everyone is in another room. Ruby asks whether staying helps, and he says yes. She opens the green mystery paperback at her floral bookmark and both lean toward the same spread, joking about two murders in the book.", width: 1024, height: 1536 },
      { src: "/pages/chapter-001/024.webp", alt: "Later that evening, Ethan approaches Morgan on the porch steps. Morgan moves her whiskey tumbler to her far side as he sits beside her. They laugh about the ten-second family photo timer and Morgan tells him he missed her smile.", width: 1024, height: 1536 },
      { src: "/pages/chapter-001/025.webp", alt: "Morgan glances toward her parked pickup and explains that asking Ethan to sit with her was harder than asking for help with her truck. He listens, then hooks his little finger around hers as she reflects on his answer.", width: 1024, height: 1536 },
      { src: "/pages/chapter-001/026.webp", alt: "Ethan rubs Morgan's thumb and asks whether he is easier to talk to when they are alone. She answers candidly, and clasps his hand, saying she is tired of guessing but not tired of him.", width: 1024, height: 1536 },
      { src: "/pages/chapter-001/027.webp", alt: "Ethan asks Morgan to sit another five minutes on the porch steps. She picks up her whiskey glass and asks him to scoot over. A silent rear view shows them sitting closely and looking over the dark lawn.", width: 1024, height: 1536 },
      { src: "/pages/chapter-001/028.webp", alt: "The next morning Ethan, Ruby and Morgan sit at the kitchen table with the closed handmade album. Ruby says there is room for one print. The phone shows two saved family photo thumbnails as Morgan asks Ethan to choose and thinks about giving him time.", width: 1024, height: 1536 },
      { src: "/pages/chapter-001/029.webp", alt: "Ethan holds up the lawn photo showing Morgan behind Rowan, Riley making claws and Avery. Ruby asks what he sees in the steps photo. He looks at the saved six-person photo and thinks first of the women's happiness.", width: 1024, height: 1536 },
      { src: "/pages/chapter-001/030.webp", alt: "Ethan sets the phone beside the closed album and says he cannot tell if he wanted to be there. Morgan asks if he means the steps. He says he wishes he knew. Morning light falls on all three at the table as Ethan thinks, “I know how to be needed…”", width: 1024, height: 1536 }
    ]
  },
  {
    id: "002",
    arc: 1,
    title: "Different Languages",
    note: "All 16 pages are up as an early look. The artwork and story are still in draft and may be revised.",
    cast: ["ethan-walker", "morgan-hayes", "ruby-bennett-walker", "rowan-hayes-walker", "riley-hayes-walker", "avery-bennett-walker"],
    pages: [
      { src: "/pages/chapter-002/001.webp", alt: "Later that day, Ethan listens while Rowan taps pencils at the kitchen table. Avery asks him to repeat the rhythm at the same speed. Riley taps along and declares they are a band; Ethan jokes that they have a drummer.", width: 1024, height: 1536 },
      { src: "/pages/chapter-002/002.webp", alt: "Morgan stands at the back door holding her keys and invites Ethan for a drive. He asks if she means right now. She offers an open hand and says there are no errands, just the long way home.", width: 1024, height: 1536 },
      { src: "/pages/chapter-002/003.webp", alt: "Ethan says he hoped to stay in for a bit. Morgan looks disappointed and lowers her keys, taking his hesitation personally. Ethan opens his hands and says that is not what he meant, privately thinking there is now a wrong answer.", width: 1024, height: 1536 },
      { src: "/pages/chapter-002/004.webp", alt: "Ethan reaches for his shoes, offering to go. Morgan raises an open palm and says not like that. She walks onto the porch holding her keys; Ethan stands inside with shoes untouched, and Ruby watches from beside the table carrying two mugs.", width: 1024, height: 1536 },
      { src: "/pages/chapter-002/005.webp", alt: "Ruby places a rose mug and a green mug on the kitchen table. Ethan thanks her while looking toward the porch; Ruby smiles and says she has something to tell him.", width: 1024, height: 1536 },
      { src: "/pages/chapter-002/006.webp", alt: "Ruby excitedly explains that she finally figured out a stitch. Ethan gives a distracted reply while reaching for his green mug; Ruby tells him that he is listening for Morgan.", width: 1024, height: 1536 },
      { src: "/pages/chapter-002/007.webp", alt: "Ethan turns to Ruby and explains that he thought resolving the issue would let him listen. Ruby replies that she did not need him to fix anything, then takes her rose mug outside while Ethan remains at the table.", width: 1024, height: 1536 },
      { src: "/pages/chapter-002/008.webp", alt: "On the porch, Morgan says she did not want Ethan to agree because she was upset. Ruby explains his distraction; Morgan looks down at her keys, and the two agree Ruby does not need to fix their relationship.", width: 1024, height: 1536 },
      { src: "/pages/chapter-002/009.webp", alt: "A little later, Ethan sits alone at the kitchen table with the green mug. He looks down at his hands, wondering what he actually wanted, then walks toward the open porch door in socks.", width: 1024, height: 1536 },
      { src: "/pages/chapter-002/010.webp", alt: "Ethan stands by the door and tells Morgan he wanted to stay home. She admits she heard this as rejection; he sits beside her with space between them and clarifies that he wanted her, but not the drive.", width: 1024, height: 1536 },
      { src: "/pages/chapter-002/011.webp", alt: "Morgan acknowledges the distinction, then studies the car keys in her open palm and explains it did not feel that way. Ethan asks whether he can say no without her hearing it as rejection; she listens.", width: 1024, height: 1536 },
      { src: "/pages/chapter-002/012.webp", alt: "Morgan closes her fingers around her keys and says she can try but may still be disappointed. Ethan offers an open palm and accepts this; she rests her fingertips on it and invites him to join her when he wants to.", width: 1024, height: 1536 },
      { src: "/pages/chapter-002/013.webp", alt: "In the warmly lit kitchen at night, Ethan asks Ruby about the stitch she had mentioned. She says she almost told him it did not matter, and he turns toward her and asks to hear it again.", width: 1024, height: 1536 },
      { src: "/pages/chapter-002/014.webp", alt: "Ruby gestures as if stitching and explains that she wanted to share something she liked, not give Ethan a job. He tells her he is here; she smiles slightly as he listens.", width: 1024, height: 1536 },
      { src: "/pages/chapter-002/015.webp", alt: "All three adults sit at the kitchen table. Ethan says he wants his yes to be sincere; Morgan asks him not to agree just to stop her being upset, and Ruby asks him not to wait for her to say everything is fine.", width: 1024, height: 1536 },
      { src: "/pages/chapter-002/016.webp", alt: "Ethan tells Ruby and Morgan he can start there. Morgan sets her keys on the table and suggests trying the long way another day; Ruby holds her rose mug. In the wide final panel Ethan reflects that showing something is not the same as being heard.", width: 1024, height: 1536 }
    ]
  },
  {
    id: "003",
    arc: 1,
    title: "Right Beside You",
    note: "The first 4 of 16 proposed story pages are an early draft; artwork and story may be revised.",
    cast: ["ethan-walker", "morgan-hayes", "ruby-bennett-walker", "rowan-hayes-walker", "riley-hayes-walker", "avery-bennett-walker"],
    pages: [
      { src: "/pages/chapter-003/001.webp", alt: "A few evenings later, Rowan builds a wooden block tower with Riley watching, while Avery arranges a rainbow of blocks on the living-room rug. She holds up a purple block to show Ethan, who smiles and praises her colors.", width: 1024, height: 1536 },
      { src: "/pages/chapter-003/002.webp", alt: "Morgan knits in an armchair. Riley approaches with a blue block and asks her to look at the tower. Morgan pauses and tells Riley to show her, then smiles and praises the tower's height.", width: 1024, height: 1536 },
      { src: "/pages/chapter-003/003.webp", alt: "Ruby carries a basket of folded towels near the kitchen. Ethan offers help. Ruby rests the basket on the counter and rubs her temple, saying these are the last towels. Ethan lifts the basket and offers to put them away.", width: 1024, height: 1536 },
      { src: "/pages/chapter-003/004.webp", alt: "Later, Ethan holds a cream mug on the gray sofa beside Ruby, while Morgan knits in an armchair. Ethan asks how Ruby's day was. She looks down and answers, “Long.”", width: 1024, height: 1536 }
    ]
  },
  {
    id: "004",
    arc: 1,
    title: "Always the One Who Reaches",
    coverOnly: true,
    note: "Chapter cover preview. Story pages are coming soon.",
    cast: [],
    pages: []
  }
];

// Attach the opening covers before story pages and the end card after them, without renaming pages.
window.REFLECTIONS_CHAPTERS.forEach(function (chapter) {
  var covers = window.REFLECTIONS_COVERS;
  var opening = [];
  if (chapter.opensArc) {
    if (chapter.arc === 1) opening.push(covers.series);
    if (covers[chapter.arc]) opening.push(covers[chapter.arc]);
  }
  var chapterCover = window.REFLECTIONS_CHAPTER_COVERS[chapter.id];
  if (chapterCover) opening.push(chapterCover);
  var endCard = (window.REFLECTIONS_CHAPTER_END_CARDS || {})[chapter.id];
  chapter.pages = opening.concat(chapter.pages || [], endCard ? [endCard] : []);
});
