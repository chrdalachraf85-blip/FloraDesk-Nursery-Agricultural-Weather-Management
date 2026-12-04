# FloraDesk

## Project description

FloraDesk is a web application for managing a plant nursery. It helps staff view and manage plant inventory, monitor stock levels, and check local weather to support watering decisions.

## Features

- Dashboard showing the number of plant references, total quantity, and stock value.
- Plant inventory loaded from a JSON file.
- Add, edit, and delete plants.
- Critical stock badge for plants with a quantity of 5 or less.
- Search by plant name, filter by category, and sort the inventory.
- Weather lookup by city with temperature, wind, precipitation, and watering advice.
- Form validation and visible loading, empty, and error messages.
- Responsive layout for mobile, tablet, and desktop screens.

## Technologies used

- HTML5
- CSS and Tailwind CSS
- Vanilla JavaScript with ES modules
- Vite
- Open-Meteo Geocoding and Forecast APIs

## Project structure

```text
.
├── css/
│   └── style.css
├── data/
│   └── data.js
├── docs/
│   └── screenshots/      
├── js/
│   ├── api.js
│   ├── display.js
│   ├── main.js
│   ├── utils.js
│   └── validation.js
├── public/
│   ├── data/
│   │   └── plants.json
│   └── ...                 # Logo and other public assets
├── index.html
├── package.json
└── README.md
```

## Screenshots

Save screenshots in `docs/screenshots/` using the filenames below. Replace each placeholder with the corresponding screenshot when it is ready.

### Dashboard and inventory — `docs/screenshots/dashboard-inventory.png`

<!-- TODO: Show the header, three dashboard KPIs, weather widget, inventory controls, several plant cards, and at least one Critical Stock badge. -->

![Dashboard and inventory screenshot placeholder](docs/screenshots/dashboard-inventory.png)

### Plant form — `docs/screenshots/plant-form.png`



![Plant form screenshot placeholder](docs/screenshots/plant-form.png)


### Responsive layout — `docs/screenshots/responsive-layout.png`

<!-- TODO: Show the app at 375px mobile, 768px tablet, and 1440px desktop widths. -->

![Responsive layout screenshot placeholder](docs/screenshots/responsive-layout.png)

## Instructions for starting the project

### Requirements

- Node.js
- npm

### Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. The starter inventory is served from `public/data/plants.json` at `/data/plants.json`.

### Create a production build

```bash
npm run build
npm run preview
```
