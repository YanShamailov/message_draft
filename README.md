# Message Draft

A message editor built with React and TypeScript. It shows a character count and automatically saves your draft in the browser as you type. Reload the page to pick up where you left off. Select **Clear draft** to empty the editor and delete the saved draft.

## Getting started

You'll need Node.js and npm. Node.js 24 works with this project.

From the project root, install the dependencies and start the development server.

```bash
npm ci
npm run dev
```

Open the URL that Vite prints next to `Local` in your terminal.

## HW47 questions and answers

### 1. Why would the draft disappear on reload if it were stored only in `useState`?

Reloading the page restarts the app. React initializes the component's state again, so any text stored only in memory is lost.

### 2. What does `useEffect` do in this app?

The effect saves the text in `localStorage` under the key `message-draft`. When the editor is empty, the effect removes the key. This happens whether you select **Clear draft** or delete the last character yourself.

### 3. Why include the text in the effect's dependency array?

With `[textArea]`, the effect runs when the component mounts and whenever the text changes. With an empty dependency array (`[]`), the effect would skip subsequent edits, leaving them unsaved.

### 4. Why read the saved draft when initializing state?

The editor displays the saved text on the first render. Starting with an empty string could cause the effect to delete the draft before the app loads it. Passing an initializer function to `useState` also avoids reading from storage on every render.

### 5. Can I access the draft on another computer?

No. The browser keeps `localStorage` data on the device, separate for each site and browser profile. The app doesn't send drafts to a server or sync them across devices.

## Autosave tests

All four scenarios passed in Chrome.

| Steps | Observed result |
| --- | --- |
| Open the app with no saved draft. | The editor was empty and the character count was 0. |
| Type a message and reload the page. | The editor restored the message and displayed the correct character count. |
| Add a second line and reload again. | The editor restored both lines, including the latest changes. |
| Select **Clear draft** and reload the page. | The editor stayed empty, the count was 0, and the `message-draft` key was absent from `localStorage`. |
