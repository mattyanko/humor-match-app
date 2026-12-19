# Banter

**Product brief · Interactive dating prototype**

Give two people something to talk about before either has to say hello. A dater picks a punchline, sees what made someone else laugh, and decides whether to send a like. The first session succeeds when the dater can turn that joke into a personal opener and find it again in Likes.

## The first encounter

Open Discover on Mira, 29, in Fort Greene. Her portrait sits beside the prompt she chose.

> Eleven minutes into our first date, someone asks how we met. Make something up.

- **A** · Same therapist. Scheduling error.
- **B** · We both stood up at “speak now.”
- **C** · We were the only two at a flash mob.

Let the dater choose a line or write their own. Keep Mira’s pick hidden until they commit. If they choose B, show “You both picked B” with the line. Otherwise, label both answers clearly. A shared laugh says nothing about mutual interest. Keep the reveal simple and let the jokes carry the tone.

Offer **Like** with an optional note. A dater might write “Which one of us caught the bouquet on the way out?” **Pass** stays available throughout. Either action advances to the next person. Another joke keeps the conversation going with the same person. All three rounds remain available until you pass or like. Notes follow the person, and a like saves the selected joke and answer.

## Four places to go

| View | What the dater can do |
| --- | --- |
| Discover | Browse six fictional profiles one at a time, open a short bio, and return to the same prompt. At the end, replay the deck or revisit Likes. |
| My humor | Take six optional questions, see your style mix and compare the ranked lineup. |
| Likes | Review people they liked and any notes they saved. Start with an empty state that leads back to Discover. A like alone never opens a chat. |
| Chats | Open a conversation with Alex, 30, an existing mutual match outside the deck. Continue their book club joke. Clearly label the simulation and append only messages the dater writes. |

## Look and feel

Use a warm comedy magazine layout with a prominent portrait, bold setup, three lettered choices, a write-in option and a quieter Pass. On desktop, place the portrait beside the joke. On phones, crop the portrait above the setup and keep navigation within reach. After the reveal, prioritize the answers, optional opener and Like.

## Release checks

- Start directly in Discover. Test a shared pick, a different pick and a write-in. Reject blank answers and blank chat messages. Allow a like without a note.
- Pass before or after revealing. Check that the next profile starts fresh and Likes stays unchanged.
- Refresh after a reveal, a like and a chat message. Restore progress and saved content locally. Replay keeps likes and chat history, with at most one like per profile.
- Complete the loop with a keyboard and on a narrow phone. Check visible focus, readable answers, and controls reachable with the keyboard open. Keep all data on the device and make the fictional setting clear.

## Humor overlap

Each preset answer counts toward one of four styles. Free text is unscored. Each joke contributes at most once, even after replay. Retaking the optional test replaces the previous test answers. Every fictional profile has six sample test responses and three favorite punchlines.

For each style, take the smaller of the two people's proportions. Add the four results and round to a percentage. This estimates similarity in joke preferences. Early results can change quickly. Discover ranks the unplayed profiles with each new pick. A test completed during a joke keeps the current person in place. Replay sorts the full set again.

## Mobile test

Upload only `mobile-test/index.html` to a new folder inside the GitHub Pages publishing directory. Open that folder's Pages URL on a phone. The single file embeds all scripts, images, styles and fonts. Saving answers requires browser storage.

## Run it

Open `public/banter/index.html` directly or use the existing Vite dev command and visit `/humor-match-app/banter/`. The prototype also runs on any static server that serves the contents of that directory. The relative URLs support deployment in a subdirectory. No Firebase configuration is needed.

Use the avatar menu to change your demo name, edit your bio or reset all local progress. The prototype uses a single localStorage entry, `banter.demo.v1`. Shared browsers share that state. Likes hold one saved selection and note per profile. Replaying and liking again updates that record.

The only chat is a scripted starting exchange with fictional Alex. Added messages remain local and receive no automatic replies. The demo includes no real contact, account verification, location tracking or matching service. Real dating would require explicit consent to share answers, account and privacy controls, moderation, reporting, blocking, and a way for both people to express interest before chat.

Bricolage Grotesque and DM Sans are bundled with their licenses. Image credits are in `public/banter/images/credits.txt`.
