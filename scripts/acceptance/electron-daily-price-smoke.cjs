const { verifyDailyPrices } = require("./worldview-price-check.cjs");

/** Legacy entry point retained for automation that invokes the former native daily-price smoke. */
verifyDailyPrices()
  .then((result) => console.log("PASS: retired market UI is absent.", result))
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
