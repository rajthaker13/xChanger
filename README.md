# xChanger

xChanger is a 2022 React Native app for stock tournaments built with [Expo 44 and AWS Amplify](./package.json). Its [watchlist](./screens/WatchList.js) runs offline without credentials.

- **Stocks** shows nine original tickers, including TWTR. The [sample prices and changes](./components/watchList/sampleData.js) are illustrative.
- **Lineups** shows [rankings](./components/watchList/TourneyHeaderSlide.js) and [allocations](./components/watchList/TourneyStockSlide.js) for three sample tournaments.

<img src="./docs/watchlist.png" width="320" alt="Watchlist with sample USD prices and percentage changes for nine stocks">

## Preview locally

1. In a separate working Expo project with an `App.js` entry point, copy [screens/WatchList.js](./screens/WatchList.js), [components/watchList](./components/watchList/) and the seven images referenced by [sampleData.js](./components/watchList/sampleData.js). Preserve the relative paths.
2. Set the preview project's `App.js` to the following export, start the project and switch between Stocks and Lineups.

```js
export { default } from './screens/WatchList'
```

This read-only preview was tested in React Native Web at 320 and 390 pixels wide. Native builds and the original Amplify backend remain unverified.

## Optional quotes

Pass a stable `quoteProvider` function to `WatchList`. [StockSlide](./components/watchList/StockSlide.js) calls it per ticker. Return an object or promise with a numeric USD `price` and optional `change` in percentage points. A change of `1.25` displays as `+1.25%`.

[QuoteRow](./components/watchList/QuoteRow.js) shows **Unavailable** for failures or missing prices. Late results are ignored. Lineups always use sample data.
