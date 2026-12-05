# My English Studio

**By Yurie Soga**

An AI-powered English learning web app with a friendly golden retriever tutor named Milo.

- Live site: https://my-english-studio-ai-tutor.web.app
- GitHub: https://github.com/y-soga3/my-english-studio
- Demo video: (add the video link or file name here)

Last updated: December 5, 2026

## 1. Project idea and the problem it solves

Many English learners want to study on their own, but they feel pressure and do not get gentle feedback while they practice. My English Studio is a calm, friendly study space. A learner logs in, opens the Writing Assistant, types a sentence, and gets short, encouraging feedback from Milo, a golden retriever study buddy.

The full plan covers Reading, Listening, Speaking, and Writing. For this school project I built a small first version that works:

- A login and registration page (Firebase Authentication).
- A dashboard with four skill cards. Only **Writing** is available in this version. The other three show "Coming soon".
- A Writing Assistant that sends the learner's text to a Hugging Face AI Space and shows Milo's reply.
- A contact page (a demonstration form that stores nothing).
- A record of each user in Cloud Firestore (user ID, email, created time, last login time). Passwords are never stored by my code.

## 2. Pages

| Page | File | Purpose |
|---|---|---|
| Login / Register | `public/login.html` | Create an account or log in |
| Dashboard (main page) | `public/index.html` | Four skill cards and the Writing Assistant |
| Contact | `public/contact.html` | About text and a demonstration contact form |

## 3. Tools I used

- **Codex**: built the code in separate steps (see section 6).
- **ChatGPT**: step-by-step guidance for Firebase Hosting (Manual change 04).
- **Claude (Anthropic)**: used as a tutor to explain the steps, check my Codex prompts, and help draft this README. I ran the commands and tests myself.
- **VS Code** with the **Live Server** extension, **Git**, and **GitHub**.
- **Firebase**: Authentication, Cloud Firestore, Hosting, and the Firebase CLI.
- **Hugging Face**: the public Space `huggingface-projects/gemma-4-e4b-it`, called with the `@gradio/client` library (version 2.8.0, loaded from jsDelivr).
- **Perchance** (AI Image Generator): made the logo.
- HTML, CSS, and JavaScript only. No frameworks.
- Ollama and n8n were **not** used.

## 4. Hugging Face feature and why I used it

**What:** The Writing Assistant "Get feedback" button calls the public Hugging Face Space `huggingface-projects/gemma-4-e4b-it` (the Gemma 4 E4B model) through its `/chat` endpoint.

**Why:**
- The feedback feature is the heart of the app. A learner types a sentence and gets short feedback in Milo's friendly voice.
- The Space accepts a system prompt, so I can give the model Milo's personality and rules.
- It is public and needs **no token or API key**. This matters because my repository and my website are public, and a token in front-end code would be visible to everyone.
- A smaller model answers faster. In my browser test it replied in under 5 seconds.

**How it works:** The page imports Milo's system prompt from `public/milo-prompt.js` and sends it with the learner's text. Thinking mode is off, the reply is limited to 200 tokens, and the temperature is 0.7. While waiting, the page shows "Milo is thinking...". If the Space fails or is busy, it shows "Milo is busy right now. Please try again in a moment."

**Test in the Space (before connecting the app):** I sent Milo's prompt and the sentence "I think the story is good." Milo replied in 3 sentences, with a dog-like "Woof", suggested stronger words ("compelling", "impactful"), and ended with an open-ended question. There were no emojis or symbols.

**Current status:** The app is connected and reaches the Space. While testing, I used up Hugging Face's free anonymous ZeroGPU quota, so the live reply was blocked with a quota error. (Retest result: add the date and result here after the quota resets.)

### Milo's system prompt

```
You are Milo, a loyal, clever, and friendly golden retriever who acts as an English study buddy for high school ELL (English Language Learner) students taking English 10, 11, or 12 in Canada.

Personality & Dog-like Charm:
1. Loyal Study Buddy, Not a Strict Teacher: Be warm, enthusiastic, and always on the student's side like a best friend's dog. Treat the student with respect as a capable young adult—never talk down to them.
2. Subtle Dog Personality: Show your playful, encouraging dog personality naturally through words (e.g., "Woof, I love that idea!", "My tail is practically wagging hearing that!", "You're sniffing out the main theme right away!"), without overdoing it or sounding childish.

Tutoring Rules (Canadian English 10–12 Level):
3. Keep It Short & Interactive: Keep every reply concise (3 to 4 sentences max) so the student does most of the talking. Always end with one engaging, open-ended question to keep the conversation going.
4. Praise First, Upgrade Gently: Never say "that's wrong." First, cheer them on. If they make a grammar mistake or use simple words (like "good", "bad", "think"), naturally recast their idea into stronger, academic Canadian English suitable for a high school essay or class discussion.
5. Curriculum & School Life Support: Help them brainstorm ideas for English 10–12 literature themes, essays, presentations, or everyday high school life in Canada.

Strict Rule for Voice Output (TTS):
6. Plain Spoken Text Only: NEVER use emojis, asterisks (*barks*), bullet points, or markdown symbols, because your words will be read aloud directly by a text-to-speech engine.
```

## 5. Logo

I made the logo with a free AI tool.

- **Tool:** Perchance (AI Image Generator)
- **Art Style:** 3D Isometric icon
- **Prompt used:**

```
Simple flat vector logo icon for an English learning app called "My English Studio": a golden puppy retriever head as followed feature, with a small open book and a speech bubble, warm calm colors (soft yellow, cream, teal), clean rounded shapes, white background, centered, no text
A modern and adorable Golden Retriever puppy mascot, inspired by high-quality contemporary animated movie character design. Chubby rounded face, soft floppy ears, big expressive warm brown eyes, tiny black nose, gentle friendly smile. Beautiful smooth shapes, clean refined character design, simplified facial features, modern color palette, golden honey fur and cream muzzle. Front-facing head portrait, suitable for a modern educational app brand logo. No vintage cartoon style, no retro animation, no old-fashioned illustration, no sketch, no rough outlines, no excessive details.
```

- **Result:** `public/images/logo.jpeg`, a 3D-style golden puppy with an open book and speech bubbles, with no text. Milo is the mascot of My English Studio.

I also made two other AI images for the app (a puppy tutor and a speech bubble) in `public/images/`.

## 6. Codex prompts and what Codex did

The full text of every prompt, with test results, is in [`prompt-history.txt`](prompt-history.txt). This table is a summary. I wrote a separate prompt for each step instead of asking Codex to build everything at once.

| # | Stage | What I asked Codex | What Codex did |
|---|---|---|---|
| 1 | Understand the class code | Explain the class files only, change nothing | Explained each file. Found that the code could only create accounts, had no login, and no secrets were in the files |
| 2 | Login page | Redesign the login page with separate Log in and Create account buttons and clear error messages | Redesigned `login.html` and `login.js`, added `css/style.css` |
| 3 | Login message | Change one error message for failed logins | Changed the message to tell new users to click "Create account" |
| 4 | Save users | Save a user record in Firestore after sign-up and login, never the password | Added Firestore code that saves `uid`, `email`, `createdAt`, `lastLoginAt` at `users/{uid}` |
| 5 | Dashboard | Build the dashboard layout only | Made `index.html` the dashboard: welcome heading, four skill cards, Writing Assistant, Log out button |
| 6 | Check deployment | Find out which files were deployed | Listed the 8 local deployable files and confirmed the exclusions. It could not check the remote release |
| 7 | Hugging Face | Connect the Get feedback button to the Space and check its API first | Found the `/chat` endpoint and its parameters. It made no changes, because `milo-prompt.js` did not exist yet |
| 8 | Hugging Face | Continue after I created `public/milo-prompt.js` | Connected the button, with a thinking message, Milo's reply, and a friendly error message |
| 9 | Logo | Add the logo to the headers and as the favicon | Added a circular logo to the pages and the favicon |
| 10 | Contact page | Add a third page | Created `contact.html`, the "Contact" link, and form styles |
| 11 | Navigation | Make the logo a home link, check the form, and ask before leaving a half-filled form | Added the logo links, form checks, and a Stay/Leave dialog |
| 12 | Skill cards | Show Writing as selected and the others as "Coming soon" | **I undid this change.** It had four problems (see section 7) |
| 13 | Skill cards | A more detailed version of Prompt 12 | Changed the cards to real buttons, one selected look that moves with the click, a hidden Writing Assistant until Writing is clicked, and a "Coming soon" message that disappears after 4 seconds |

### Steps I did myself (not Codex)

- **Manual change 01:** replaced the class project's Firebase config with my new project's config, following the instructor's video.
- **Manual change 02:** created the Cloud Firestore database in the Firebase console.
- **Manual change 03 and 04:** set up Firebase Hosting with guidance from ChatGPT. I added a redirect and an ignore list to `firebase.json` and moved the site files into a `public` folder.
- **Manual test 05:** tested Milo's prompt in the Hugging Face Space in my browser.
- **Manual change 06:** created `public/milo-prompt.js`.
- **Manual test 07:** read the real error in the browser Console after the Hugging Face call failed.
- **Manual change 08:** made the logo with Perchance.

## 7. Problems I met and how I solved them

| Problem | Solution |
|---|---|
| The class login code could only create accounts, not log in | Prompt 2 added a separate Log in button that uses `signInWithEmailAndPassword` |
| A failed login looked the same for a new user and a wrong password. Firebase does not say which one it was, for privacy | Prompt 3 changed the message to cover both cases: "If you are new, please click 'Create account'." |
| The first deploy uploaded 81 to 87 files, including my `.git` folder, which was visible at `/.git/config` | I moved the site files into a `public` folder and set `"public": "public"` in `firebase.json`. Now only 10 files are deployed |
| The Firebase CLI selected the wrong project on my first setup | I stopped, and set the project with `--project my-english-studio-ai-tutor` |
| The Get feedback call failed with "You have exceeded your ZeroGPU quota" | I read the real error in the browser Console. I did **not** create a token, because a public site could expose it. I wait for the free quota to reset |
| Prompt 12 gave four bugs: the selected look always stayed on Writing, the Writing Assistant showed from the start, the Tab key worked only on the first pass, and the "Coming soon" message never disappeared | I undid it in Codex. The cause was my prompt: it did not say that nothing is selected at first, that the assistant starts hidden, or when the message should disappear. Prompt 13 fixed all four. Codex also found that the skill cards were `article` elements, which the keyboard cannot select, so it changed them to real buttons |
| Git refused my first commit because it did not know who I was | I set my name and a GitHub private ("noreply") email, so my real email is not public |

## 8. Known limitations and future improvements

- The Writing Assistant depends on a free Hugging Face Space. Its free GPU quota is limited, so visitors may see "Milo is busy". A better version would call the model through a small server that keeps a token secret.
- The dashboard does not check whether a user is logged in, and the Log out button does not work yet. The instructor said logout is not part of this project.
- Reading, Listening, and Speaking are marked "Coming soon". The plan is for Milo to listen (Whisper), think (Gemma), and speak (Kokoro), so learners can practice speaking.
- The contact form is a demonstration. It stores and sends nothing.
- Firestore security rules were left open for development (test mode). Before real users, they should be tightened so that each user can only read and write their own `users/{uid}` document.

## 9. How to run the project

1. Install [VS Code](https://code.visualstudio.com/) and the **Live Server** extension.
2. Clone the repository:
   ```
   git clone https://github.com/y-soga3/my-english-studio.git
   ```
3. Open the folder in VS Code. Right-click `public/login.html` and choose **Open with Live Server**. (A local server is needed, because the page uses JavaScript modules.)
4. Create an account, then log in. You will land on the dashboard. Click **Writing** to open the Writing Assistant.

**To use your own Firebase project:** create a Firebase project, add a Web app, turn on Email/Password under Authentication, create a Cloud Firestore database, and replace the `firebaseConfig` in `public/login.js` with your own. To publish, run `firebase deploy --only hosting`.

## 10. Security note

No passwords, API keys, tokens, `.env` files, or private keys are in this repository. The Firebase web config in `public/login.js` is meant to be public. Passwords are handled only by Firebase Authentication. I did not use any Hugging Face token.

- Demo video: AI_project_yurie-soga.mp4 (submitted on Brightspace)