// All people, responses and messages in this demo are fictional.
const profiles = [
  {
    id:'mira', name:'Mira', age:29, area:'Fort Greene', interests:['Film photos','Salsa','Dim sum'],
    bio:'I keep a photo booth strip from every birthday since I turned 19.',
    prompt:'Eleven minutes into our first date, someone asks how we met. Make something up.',
    answers:['Same therapist. Scheduling error.','We both stood up at “speak now.”','We were the only two at a flash mob.'],
    pick:1, opener:'Which one of us caught the bouquet on the way out?'
  },
  {
    id:'theo', name:'Theo', age:32, area:'Sunnyside', interests:['Woodworking','Pasta','Long walks'],
    bio:'I built my dining table a little too wide. We have to sit on the same side.',
    prompt:'There’s a bathtub in the kitchen. Write the listing.',
    answers:['Soaking tub with a view of the range.','Finally, a place to rinse lasagna.','Open concept. Very, very open.'],
    pick:0, opener:'Can we see it again when the soup’s on?'
  },
  {
    id:'jules', name:'Jules', age:28, area:'Chinatown', interests:['Ceramics','Pool','Galleries'],
    bio:'I make mugs with a little dip in the handle for your thumb.',
    prompt:'We’re staring at a blank museum wall. Impress me.',
    answers:['It’s much bigger in person.','Step back a little. You’re in it.','Can I get this one as a magnet?'],
    pick:2, opener:'Would you hang it next to the takeout menus or give it a wall of its own?'
  },
  {
    id:'sam', name:'Sam', age:30, area:'Prospect Heights', interests:['Dogs','Softball','Crosswords'],
    bio:'My dog June knows which bank branches have treats.',
    prompt:'June drops one wet sock in your lap. Your move?',
    answers:['Offer immunity for the other one.','Put it on. We’re family now.','“Do you have this in black?”'],
    pick:0, opener:'I can get June to talk. How much cheese do you have?'
  },
  {
    id:'nia', name:'Nia', age:31, area:'Harlem', interests:['Karaoke','Tennis','Live jazz'],
    bio:'I sing alto in a choir that rehearses above a boxing gym.',
    prompt:'The karaoke screen dies mid-song. What do we sing?',
    answers:['An apology in the same key.','Whatever the exit sign gives us.','The drink menu. You take the highballs.'],
    pick:2, opener:'Can you hold a note through the seasonal cocktails?'
  },
  {
    id:'ben', name:'Ben', age:27, area:'Greenpoint', interests:['Bike rides','Birding','Baking'],
    bio:'I take my dad birding on Sundays. He brings a bagel for each of us.',
    prompt:'The bodega cat got promoted. What’s his new gig?',
    answers:['Head of dairy. Huge conflict of interest.','Regional manager. He’s got both windows.','Undercover. Mostly in the bread.'],
    pick:1, opener:'Does he get a company car or just the box it came in?'
  }
]
const match = {
  id:'alex', name:'Alex', age:30, area:'Astoria', interests:['Paperbacks','Ferries','Trivia'],
  bio:'I take the ferry home even when it adds twenty minutes.',
  prompt:'We start a two-person book club. What’s rule one?',
  answer:'We take turns being the one who read it.',
  history:[
    ['them','I read the inside flap. How’s your half going?'],
    ['me','Finished the back cover. Critics loved it.'],
    ['them','That’s a wrap. Want to discuss over dumplings?']
  ]
}
// A joke has three punchlines. Tags follow the order of the answers.
// D = deadpan, A = absurd, W = wordplay, P = playing along.
const styles = {D:'Deadpan', A:'Absurd', W:'Wordplay', P:'Playing along'}
const extra = {
  mira:[
    {prompt:'The photo booth printed a fifth picture of two empty seats. Caption it.',
     answers:['Our first fight.','The chairs asked for a copy.','We needed some exposure.'],
     tags:'DAW',pick:0,opener:'Do we frame it or give the chairs their privacy?'},
    {prompt:'The salsa instructor says to lead with confidence. What do you do?',
     answers:['Ask the floor for a dance.','Introduce myself as the instructor.','Salsa? I brought chips.'],
     tags:'APW',pick:1,opener:'How long before the real instructor notices?'}
  ],
  theo:[
    {prompt:'Our pasta dough won’t rise. What’s the diagnosis?',
     answers:['It’s pasta.','It kneads some space.','It’s waiting for a standing ovation.'],
     tags:'DWA',pick:0,opener:'What other disasters can you fix with two words?'},
    {prompt:'I made a table with three good legs and one short one. Pitch it to a buyer.',
     answers:['A little off balance, like its maker.','Comes with a free volume of the encyclopedia.','It bows when you serve dinner.'],
     tags:'DPA',pick:2,opener:'What should we serve for the encore?'}
  ],
  jules:[
    {prompt:'We’ve accidentally bought a 40-pound vase. How do we get it home?',
     answers:['Call a cab and tell it to act casual.','Put it on the lease. We live here now.','We’ll have to urn a little extra for movers.'],
     tags:'APW',pick:2,opener:'Can I pay the movers in pottery?'},
    {prompt:'I just sank the cue ball on our first date. Say something encouraging.',
     answers:['That was absolutely a ball.','I’ll distract the bartender. Put it back.','You really know how to make a splash.'],
     tags:'DPW',pick:2,opener:'Want to see my signature move, missing the table?'}
  ],
  sam:[
    {prompt:'June is running for mayor of the dog park. What’s on her poster?',
     answers:['More bark for your buck.','Every stick is a public stick.','Paid for by a very wealthy squirrel.'],
     tags:'WPA',pick:1,opener:'You’re hired. What’s the plan for the squirrel vote?'},
    {prompt:'We need a team name for a softball league we’re definitely going to lose.',
     answers:['The Participation Trophies','The Bat Intentions','Three Raccoons in a Jersey'],
     tags:'DWA',pick:2,opener:'I can be the bottom raccoon if you can bat.'}
  ],
  nia:[
    {prompt:'My choir has to share a room with a boxing class. Name our first album.',
     answers:['The Sound of Violence','We Asked for Tuesdays','Left Hook, Right Harmony'],
     tags:'WDP',pick:0,opener:'Which song should we open with?'},
    {prompt:'There’s a piano in the elevator. What do you request?',
     answers:['Anything in A flat. I’m on four.','A duet with the doors.','A very short concert.'],
     tags:'WAD',pick:0,opener:'Should we take the long way to the lobby?'}
  ],
  ben:[
    {prompt:'A pigeon joins us for brunch and refuses to leave. Explain.',
     answers:['He’s here for the early bird special.','He’s my emergency contact.','He got here first.'],
     tags:'WAD',pick:1,opener:'Does he pick up when you call?'},
    {prompt:'My bagel came with a hole so big the cream cheese fell through. What now?',
     answers:['File a missing centers report.','I’ve seen worse in this neighborhood.','Order another bagel to use as a coaster.'],
     tags:'PDA',pick:0,opener:'Can we get a sketch artist down here?'}
  ]
}
// Recorded preferences for the fictional cast on the same six quiz setups.
const samples = {
  mira:['DPA','PDPPAD'], theo:['DAP','DDADDA'], jules:['DPA','WWPWDP'],
  sam:['PAD','PAAPPP'], nia:['DAW','WWWWAD'], ben:['WPA','AAAPAA']
}
for(const person of profiles){
  const [tags,quiz]=samples[person.id]
  const {prompt,answers,pick,opener}=person
  person.jokes=[{prompt,answers,pick,opener,tags},...extra[person.id]]
  person.quiz=quiz
}
const assessment=[
  {prompt:'The waiter asks if we’ve been here before.',
   tags:'DWAP',answers:['At this table? No.','Only in a past lunch.','My ghost comes here on Thursdays.','Lower your voice. We’re undercover.']},
  {prompt:'You find a tiny door in the wall of your apartment.',
   tags:'APDW',answers:['A mouse slides a rent increase under it.','Knock. I should meet the neighbors.','That explains the second bedroom.','I’m keeping a low profile.']},
  {prompt:'A friend texts “I’m five minutes away” from their couch.',
   tags:'WADP',answers:['Sofa, so good.','The couch pulls into the driveway.','See you in forty.','I’ll tell the waiter traffic is awful in your hallway.']},
  {prompt:'Our waiter brings two spoons and one dessert.',
   tags:'PWDA',answers:['I challenge you to a duel.','May the best flan win.','I see they’ve forgotten yours.','The spoons start fighting over custody.']},
  {prompt:'You’re asked to give a toast at a wedding you wandered into.',
   tags:'ADPW',answers:['I hand the mic to the cake.','I’ve known them both for minutes.','First, a few words on behalf of table twelve.','Let’s raise a glass to the perfect pear.']},
  {prompt:'The train stops. The conductor says we’re waiting for a signal.',
   tags:'DPWA',answers:['I had no plans this year.','I wave both hands out the window.','Sounds like a platform for change.','The moon blinks twice. We’re moving.']}
]
