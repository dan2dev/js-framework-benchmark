import { createApp } from "core-query";

const adjectives = ["pretty", "large", "big", "small", "tall", "short", "long", "handsome", "plain", "quaint", "clean", "elegant", "easy", "angry", "crazy", "helpful", "mushy", "odd", "unsightly", "adorable", "important", "inexpensive", "cheap", "expensive", "fancy"]; // prettier-ignore
const colors = ["red", "yellow", "blue", "green", "pink", "brown", "purple", "brown", "white", "black", "orange"]; // prettier-ignore
const nouns = ["table", "chair", "house", "bbq", "desk", "car", "pony", "cookie", "sandwich", "burger", "pizza", "mouse", "keyboard"]; // prettier-ignore

const random = (max) => Math.round(Math.random() * 1000) % max;

let nextId = 1;

const buildData = (count) => {
  const data = new Array(count);
  for (let i = 0; i < count; i++)
    data[i] = {
      id: nextId++,
      label: `${adjectives[random(adjectives.length)]} ${colors[random(colors.length)]} ${nouns[random(nouns.length)]}`,
    };
  return data;
};

// The rows are the <template data-for> in index.html; selecting and removing a row are its data-click actions.
const app = createApp({ rows: [], selected: null });

app.click("#run", () => app.set("rows", buildData(1000)));
app.click("#runlots", () => app.set("rows", buildData(10000)));
app.click("#add", () => app.push("rows", ...buildData(1000)));
app.click("#update", () => {
  const rows = app.get("rows");
  for (let i = 0; i < rows.length; i += 10) app.set(`rows.${i}.label`, rows[i].label + " !!!");
});
app.click("#clear", () => app.set("rows", []));
app.click("#swaprows", () => {
  const rows = app.get("rows");
  if (rows.length > 998) {
    const a = rows[1];
    app.set("rows.1", rows[998]);
    app.set("rows.998", a);
  }
});

app.mount(document.getElementById("main"));
