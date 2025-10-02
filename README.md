1.What is JSX, and why is it used?
----------------------------------

**Ans:**

JSX stands for JavaScript XML, and it is a special syntax used in React to simplify building user interfaces. JSX allows us to write HTML-like code directly inside JavaScript, enabling to create UI components more efficiently. Although JSX looks like regularHTML, it’s actually a syntax extension for JavaScript.

JSX has several advantages over writing plain Javascript or creating React components. **Let’s talk about the advantages of JSX over plain Javascript:**

**JSX is concise and readable:** JSX allows us to write HTML-like syntax that is familiar and intuitive for web developers. It also reduces the amount of boilerplate code that we need to write for creating React elements.

**JSX is expressive and powerful:** JSX lets us use any valid JavaScript expression inside curly braces { }. This means that we can use variables, functions, loops, conditionals, and any other JavaScript features within our markup. This makes our code more dynamic and interactive.

**JSX is optimized for performance:** JSX is not executed by the browser, but by Babel, which transforms it into efficient JavaScript code. This means that JSX does not add any runtime overhead to our application, and it can benefit from the optimizations and features of modern JavaScript engines.

**JSX supports custom components:** JSX allows us to create and use our own custom components, as well as the built-in HTML elements. Custom components are also written in JSX syntax, and they can accept props (properties) and children (nested elements) as arguments. Custom components make our code more reusable and modular.

2\. What is the difference between State and Props?
---------------------------------------------------

**Ans:**

**PROPS:**

a.   The Data is passed from one component to another.

b.   It is Immutable (cannot be modified).

c.    Props can be used with state and functional components.

d.      Props are read-only.

**STATE:**

a.   The Data is passed within the componentonly.

b.   It is Mutable ( can be modified).

c.   The state can be used only with the state components/class component (Before 16.0).

d.    The state is both read and write.

3\. What is the useState hook, and how does it work?
----------------------------------------------------

**Ans:**

The **useState()** is a Hook that allows you to have state variables in functional components . so basically useState is the ability to encapsulate local state in a functional component. React has twotypes of components, one is class components which are ES6 classes that extend from React and the other is functional components. Class components a Component and can have state and lifecycle methods: class Message extends React.

The useState() hook works by handling and managing state in our applications. The useState() hook takes the first (initial) value of the state variable as its argument. The second value then sets your state, which is why it's always initiated as setState.

4\. How can you share state between components in React?
--------------------------------------------------------

**Ans:**

**Lift state up** where move the state to the nearest common parent and pass it as props.

**Props drilling** where pass state down through multiple components (can get messy).

**Context API** where hare state globally without drilling props.

**Custom Hooks**  where reuse state logic across components(often with Context).

**State management libraries**where use Redux, Zustand, etc. for large apps.

5\. How is event handling done in React?
----------------------------------------

**Ans:**

Events in React are triggered by user actions like clicking a button, typing into a form field, or submitting a form. React’s event system is based on the **SyntheticEvent** object, which is a cross-browser wrapper around the browser’s native event. This ensures consistent behavior across different browsers.

**Here’s a list of common events in React:**

**onClick:** Triggers when an element is clicked.

**onChange:** Triggers when the value of an input field changes.

**onSubmit:** Triggers when a form is submitted.

**onKeyDown:** Triggers when a key is pressed down.