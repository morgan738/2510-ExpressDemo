//import express from 'express'
const express = require("express");
const app = express();
const { data, data2 } = require("./data");

app.get("/", (req, res, next) => {
  res.send("hello world");
});

app.get("/api/numbers", (req, res, next) => {
  //throw new Error("Scripted error for testing");
  res.send(data2);
});

app.get("/api/numbers/:id", (req, res, next) => {
  const { id } = req.params;
  //console.log(id);
  if (!data2[id * 1]) {
    res.send("Not available");
  }
  res.send(data2[id * 1]);
});

app.use("/{*path}", (req, res, next) => {
  res.status(404).send("Not a route");
});

app.use((err, req, res, next) => {
  console.log("error handling");
  res.status(500).send(err.message);
});

const init = () => {
  const PORT = 3000;
  app.listen(PORT, () => {
    console.log(`Listening on port ${PORT}`);
  });
};

init();
