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
