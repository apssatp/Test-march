# Mission March SSC 2027

A Phase II school planner for Ananthapuramu District, covering 1 December 2026 to 14 March 2027.

The planner includes daily session schedules, a month calendar, weekly timetables, exam dates, subject class totals and the LEAP implementation guide. Subject focus highlights matching sessions and calendar dates.

## Run locally

No build step or dependencies are required. Open `index.html` in a browser, or use the included preview server with Node.js:

```sh
node preview.cjs
```

Visit [http://127.0.0.1:4173](http://127.0.0.1:4173).

## Use the planner

- Select a schedule date or choose a date in the calendar.
- Use the seven-day picker above the timetable to switch between dates in the current week.
- Use the Day, Week, Exams and LEAP tabs to switch views.
- Date navigation and subject focus remain available in every view. Expand **More day notes** to read additional instructions; all notes are included when printing.
- Use the left and right arrow keys to change the day when a control is not focused; press `T` to return to today.
- Use **Print schedule** to print the daily view.
- Mark a slip-test LEAP entry complete to keep a personal record on this browser and device.

The checkbox records progress in browser local storage. Marks must be entered separately in the official LEAP app.

## Project files

- `index.html`: page structure and implementation guide.
- `styles.css`: responsive design and print styles.
- `planner.js`: schedule data, calendar, views, filters and local progress tracking.
- `assets/`: responsive versions of the existing LEAP logo.
- `preview.cjs`: local static server.
- `share.jpg`: social preview image.

## Source and attribution

Schedule and instructions: Mission March SSC 2027 Phase II Implementation Plan (November 2026) and BSE, A.P. day-wise schedule. Verify against the official LEAP app.

Original planner attribution: J Narayanaswamy, APO APSS Ananthapuramu. Existing schedule data and attribution are retained.
