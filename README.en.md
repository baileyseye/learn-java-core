# Learning Java: Road Map

**[Русский](README.MD)** · [English](README.en.md)

<p align="left">
  <a href="https://github.com/baileyseye/learn-java-core/actions/workflows/deploy-course.yml"><img src="https://github.com/baileyseye/learn-java-core/actions/workflows/deploy-course.yml/badge.svg" alt="CI"></a>
  <img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License: MIT">
  <img src="https://img.shields.io/badge/Java-21-orange?logo=openjdk&logoColor=white" alt="Java 21">
  <img src="https://img.shields.io/badge/demo-GitHub%20Pages-2ea44f?logo=github" alt="Demo">
</p>

## New course

The repository now contains a full course website built on **Astro Starlight**: 8 modules, 58 lessons, 93 Java files, exercises and self-checks.

**Website:** https://baileyseye.github.io/learn-java-core

<table>
  <tr>
    <td align="center" width="50%">
      <img src="screenshots/new-home.png" alt="Course home page" width="100%"><br>
      <b>Home</b> — the route, progress and nine cards: eight modules and “What’s next”
    </td>
    <td align="center" width="50%">
      <img src="screenshots/new-lesson.png" alt="HelloWorld lesson page" width="100%"><br>
      <b>Lesson</b> — goal, ideas, real code, practice and self-check
    </td>
  </tr>
</table>

Local run (Node 22 recommended; the build also works on Node 20, but npm warns about the version of a transitive dependency):

```bash
npm install
npm run dev
```

What’s inside:

- lessons with a goal, key ideas, real code snippets, expected output, practice and a quiz;
- interactive practice: an editor with Java highlighting, solution checking, draft saving, hints and a reference solution;
- progress in `localStorage` with export and import;
- documentation search (Pagefind), dark and light themes, mobile version;
- additional materials for every module;
- a “For the author” section: a file inventory and the route map.

### How it works

The Java sources stay in `src/main/java` and are the single source of truth. The `scripts/sync-course-data.mjs` script reads them, validates method references and line ranges, and generates `site/src/data/generated.json`. The `scripts/capture-outputs.mjs` script runs `main` and saves the real program output. Lesson metadata lives in `site/src/data/course.mjs` and `site/src/data/lessons/`.

Interactive practice is checked on the client: syntax, bracket balance, required constructs and similarity to the reference solution. Running the JVM fully in the browser requires a separate sandbox server, so the check is structural: it catches typical mistakes but does not execute code.

If a task requires several new actions at once, you can add `steps` to the practice in `site/src/data/practice.mjs` — short preparatory tasks before the main one. They are shown as tabs, have their own drafts and checks, and the lesson is marked as completed only after the main task:

```js
arrays: {
  steps: [
    {
      label: 'Шаг 1. Массив и вывод',
      task: 'Создай массив и выведи его через Arrays.toString.',
      starter: '...',
      solution: '...',
      expected: '[1, 2, 3]',
      check: { includes: [{ pattern: 'Arrays\\.toString', message: '...' }], minTokens: 2 }
    }
  ],
  mainLabel: 'Основная задача',
  starter: '...',
  expected: '...',
  check: { ... }
}
```

```bash
npm run dev          # local development
npm run sync         # rebuild data from the Java sources
npm run check:data   # verify that generated.json is up to date
npm run build        # production build into dist/
npm run capture      # refresh the expected program output (requires JDK 17+)
```

### Running the frontend from IntelliJ IDEA

The project ships shared Run Configurations (the `.run/` folder):

- **Frontend: dev** — runs `npm run dev` and the Astro dev server;
- **Frontend: build** — builds the production version into `dist/`.

Select `Frontend: dev` from the configuration list and press **Run** (`Shift+F10`). The site address appears in the console: `http://localhost:4321/learn-java-core/`.

If IntelliJ asks for a Node interpreter on the first run, point it to your local Node (for example, `C:\Program Files\nodejs\node.exe`). After that the setting is saved in the project and the run takes one click.

### Deployment

The `.github/workflows/deploy-course.yml` workflow builds the site and publishes `dist` to GitHub Pages. In the repository settings choose **Settings → Pages → Source: GitHub Actions**.

## Introduction
This is a roadmap for learning Java (core). Treat it only as a roadmap: after each topic you will still have to search and study further on your own.

## File Overview
1. **HelloWorld.java**
    - **Goal:** Demonstrates creating a basic class in Java with a `main` method that prints "Hello World" to the console.
    - **Key Concepts:**
        - Structure of a Java class.
        - The `main` method as the entry point.
        - Using the `System.out.println` function to print information.

2. **PrimitiveTypes.java**
    - **Goal:** Demonstrates the use of primitive data types in Java, such as `int`, `byte`, `short`, `long`, `float`, `double`, `boolean` and `char`.
    - **Key Concepts:**
        - Declaring and initializing variables.
        - Working with different data types and their ranges.
        - Conversion between primitive types.

3. **TypeConversion.java**
    - **Goal:** Demonstrates type conversion in Java, including narrowing and widening casts, as well as conversion between primitive types and strings.
    - **Key Concepts:**
        - Explicit and implicit type conversion.
        - Conversion between numeric types and strings.

4. **StringType.java**
    - **Goal:** Covers the `String` data type in Java, demonstrating operations such as concatenation, comparison and string methods.
    - **Key Concepts:**
        - String immutability.
        - Using the `substring`, `trim`, `replace` and `length` methods.
        - Comparing strings with `equals()` and `==`.

5. **IntArray.java**
    - **Goal:** Demonstrates working with arrays in Java, including basic operations, finding the minimum/maximum value and summing array elements.
    - **Key Concepts:**
        - Declaring and initializing arrays.
        - Using the methods of the `Arrays` class for comparison and array manipulation.

6. **IfElse.java**
    - **Goal:** Demonstrates conditional statements such as `if`, `else`, `else-if` and the ternary operator.
    - **Key Concepts:**
        - Using conditional statements to execute different code blocks depending on conditions.
        - Working with logical operators (`&&`, `||`, `!`).
        - Using the `switch` statement.

7. **For.java**
    - **Goal:** Demonstrates the use of the `for` loop, including the basic `for` loop, nested loops and the `for-each` loop.
    - **Key Concepts:**
        - Iterating over arrays and collections.
        - Implementing nested loops for tasks such as generating multiplication tables.

8. **While.java**
    - **Goal:** Demonstrates the use of `while` and `do-while` loops, explaining how to iterate based on conditions using these constructs.
    - **Key Concepts:**
        - Using `while` and `do-while` for iteration.
        - Using `break` and `continue` to control loop execution.

9. **Methods.java**
    - **Goal:** Covers creating and using methods in Java, including methods with parameters and return values.
    - **Key Concepts:**
        - Method signature and return types.
        - Overloading methods with different parameters.

10. **HelloObjects.java (Basic OOP)**
    - **Goal:** Introduces Java classes and objects, helping beginners understand how to create and work with objects.
    - **Key Concepts:**
        - Defining classes and creating objects.
        - Understanding fields, constructors and methods.

11. **Human.java (Advanced OOP)**
    - **Goal:** Demonstrates creating a `Human` class with attributes such as `name`, `age` and `alive`.
    - **Key Concepts:**
        - Using Lombok annotations to generate boilerplate code such as getters, setters and constructors.
        - Creating and manipulating objects.

12. **HumanService.java (Service Layer)**
    - **Goal:** Contains methods for creating and manipulating `Human` objects. This class acts as an intermediary between the `Human` class and the rest of the program logic.
    - **Key Concepts:**
        - Service methods for creating and updating objects.
        - Using constructors and getter/setter methods to manage objects.

---

<img referrerpolicy="no-referrer-when-downgrade" src="https://static.scarf.sh/a.png?x-pxid=56bf9c6b-8f73-4423-9e55-3036519937d4" />
