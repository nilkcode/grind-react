import React from "react";
import ReactDOM from "react-dom/client";

// React.CreatElement => Object => HTMLElement(render)
/*
  Whene It Renderd actually on DOM 
*/
// Creating Element Using React.createElement
const heading = React.createElement(
  "h1",
  { id: "Heading" },
  "Hello React Element 🥳"
);
console.log(heading);

const newHeadingTag = <h1> Hello New Heading Tag Availbale </h1>;

// JSX Element
const jsxHeading = (
  <h1 className="head">
    Hello Namste React Application Hello Namste React Application Hello Namste
    React Application 🚀
  </h1>
);

const JsxNewHeadingComponent = () => (
  <div>
    {newHeadingTag}
    <TitleComponent />
    <h1 className="head">Hello Namste React Application 🚀</h1>
  </div>
);

const TitleComponent = () => <h2>Hello React Title Component</h2>;

console.log(heading);

// React Functional Component

const HeadingComponent = () => (
  <div>
    {newHeadingTag}
    <JsxNewHeadingComponent />
    <h1>Namste React functional Component</h1>;
  </div>
);

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<HeadingComponent />);
