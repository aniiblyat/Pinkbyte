# Pinkbyte ♡

A blush pink theme for the Spotify desktop app with a silver pocket player, a heart for Liked Songs and synced lyrics in message bubbles.

## Getting started

In Spicetify Marketplace, open **Themes**, search for **Pinkbyte**, install it and reload Spotify. The player and settings use the included theme script.

Open **♡ Pinkbyte** above the playback bar. Under **Character set**, choose **Chiikawa** or **Sanrio / Pixel Art**. The choice controls both the companion and the pair beside the lyrics. Click the microphone on a song with synced lyrics to see the bubbles.

- **Auto** picks a mood using available genre information, song details and artist hints. It falls back to Mix when there is no match.
- **Shuffle** changes the pair. **Lock pair** keeps it across songs. **Save for song** remembers a mood.
- Choose your own left and right images, change the wallpaper or hide the companion. Sound effects are optional.

## How it works

Settings, song preferences and custom images stay in local storage. The Marketplace version loads theme.js from jsDelivr and requests character media from Tenor. The theme processes backgrounds locally during playback. Edges can vary by clip. Network availability, browser support and changes to the desktop player can affect the results.

This is an independent fan theme. Spotify, Spicetify, Tenor and the character owners are unaffiliated. Linked artwork remains with its respective owners. Pixelify Sans is included under the SIL Open Font License in OFL.txt.

### Optional installation count
Clicking the count button in settings sends the theme name and a random locally saved installation ID to https://luuuwuly.luushelf.workers.dev/theme-count once. The database stores a hash for deduplication. The request does not include Spotify account details or listening history. Like other web requests, the host sees your network address. Skip the button to send nothing for this count. Clearing storage or switching devices can create another ID. The total includes past opt-ins even after uninstalling and is not a verified user count.
