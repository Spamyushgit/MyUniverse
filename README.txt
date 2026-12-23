OUR LITTLE UNIVERSE — PERSONALISE IN CODE ONLY

1. Extract the ZIP and open the folder in VS Code.
2. Open index.html with Live Server. The website is read-only for visitors.
3. Add photos:
   - Put photos in the images/ folder.
   - Edit CONFIG.memories in script.js for the main photo gallery.
   - Edit CONFIG.polaroids in script.js for the FINAL surprise camera.
   - Example: { image: "images/photo1.jpg", title: "Our day", caption: "Your words ♡" }
   - Polaroids use: { image: "images/polaroid1.jpg", caption: "Your words ♡" }
4. Add music:
   - In script.js, find CONFIG.music.
   - Set youtubeUrl to your YouTube video link.
   - Set startSeconds and endSeconds to the section to loop.
   - Example: 72 means 1:12; 105 means 1:45.
   - Playback starts after she presses Play (browsers block autoplay with sound).
5. Change names in CONFIG.names and the letter in CONFIG.letter / CONFIG.signOff.
6. Flow:
   - Start our recap opens the three surprises.
   - The final polaroid camera unlocks only after all three surprises have been opened.
   - The camera arrow cycles through every photo in CONFIG.polaroids.

There are NO upload, edit, delete, caption-edit, YouTube URL or timestamp fields on the live website.
Only edit script.js and replace/add files in images/.
YouTube videos must allow embedding. Internet is needed for Google Fonts and YouTube playback.
