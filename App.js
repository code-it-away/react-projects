// const heading = React.createElement("h1",{}, "Hello World From React!!");
const root = ReactDOM.createRoot(document.getElementById("root"));
const parent = React.createElement("div",{id:"parent"}, 
    [React.createElement("div",{id:"child1"},
        [React.createElement("h1",{}, "I am h1 Tag"),React.createElement("h2",{}, "I am h2 Tag")]
     )
     ,
      React.createElement("div",{id:"child2"},
        [React.createElement("h1",{}, "I am h1 Tag"),React.createElement("h2",{}, "I am h2 Tag")]
     )]
);
console.log(parent);
root.render(parent);