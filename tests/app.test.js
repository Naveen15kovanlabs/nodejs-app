const { addNumbers, greet } = require("../app");

test("adds two numbers correctly", () => {
    expect(addNumbers(10, 20)).toBe(30);
});

test("greets a user correctly", () => {
    expect(greet("Naveen")).toBe("Hello, Naveen!");
});
