# Yummy · Restaurant website

A responsive dining room concept built with HTML, CSS and vanilla JavaScript. Browse six dishes, explore the dining room and put together a plan for a visit.

[Live demo ↗](https://ahmedgammal00.github.io/yummy-restaurant/) · [Mobile preview](docs/mobile.png) · [Menu data](menu.js) · [Interaction code](site.js)

![Yummy desktop homepage with the featured chilli tofu dish](docs/desktop.png)

## Try it

[Visit the live demo](https://ahmedgammal00.github.io/yummy-restaurant/) or open `index.html` in a modern browser. The photos and scripts are local and the site needs no build step.

- Use the arrows to cycle through the kitchen picks. Choose **Lunch** to filter the menu.
- Open a gallery photo and use the arrow keys to navigate. Press Escape to close it.
- Choose **Plan a visit** and select a date, a time and a party size. The planner checks for past times and Monday closures. The summary stays in the current tab. No reservation is sent.

## Make a change

Edit a dish in [menu.js](menu.js). Each numeric ID matches a file under `images/menu/`. The menu filters are generated from the dishes. Layout, colours and reduced-motion rules live in [style.css](style.css).

With Node.js 20 or later, run `node --test` from the repository root to check navigation targets, image references, menu data and gallery assets.

## Background

This is a portfolio redesign of the Yummy student project. The restaurant imagery comes from the original project, which credited the NTI team. Names, prices and opening hours are illustrative.

For the separate ordering and reservation application, see [Yummy Restaurant System](https://github.com/Ahmedgammal00/yummy-restaurant-system).
