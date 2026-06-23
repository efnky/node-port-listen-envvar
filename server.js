const express = require("express");

const app = express();
app.get("/", (_req, res) => res.send("node-port-listen-envvar — app.listen(process.env.PORT)"));

// Non-literal: the source regex cannot extract a number from this.
app.listen(process.env.PORT, () =>
  console.log(`listening on ${process.env.PORT}`)
);
