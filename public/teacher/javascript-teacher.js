// L(id, group, title, mode, recap, explanation, example, task, check, solution, hint)
// mode: js = run in console, html = preview, text = write and check
const L = (id,group,title,mode,recap,explain,example,task,check,solution,hint) =>
  ({id,group,title,mode,recap,explain,example,task,check,solution,hint});
const has = (c, ...r) => r.every(x => x.test(c));

const lessons = [
L("intro","Start","Meet JavaScript","js","JavaScript (JS) is the language that makes web pages react.","HTML builds the page, CSS styles it and JS gives it behaviour. JS also runs on servers with Node.js. console.log() prints a message.",'console.log("Hello");',"Print: I am learning JS",(c,o)=>/i am learning js/i.test(o),'console.log("I am learning JS");',"Put your sentence between quotes inside console.log()."),
L("html","Web basics","HTML","html","HTML is the skeleton of a web page.","Tags describe content: <h1> is a title, <p> is a paragraph. Most tags open and close.","<h1>My shop</h1>\n<p>Welcome</p>","Make a title with your name and a paragraph about you.",c=>has(c,/<h1>[^<]+<\/h1>/i,/<p>[^<]+<\/p>/i),"<h1>Niki</h1>\n<p>I am a developer.</p>","Close each tag with a slash: </h1>"),
L("css","Web basics","CSS","html","CSS controls colors, sizes and layout.","A rule has a selector, a property and a value.","<style>\n  p { color: blue; }\n</style>\n<p>Blue text</p>","Add an h1 and make its color green.",c=>has(c,/h1\s*\{[^}]*color\s*:\s*green/i,/<h1>/i),"<style>\n  h1 { color: green; }\n</style>\n<h1>Hello</h1>","Write h1 { color: green; } inside <style>."),
L("variables","JavaScript","Variables","js","A variable is a named box that keeps a value.","Use const when you will not reassign it, and let when it can change.",'let score = 10;\nscore = 20;\nconsole.log(score);',"Create const city with your city and print it.",(c,o)=>has(c,/const\s+city\s*=/,/console\.log/)&&o.length>0,'const city = "Brazzaville";\nconsole.log(city);',"const city = \"...\"; then console.log(city);"),
L("types","JavaScript","Data types","js","Every value has a type: text, number, true/false...","typeof tells you the type.",'console.log(typeof "Hi"); // string',"Print the type of the number 25.",(c,o)=>has(c,/typeof/)&&o==="number",'console.log(typeof 25);',"No quotes around a number."),
L("operators","JavaScript","Operators","js","Operators calculate and compare values.","+ - * / do maths. === checks that two values are equal.",'console.log(10 - 4);\nconsole.log(5 === 5);',"Multiply 6 by 7 and print the result.",(c,o)=>has(c,/\*/)&&o==="42",'console.log(6 * 7);',"The multiply sign is *"),
L("conditions","JavaScript","Conditions","js","A condition lets your code make a decision.","if runs when the test is true; else runs otherwise.",'const n = 5;\nif (n > 0) {\n  console.log("positive");\n}',"Set age to 15. Print Adult if age >= 18, else Child.",(c,o)=>has(c,/if\s*\(/,/else/,/>=\s*18/)&&o==="Child",'const age = 15;\nif (age >= 18) {\n  console.log("Adult");\n} else {\n  console.log("Child");\n}',"You need both if (...) { } and else { }."),
L("loops","JavaScript","Loops","js","A loop repeats code so you write it only once.","for has a start, a condition and a step.",'for (let i = 0; i < 3; i++) {\n  console.log(i);\n}',"Print the numbers 1 to 5.",(c,o)=>/for|while/.test(c)&&o==="1|2|3|4|5",'for (let i = 1; i <= 5; i++) {\n  console.log(i);\n}',"Start at 1 and use <= 5."),
L("functions","JavaScript","Functions","js","A function is a reusable block of code.","It takes inputs and can return a result.",'function hello(name) {\n  return "Hi " + name;\n}\nconsole.log(hello("Sam"));',"Write add(a, b) and print add(2, 3).",(c,o)=>has(c,/add/,/return|=>/)&&o==="5",'function add(a, b) {\n  return a + b;\n}\nconsole.log(add(2, 3));',"Use return, then console.log the call."),
L("arrays","JavaScript","Arrays","js","An array is an ordered list.","Counting starts at 0. push() adds to the end.",'const bags = ["red"];\nbags.push("blue");\nconsole.log(bags[0]);',"Make an array of 3 fruits and print its length.",(c,o)=>has(c,/\[/,/\.length/)&&o==="3",'const fruits = ["mango", "banana", "apple"];\nconsole.log(fruits.length);',"Use .length"),
L("objects","JavaScript","Objects","js","An object groups related information.","Each entry is a key and a value.",'const bag = { color: "red", price: 5000 };\nconsole.log(bag.price);',"Create user with name Niki and print user.name.",(c,o)=>has(c,/user\s*=\s*\{/,/user\.name/)&&o==="Niki",'const user = { name: "Niki" };\nconsole.log(user.name);',"Use { name: \"Niki\" }"),
L("dom","JavaScript","The DOM","html","The DOM lets JS change what is on the page.","Find an element, then change it.",'<button id="b">Click</button>\n<script>\ndocument.getElementById("b").onclick = function () { this.textContent = "Hi"; };\n<\/script>',"Make <p id=\"msg\"> and use JS to set its text to Done.",c=>has(c,/id=["']msg["']/,/(getElementById|querySelector)/,/(textContent|innerText)\s*=\s*["']Done/),'<p id="msg">Wait</p>\n<script>\ndocument.getElementById("msg").textContent = "Done";\n<\/script>',"Put the <script> after the paragraph."),
L("api","Server","APIs","js","An API is a waiter between your app and a server.","GET reads data and POST sends data. Data usually travels as JSON. In the browser you call an API with fetch().",'fetch("http://localhost:3000/students")\n  .then(res => res.json())\n  .then(data => console.log(data));',"Turn { name: \"Grace\" } into JSON text and print it (the body of a POST).",(c,o)=>has(c,/JSON\.stringify/)&&o==='{"name":"Grace"}','console.log(JSON.stringify({ name: "Grace" }));',"Use JSON.stringify()"),
L("mongo","Server","MongoDB","text","MongoDB is a database that stores documents that look like JS objects.","Documents live in collections. insertOne() adds and find() searches. This app checks your text; it has no real database.",'db.bags.insertOne({ color: "red" })\ndb.bags.find({ color: "red" })',"Find all students whose level is L2.",c=>/db\.students\.find\(\s*\{\s*["']?level["']?\s*:\s*["']L2["']\s*\}\s*\)/.test(c),'db.students.find({ level: "L2" })',"db.collection.find({ key: value })"),
L("pwa","App","PWA","text","A PWA is a website that can be installed like an app.","It needs HTTPS and a manifest (name, icons, start page). A service worker adds offline use.",'{ "name": "My app", "display": "standalone" }',"Write JSON with name and start_url.",c=>{try{const m=JSON.parse(c);return !!(m.name&&m.start_url)}catch{return false}},'{ "name": "Teacher", "start_url": "index.html" }',"JSON needs double quotes.")
];

// How each lesson connects, told through one bag shop
const links = {
intro:"You will build a bag shop. This is the language that makes it work.",
html:"First the shop needs a page: titles, text and buttons.",
css:"Now style the HTML you just learned.",
variables:"The page looks good. JS now needs to remember things, like a bag's price.",
types:"A variable holds a value, and its type decides what you can do with it.",
operators:"Use your number variables to calculate a total.",
conditions:"Operators give true or false. Conditions act on that answer.",
loops:"A condition keeps a loop going, so you can show many bags.",
functions:"Put code you repeat, like a total, inside a function.",
arrays:"Loops and functions work on lists: your list of bags.",
objects:"Each bag has a name and a price, so the list becomes an array of objects.",
dom:"Show those objects on the HTML page from lesson HTML.",
api:"Your page forgets bags when it closes. It asks a server through an API.",
mongo:"The API saves and reads the objects in a database: page -> API -> MongoDB.",
pwa:"Put the page online and make it installable, then package it for the Play Store."
};

const P = (id,title,mode,brief,steps) => ({id,title,mode,group:"Build your own app",recap:"Practise by building something small.",explain:"Write it yourself, run it, then tick each step.",brief,steps});
const projects = [
  P("p1","Counter","html","Build a counter for bags in a cart. Use: HTML buttons, a let variable, a function and the DOM.",["Show the number 0","A + button adds one","A reset button goes back to 0"]),
  P("p2","To-do list","html","Build a list of bags to make. Use: an input, a button, an array, a loop and the DOM. Do not use a <form>.",["Type a bag and click Add","Save it in an array","Show the array with a loop","Delete a bag"]),
  P("p3","Bag shop","html","Build your shop page. Use: CSS, an array of objects, a loop, a function and the DOM.",["Store 3 bags with name and price","Show each bag","A function shows the total price"]),
  P("p4","Shop with your API","html","Connect a page to your students API as practice for the shop. Use: fetch with GET and POST. First start the API with CORS added.",["Start your API","GET the students and show them","POST a new student from an input","Check the same list in Postman"])
];

const $ = id => document.getElementById(id);
const all = [...lessons, ...projects];
let saved = {done:[],code:{},note:{},ticks:{},at:"intro"};
try { Object.assign(saved, JSON.parse(localStorage.getItem("teacher-v2"))); } catch {}
const save = () => { try { localStorage.setItem("teacher-v2", JSON.stringify(saved)); } catch {} };
let now;

function menu() {
  $("menu").innerHTML = "";
  let group = "";
  all.forEach(l => {
    if (l.group !== group) { group = l.group; $("menu").insertAdjacentHTML("beforeend", `<small>${group}</small>`); }
    const b = document.createElement("button");
    b.textContent = (saved.done.includes(l.id) ? "✓ " : "") + l.title;
    b.className = l === now ? "active" : "";
    b.onclick = () => open(l);
    $("menu").append(b);
  });
  const n = lessons.filter(l => saved.done.includes(l.id)).length;
  $("progress-label").textContent = `${n} of ${lessons.length} lessons passed`;
  $("bar").value = n / lessons.length;
}

function open(l) {
  now = l; saved.at = l.id; save();
  const project = !!l.steps;
  $("group").textContent = l.group;
  $("title").textContent = l.title;
  $("recap").textContent = l.recap;
  $("explain").style.whiteSpace = "pre-line";
  $("explain").textContent = (links[l.id] ? "How it connects: " + links[l.id] + "\n\n" : "") + l.explain;
  $("example").textContent = l.example || "";
  $("example").hidden = project;
  $("task").textContent = project ? l.brief : l.task;
  $("editor").value = saved.code[l.id] || "";
  $("note").value = saved.note[l.id] || "";
  $("check").hidden = $("hint").hidden = project;
  $("run").hidden = l.mode === "text";
  $("console").hidden = l.mode === "html";
  $("preview").hidden = l.mode !== "html";
  $("console").textContent = "";
  $("preview").srcdoc = "";
  $("feedback").hidden = true;
  $("checklist").innerHTML = "";
  (l.steps || []).forEach((step, i) => {
    const li = document.createElement("li");
    li.innerHTML = `<label><input type="checkbox"> ${step}</label>`;
    const box = li.querySelector("input");
    box.checked = !!saved.ticks[l.id + i];
    box.onchange = () => {
      saved.ticks[l.id + i] = box.checked;
      saved.done = saved.done.filter(x => x !== l.id);
      if (l.steps.every((_, j) => saved.ticks[l.id + j])) saved.done.push(l.id);
      save(); menu();
    };
    $("checklist").append(li);
  });
  menu();
}

// Runs the code in a worker so an endless loop cannot freeze the app
function execute(code) {
  return new Promise(resolve => {
    const src = `const out=[];console.log=(...v)=>out.push(v.map(x=>typeof x==="object"?JSON.stringify(x):String(x)).join(" "));
onmessage=e=>{let error="";try{new Function(e.data)()}catch(x){error=x.name+": "+x.message}postMessage({out,error})}`;
    const url = URL.createObjectURL(new Blob([src], {type:"text/javascript"}));
    const worker = new Worker(url);
    const end = result => { clearTimeout(timer); worker.terminate(); URL.revokeObjectURL(url); resolve(result); };
    const timer = setTimeout(() => end({out:[], error:"Too slow: check for an endless loop."}), 2000);
    worker.onmessage = e => end(e.data);
    worker.postMessage(code);
  });
}

async function run() {
  const code = $("editor").value;
  if (now.mode === "html") { $("preview").srcdoc = code; return {out:[], error:""}; }
  if (now.mode === "text") return {out:[], error:""};
  const r = await execute(code);
  $("console").textContent = [...r.out, r.error].filter(Boolean).join("\n") || "Nothing printed yet.";
  return r;
}

function explainError(e) {
  if (/is not defined/.test(e)) return "You used a name that does not exist. Check spelling, capitals and quotes.";
  if (/SyntaxError/.test(e)) return "Something is missing. Count your ( ), { } and quotes.";
  if (/constant/.test(e)) return "A const cannot be reassigned. Use let.";
  return "Read the error, then check that line.";
}

function feedback(good, title, text, solution) {
  const f = $("feedback");
  f.hidden = false;
  f.className = "card " + (good ? "good" : "bad");
  f.innerHTML = "<strong></strong><p></p>";
  f.querySelector("strong").textContent = title;
  f.querySelector("p").textContent = text;
  if (solution) {
    const d = document.createElement("details");
    d.innerHTML = "<summary>Show me one way to do it</summary><pre></pre>";
    d.querySelector("pre").textContent = solution;
    f.append(d);
  }
}

$("run").onclick = run;
$("check").onclick = async () => {
  const l = now, code = $("editor").value;
  const r = await run();
  if (l !== now) return;
  if (!r.error && l.check(code, r.out.join("|"))) {
    if (!saved.done.includes(l.id)) saved.done.push(l.id);
    save(); menu();
    const next = all[all.indexOf(l) + 1];
    feedback(true, "Passed!", "Well done. A good habit: use clear names and keep your code indented.");
    const b = document.createElement("button");
    b.textContent = "Next: " + next.title;
    b.onclick = () => { open(next); scrollTo(0, 0); };
    $("feedback").append(b);
  } else {
    const why = r.error ? explainError(r.error) : "The result does not match the exercise yet. Hint: " + l.hint;
    feedback(false, "Not yet. Fix it from here.", why, l.solution);
  }
};
$("hint").onclick = () => feedback(false, "Hint", now.hint);
$("reset").onclick = () => { if ($("editor").value) { $("editor").value = ""; delete saved.code[now.id]; save(); } };
$("editor").oninput = () => { saved.code[now.id] = $("editor").value; save(); };
$("note").oninput = () => { saved.note[now.id] = $("note").value; save(); };

open(all.find(l => l.id === saved.at) || all[0]);
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js");
