const heading = React.createElement(
  "h1",
  { id: "heading" },
  "Hello React With Namste Javasscript!"
);

console.log(heading);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(heading);

const neastedStr = React.createElement(
  "div",
  { id: "parent" },
  React.createElement("div", { id: "child" }, [
    React.createElement(
      "h1",
      { className: "bg-red-500" },
      "Hello child element"
    ),
    React.createElement(
      "h2",
      { className: "bg-red-500" },
      "Hello child element"
    ),
    React.createElement(
      "h3",
      { className: "bg-red-500" },
      "Hello child element"
    ),
  ])
);

const newStd = React.createElement(
  "div",
  { id: "newElement" },
  React.createElement("div", { id: "child" }, [
    React.createElement("p", { class: "p-element" }, "Hello Paragram Element"),
    React.createElement("p", { class: "p-element" }, "Hello Paragram Element"),
    React.createElement("p", { class: "p-element" }, "Hello Paragram Element"),
  ])
);

const root3 = ReactDOM.createRoot(document.getElementById("root3"));
root3.render(newStd);

console.log(neastedStr);

const root2 = ReactDOM.createRoot(document.getElementById("root2"));

root2.render(neastedStr);
