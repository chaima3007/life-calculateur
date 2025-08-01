const { calculateLifeStats } = require("../src/lifeCalculator");

test("calculates age and life stats correctly", () => {
    const stats = calculateLifeStats("2000-01-01");
    expect(stats.age).toBeGreaterThan(20);
    expect(stats.days).toBeGreaterThan(8000);
    expect(stats.weeks).toBeGreaterThan(1000);
});

test("throws error for invalid date", () => {
    expect(() => calculateLifeStats("invalid-date")).toThrow("Invalid date format");
});

test("throws error if birthdate is in the future", () => {
    const futureDate = new Date();
    futureDate.setFullYear(futureDate.getFullYear() + 1);
    expect(() => calculateLifeStats(futureDate.toISOString().split("T")[0])).toThrow("Birthdate cannot be in the future");
});
