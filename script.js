function ifDemo() {
    const output = document.getElementById('if-output');

    const num = Math.floor(Math.random() * 10);

    if(num>5) {
        output.textContent = num + " is greater than 5";
    } else {
        output.textContent = num + " is less than 5";
    }
}

function loopDemo() {
    const output = document.getElementById('loop-output');

    let text = "";

    for (let i = 1; i <=5; i++){
        text += i + " ";
    }

    output.textContent = text;
}

function add (a,b) {
    return a + b;
}

function functionDemo(){
    const output = document.getElementById('function-output');

    const result = add(3,7);
    output.textContent = "3+7="+result;
}

function variablesDemo(){
    const output = document.getElementById('variable-output');

    // =========================
    // 1. let (mutable variable)
    // =========================
    // Use when:
    // - You expect the value to change later
    // - Example: counters, user input, state in UI

    let name = "Alex";
    // Example of why let is useful:
    // We can safely update it later
    name = "Jordan";

    // =========================
    // 2. const (immutable reference)
    // =========================
    // Use when:
    // - The variable should NOT be reassigned
    // - Default choice in modern JS
    // - Good for config values, fixed data, DOM elements
    const age = 25;

    // IMPORTANT:
    // const does NOT mean "the value cannot change internally"
    // It means the reference cannot be reassigned
    // Example:
    //  const person = {
    //            job: "developer"
    //  };
    //  person.job = "designer"; // ✔ allowed (object mutated)
    //  person = {} ❌ NOT allowed (reassignment)


    // =========================
    // 3. var (legacy variable)
    // =========================
    // Use case:
    // - Avoid in modern code
    // - Only seen in older codebases
    // Why it's problematic:
    // - Function scoped (not block scoped)
    // - Can lead to unexpected bugs
    var isStudent = true;

    //  if (true) {
    //      var isStudent = false; // this overwrites outer variable
    //  }
    // isStudent,declared in a higher scope is now false


    // =========================
    // 4. Arrays (ordered lists)
    // =========================
    // Use when:
    // - You have a collection of items
    // - Order matters
    // - You want to loop through data
    let numbers = [1,2,3];

    // Common operations:
    numbers.push(4); // add item
    numbers.pop();   // remove last item

    // =========================
    // 5. Objects (structured data)
    // =========================
    // Use when:
    // - You want to group related data
    // - Think "real world things"
    let person = {
        job: "developer",
        city: "Glasgow"
    };

    // Accessing properties of an object:
    user.role; // output's the value of the user object's "role" value
    user.location = "London"; // updating value

    let text =
        "Name: " + name + "<br>" +
        "Age: " + age + "<br>" +
        "Student: " + isStudent + "<br>" +
        "Array: " + numbers + "<br>" +
        "Object job: " + person.job + "<br>" +
        "Object city: " + person.city;
    output.innerHTML = text;
}