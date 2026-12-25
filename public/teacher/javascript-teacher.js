const lessons = {
    variables: {
        number: "LESSON 01",
        title: "Variables",
        explanation: "Variables store information for later use. Use <code>const</code> when the value should not be reassigned, and <code>let</code> when it may change.",
        code: 'const name = "Nickson";\nlet age = 25;\n\nconsole.log(name);\nconsole.log(age);',
        challengeTitle: "Create a student card",
        challengeText: "Store your name and age in variables, then print both values.",
        tests: [
            {
                title: "Test 1 of 3: Create a student card",
                text: "Create a name and age variable, then print both values.",
                example: 'const name = "Nickson";\nlet age = 25;\nconsole.log(name);\nconsole.log(age);',
                validate(code, output) {
                    return /\bconst\s+\w+\s*=/.test(code)
                        && /\blet\s+\w+\s*=/.test(code)
                        && (code.match(/console\.log\s*\(/g) || []).length >= 2
                        && output.length >= 2;
                },
            },
            {
                title: "Test 2 of 3: Change a value",
                text: "Create a score with let, change it, and print the new score.",
                example: 'let score = 10;\nscore = 20;\nconsole.log(score);',
                validate(code, output) {
                    return /\blet\s+\w+\s*=/.test(code)
                        && /\b\w+\s*=\s*[^=;]/.test(code)
                        && /console\.log\s*\(/.test(code)
                        && output.length === 1;
                },
            },
            {
                title: "Test 3 of 3: Print a label",
                text: "Create a product and price, then print one sentence containing both values.",
                example: 'const product = "Book";\nconst price = 12;\nconsole.log(product + " costs $" + price);',
                validate(code, output) {
                    return (code.match(/\b(?:const|let)\s+\w+\s*=/g) || []).length >= 2
                        && /console\.log\s*\(/.test(code)
                        && output.length === 1
                        && output[0].length > 0;
                },
            },
        ],
    },
    types: {
        number: "LESSON 02",
        title: "Data types",
        explanation: "JavaScript values have types. Strings contain text, numbers contain calculations, and booleans contain <code>true</code> or <code>false</code>.",
        code: 'const name = "Nickson";\nconst age = 25;\nconst learning = true;\n\nconsole.log(typeof name);\nconsole.log(typeof age);\nconsole.log(typeof learning);',
        challengeTitle: "Describe a student",
        challengeText: "Create a string, a number, and a boolean. Print the type of each value.",
        tests: [
            {
                title: "Test 1 of 3: Check a string",
                text: "Create a string and print typeof the string.",
                example: 'const name = "Nickson";\nconsole.log(typeof name);',
                validate(code, output) {
                    return /["'`][^"'`]+["'`]/.test(code)
                        && /typeof\s+\w+/.test(code)
                        && output.includes("string");
                },
            },
            {
                title: "Test 2 of 3: Check a number",
                text: "Create a number and print typeof the number.",
                example: 'const age = 25;\nconsole.log(typeof age);',
                validate(code, output) {
                    return /=\s*\d+(?:\.\d+)?/.test(code)
                        && /typeof\s+\w+/.test(code)
                        && output.includes("number");
                },
            },
            {
                title: "Test 3 of 3: Check a boolean",
                text: "Create a boolean and print typeof the boolean.",
                example: 'const learning = true;\nconsole.log(typeof learning);',
                validate(code, output) {
                    return /\b(?:true|false)\b/.test(code)
                        && /typeof\s+\w+/.test(code)
                        && output.includes("boolean");
                },
            },
        ],
    },
    conditions: {
        number: "LESSON 03",
        title: "Conditions",
        explanation: "A condition chooses which code to run. An <code>if</code> statement runs only when its condition is true.",
        code: 'const age = 18;\n\nif (age >= 18) {\n    console.log("Access allowed");\n} else {\n    console.log("Access denied");\n}',
        challengeTitle: "Check an age",
        challengeText: "Change the age and use if/else to decide whether the person is an adult.",
        tests: [
            {
                title: "Test 1 of 3: Check adulthood",
                text: "Use an if statement to allow access when age is at least 18.",
                example: 'const age = 20;\nif (age >= 18) {\n    console.log("Access allowed");\n}',
                validate(code, output) {
                    return /\bif\s*\(/.test(code)
                        && /\bage\s*>=?\s*18|18\s*<=?\s*age/.test(code)
                        && output.length >= 1;
                },
            },
            {
                title: "Test 2 of 3: Add an else",
                text: "Use if and else to deny access when the age is below 18.",
                example: 'const age = 15;\nif (age >= 18) {\n    console.log("Access allowed");\n} else {\n    console.log("Access denied");\n}',
                validate(code, output) {
                    return /\bif\s*\(/.test(code)
                        && /\belse\b/.test(code)
                        && /age\s*[<>=!]+/.test(code)
                        && output.length >= 1;
                },
            },
            {
                title: "Test 3 of 3: Add a middle grade",
                text: "Use if, else if, and else to assign a grade for a score.",
                example: 'const score = 75;\nif (score >= 80) {\n    console.log("A");\n} else if (score >= 60) {\n    console.log("B");\n} else {\n    console.log("C");\n}',
                validate(code, output) {
                    return /\bif\s*\(/.test(code)
                        && /\belse\s+if\s*\(/.test(code)
                        && /\belse\b/.test(code)
                        && /console\.log\s*\(/.test(code);
                },
            },
        ],
    },
    loops: {
        number: "LESSON 04",
        title: "Loops",
        explanation: "Loops repeat code. A <code>for</code> loop is useful when you know how many times repetition should happen.",
        code: 'for (let number = 1; number <= 5; number++) {\n    console.log(number);\n}',
        challengeTitle: "Count to ten",
        challengeText: "Change the loop so it prints every number from 1 to 10.",
        tests: [
            {
                title: "Test 1 of 3: Count from 1 to 5",
                text: "Write a for loop that prints the numbers 1 through 5.",
                example: 'for (let number = 1; number <= 5; number++) {\n    console.log(number);\n}',
                validate(code, output) {
                    return /\bfor\s*\(/.test(code)
                        && /console\.log\s*\(/.test(code)
                        && output.join(" ").split(/\s+/).join(" ") === "1 2 3 4 5";
                },
            },
            {
                title: "Test 2 of 3: Count from 1 to 10",
                text: "Write a for loop that prints every number from 1 through 10.",
                example: 'for (let number = 1; number <= 10; number++) {\n    console.log(number);\n}',
                validate(code, output) {
                    return /\bfor\s*\(/.test(code)
                        && /console\.log\s*\(/.test(code)
                        && output.join(" ").trim() === "1 2 3 4 5 6 7 8 9 10";
                },
            },
            {
                title: "Test 3 of 3: Add numbers in a loop",
                text: "Use a loop to add the numbers 1 through 5 and print 15.",
                example: 'let total = 0;\nfor (let number = 1; number <= 5; number++) {\n    total += number;\n}\nconsole.log(total);',
                validate(code, output) {
                    return /\bfor\s*\(/.test(code)
                        && /\+=/.test(code)
                        && /console\.log\s*\(/.test(code)
                        && output.includes("15");
                },
            },
        ],
    },
};

const lessonButtons = document.querySelectorAll(".lesson-button");
const lessonNumber = document.querySelector("#lesson-number");
const lessonTitle = document.querySelector("#lesson-title");
const lessonExplanation = document.querySelector("#lesson-explanation");
const lessonExample = document.querySelector("#lesson-example");
const codeEditor = document.querySelector("#code-editor");
const consoleOutput = document.querySelector("#console-output");
const runButton = document.querySelector("#run-button");
const resetButton = document.querySelector("#reset-button");
const nextButton = document.querySelector("#next-button");
const lessonStatus = document.querySelector("#lesson-status");
const challengeTitle = document.querySelector("#challenge-title");
const challengeText = document.querySelector("#challenge-text");
const challengeLabel = document.querySelector("#challenge-label");
const learningNote = document.querySelector("#learning-note");
const saveNoteButton = document.querySelector("#save-note-button");
const noteStatus = document.querySelector("#note-status");
const savedNoteCard = document.querySelector("#saved-note-card");
const savedNoteText = document.querySelector("#saved-note-text");
const understandButton = document.querySelector("#understand-button");
const reviewButton = document.querySelector("#review-button");
const exerciseButtons = document.querySelectorAll(".exercise-button");
const progressLabel = document.querySelector("#progress-label");
const progressFill = document.querySelector("#progress-fill");

let currentLesson = "variables";
const completedLessons = new Set();
const testIndexes = new Map();

function updateExerciseButtons(key) {
    const currentTest = completedLessons.has(key) ? 3 : (testIndexes.get(key) || 0);

    exerciseButtons.forEach((button, index) => {
        button.disabled = index > currentTest;
        button.classList.toggle("active", index === currentTest && !completedLessons.has(key));
        button.classList.toggle("passed", index < currentTest);

        const status = button.querySelector("span");
        if (index < currentTest) {
            status.textContent = "Passed";
        } else if (index === currentTest && !completedLessons.has(key)) {
            status.textContent = "Current";
        } else if (completedLessons.has(key)) {
            status.textContent = "Passed";
            button.classList.add("passed");
        } else {
            status.textContent = "Locked";
        }
    });
}

function loadSavedNote(key) {
    const storedValue = localStorage.getItem(`javascript-teacher-note-${key}`);
    let note = null;

    if (storedValue) {
        try {
            note = JSON.parse(storedValue);
        } catch {
            note = { text: storedValue, rating: "review" };
        }
    }

    if (typeof note === "string") {
        note = { text: note, rating: "review" };
    }

    if (!note || !note.text) {
        learningNote.value = "";
        savedNoteCard.hidden = true;
        noteStatus.textContent = "";
        return;
    }

    learningNote.value = note.text;
    savedNoteText.textContent = note.text;
    savedNoteCard.hidden = false;
    savedNoteCard.classList.toggle("understood", note.rating === "understood");
    noteStatus.textContent = note.rating === "understood"
        ? "Saved - you understand this section."
        : "Saved - review this section.";
}

function loadLesson(key) {
    currentLesson = key;
    const lesson = lessons[key];
    const testIndex = completedLessons.has(key) ? lesson.tests.length : (testIndexes.get(key) || 0);

    lessonButtons.forEach((button) => {
        button.classList.toggle("active", button.dataset.lesson === key);
    });

    lessonNumber.textContent = lesson.number;
    lessonTitle.textContent = lesson.title;
    lessonExplanation.innerHTML = lesson.explanation;
    consoleOutput.textContent = "";
    loadSavedNote(key);
    updateExerciseButtons(key);

    if (completedLessons.has(key)) {
        lessonExample.textContent = lesson.code;
        codeEditor.value = "";
        challengeLabel.textContent = "ALL 3 TESTS PASSED";
        challengeTitle.textContent = "Lesson complete";
        challengeText.textContent = "You passed all 3 tests. Review or choose another lesson.";
        nextButton.textContent = "Completed";
        lessonStatus.textContent = "Completed";
    } else {
        const test = lesson.tests[testIndex];
        lessonExample.textContent = test.example || lesson.code;
        codeEditor.value = "";
        challengeLabel.textContent = `YOUR TEST ${testIndex + 1} OF 3`;
        challengeTitle.textContent = test.title;
        challengeText.textContent = test.text;
        nextButton.textContent = "Review example";
        lessonStatus.textContent = testIndex === 0 ? "Test 1 not started" : `Test ${testIndex + 1} ready`;
    }

    lessonStatus.classList.toggle("completed", completedLessons.has(key));
}

lessonButtons.forEach((button) => {
    button.addEventListener("click", () => loadLesson(button.dataset.lesson));
});

exerciseButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const selectedTest = Number(button.dataset.test);
        const currentTest = testIndexes.get(currentLesson) || 0;
        if (selectedTest !== currentTest || completedLessons.has(currentLesson)) {
            return;
        }

        const test = lessons[currentLesson].tests[selectedTest];
        lessonExample.textContent = test.example || lessons[currentLesson].code;
        challengeLabel.textContent = `YOUR TEST ${selectedTest + 1} OF 3`;
        challengeTitle.textContent = test.title;
        challengeText.textContent = test.text;
        codeEditor.value = "";
        consoleOutput.textContent = `Exercise ${selectedTest + 1} is ready.`;
    });
});

resetButton.addEventListener("click", () => {
    codeEditor.value = "";
    consoleOutput.textContent = "Exercise cleared. Write the answer yourself.";
});

runButton.addEventListener("click", () => {
    const output = [];
    const originalLog = console.log;

    console.log = (...values) => {
        output.push(values.map((value) => String(value)).join(" "));
    };

    try {
        new Function(codeEditor.value)();
        if (completedLessons.has(currentLesson)) {
            consoleOutput.textContent = output.join("\n") || "Code ran successfully.";
            return;
        }

        const lesson = lessons[currentLesson];
        const testIndex = testIndexes.get(currentLesson) || 0;
        const test = lesson.tests[testIndex];
        const passed = test.validate(codeEditor.value, output);

        if (passed) {
            if (testIndex === lesson.tests.length - 1) {
                completedLessons.add(currentLesson);
                testIndexes.set(currentLesson, lesson.tests.length);
                challengeLabel.textContent = "ALL 3 TESTS PASSED";
                challengeTitle.textContent = "Lesson complete";
                challengeText.textContent = "You passed all 3 tests!";
                lessonStatus.textContent = "Completed";
                lessonStatus.classList.add("completed");
                nextButton.textContent = "Completed";
                consoleOutput.textContent = "Correct - all 3 tests passed!";
                updateExerciseButtons(currentLesson);
            } else {
                testIndexes.set(currentLesson, testIndex + 1);
                const nextTest = lesson.tests[testIndex + 1];
                lessonExample.textContent = nextTest.example || lesson.code;
                challengeLabel.textContent = `YOUR TEST ${testIndex + 2} OF 3`;
                challengeTitle.textContent = nextTest.title;
                challengeText.textContent = nextTest.text;
                lessonStatus.textContent = `Test ${testIndex + 2} ready`;
                lessonStatus.classList.remove("completed");
                codeEditor.value = "";
                consoleOutput.textContent = "Correct - write the answer for the next exercise.";
                updateExerciseButtons(currentLesson);
            }
        } else {
            lessonStatus.textContent = `Review example, then retry test ${testIndex + 1}`;
            lessonStatus.classList.remove("completed");
            codeEditor.value = "";
            consoleOutput.textContent = "Not quite. Review the lesson example and your learning note, then retry this same exercise.";
        }

        const percentage = completedLessons.size * 25;
        progressLabel.textContent = `${percentage}%`;
        progressFill.style.width = `${percentage}%`;
    } catch (error) {
        consoleOutput.textContent = `Error: ${error.message}`;
    } finally {
        console.log = originalLog;
    }
});

nextButton.addEventListener("click", () => {
    if (completedLessons.has(currentLesson)) {
        return;
    }

    const testIndex = testIndexes.get(currentLesson) || 0;
    const test = lessons[currentLesson].tests[testIndex];
    lessonExample.textContent = test.example || lessons[currentLesson].code;
    codeEditor.value = "";
    consoleOutput.textContent = "Study the example and learning note, then retry this same exercise.";
});

saveNoteButton.addEventListener("click", () => {
    const text = learningNote.value.trim();
    if (!text) {
        noteStatus.textContent = "Write a learning note before saving.";
        learningNote.focus();
        return;
    }

    const note = { text, rating: "review" };
    localStorage.setItem(`javascript-teacher-note-${currentLesson}`, JSON.stringify(note));
    savedNoteText.textContent = text;
    savedNoteCard.hidden = false;
    savedNoteCard.classList.remove("understood");
    noteStatus.textContent = "Saved - review this section.";
});

learningNote.addEventListener("input", () => {
    noteStatus.textContent = "Unsaved changes.";
});

understandButton.addEventListener("click", () => {
    const text = learningNote.value.trim();
    if (!text) {
        noteStatus.textContent = "Write and save a note first.";
        return;
    }

    const note = { text, rating: "understood" };
    localStorage.setItem(`javascript-teacher-note-${currentLesson}`, JSON.stringify(note));
    savedNoteText.textContent = text;
    savedNoteCard.hidden = false;
    savedNoteCard.classList.add("understood");
    noteStatus.textContent = "Saved - you understand this section.";
});

reviewButton.addEventListener("click", () => {
    const text = learningNote.value.trim();
    if (!text) {
        noteStatus.textContent = "Write and save a note first.";
        return;
    }

    const note = { text, rating: "review" };
    localStorage.setItem(`javascript-teacher-note-${currentLesson}`, JSON.stringify(note));
    savedNoteText.textContent = text;
    savedNoteCard.hidden = false;
    savedNoteCard.classList.remove("understood");
    noteStatus.textContent = "Saved - review this section.";
});

loadLesson("variables");
