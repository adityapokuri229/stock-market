# Stock Market Game

A live trading game for classrooms, clubs and events. Teams trade 12 assets as prices move every second and news breaks, while a judge runs the clock and a live leaderboard.

It is plain HTML and JavaScript with no build step. Fork it, change the name and logo, and run your own event.

## Try it in a minute

```bash
git clone https://github.com/adityapokuri229/stock-market.git
cd stock-market
python3 -m http.server 8000
```

1. Open the [judge console](http://localhost:8000/admin.html). The password is `judge123`.
2. Add a team with a name and password.
3. Open the [trading screen](http://localhost:8000) in another tab and log in as that team.
4. Press **Start event** in the console, build a portfolio, then start round 1.

This is demo mode: the whole game lives in one browser, so you can try it with no accounts or setup.

## What you get

**For teams:** live line and candlestick charts, buying and short selling, a news feed, portfolio tracking and a research page for each asset.

**For judges:** team setup with custom starting money, start and pause controls, a live leaderboard, a breakdown of each team's trades and CSV export.

**Scoring that rewards more than luck:** 45% return, 25% diversification and 30% share of winning trades by default. Judges can change the weights live.

## Make it yours

Edit [`config.js`](config.js):

| Setting | What it changes |
| --- | --- |
| `name`, `logo` | Branding on both screens |
| `adminPassword` | Judge console password |
| `startingCapital` | Default money for each team |
| `portfolioMinutes` | Length of the portfolio-building phase |
| `firebase` | Lets teams play on their own devices |

### Create a new market

Every game is generated in advance from a seed, so the same seed gives the same prices.

```bash
pip install -r requirements.txt
python3 market_engine.py 7
python3 scrub_game_data.py
```

The second script writes the file players download, without the hidden news scores. To change the assets, news or round length, edit `market_engine.py`. The maths is explained in [How the market works](docs/MODEL.md).

### Play across devices

1. Create a [Firebase](https://console.firebase.google.com) project with a Realtime Database.
2. Turn on **Anonymous** sign-in under Authentication.
3. Set these database rules:

   ```json
   {
     "rules": {
       "game": { ".read": "auth != null", ".write": "auth != null" }
     }
   }
   ```

4. Paste your web app's config into `firebase` in `config.js`.
5. Host the folder on any static host, such as Netlify or GitHub Pages.

## Before you use it for a real event

The game trusts its players. The admin password is in the page source, team passwords are stored as plain text, and future prices are in the data file the browser downloads. That is fine for a supervised room. Don't use it where money or real passwords are involved.

## Credits

Built by [Aditya Pokuri](https://github.com/adityapokuri229) and [Shlok Sinha](https://github.com/Shlok-Sinha) for a school trading event. The version used there is on the [`event/chakravyuh-2026`](https://github.com/adityapokuri229/stock-market/tree/event/chakravyuh-2026) branch.

Prices and news are simulated. Company names belong to their owners and are used only as examples.
