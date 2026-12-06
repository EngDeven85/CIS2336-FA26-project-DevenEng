# UH Sugar Land Student Center Web App

## Project structure

```text
project-folder/
├── frontend/
│   ├── index.html  (Homepage)
    ├── FAQ.html
    ├── roombooking.html
    ├── reference.html
    ├── DeveloperContact.html
    ├── RoomBookSuccess.html
    ├── RoomBookFail.html
    ├── style.css
│   └── script.js
├── backend/
│   └── app.js
├── Images/
├── package.json
└── README.md
```

## Below is an example of instruction on how to test/run the app (first-time setup). 
## You need to update it to reflect how to test/use your app.

In VS code, open a terminal in the project root (the folder containing both `frontend` and `backend`) and run:

```bash
npm init -y
npm install express path
node backend/app.js

```
Open http://localhost:8070  in a browser and test the interactive web app.

Should Start on index.html and the topnav bar should navigate to all of the selections.
The only topnav bar that has a dropdown menu is the Developer Contact nav.
the icon to the left of the Title 'Sugarland' is a placeholder for an actual logo.
I was unable to find pictures in a timely manner before submission time so I only have the one as I focused on doing the code instead.