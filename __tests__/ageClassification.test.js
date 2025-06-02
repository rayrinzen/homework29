const ageClassification = require("../ageClassification");

describe("ageClassification", () => {
  test("should return null for negative age", () => {
    expect(ageClassification(-1)).toBeNull();
  });

  test("should return Дитинство for 0 <= age <= 24", () => {
    expect(ageClassification(0)).toBe("Дитинство");
    expect(ageClassification(1)).toBe("Дитинство");
    expect(ageClassification(24)).toBe("Дитинство");
  });

  test("should return Молодість for 24.01 <= age <= 44", () => {
    expect(ageClassification(24.01)).toBe("Молодість");
    expect(ageClassification(44)).toBe("Молодість");
  });

  test("should return Зрілість for 44.01 <= age <= 65", () => {
    expect(ageClassification(44.01)).toBe("Зрілість");
    expect(ageClassification(65)).toBe("Зрілість");
  });

  test("should return Старість for 65.1 <= age <= 75", () => {
    expect(ageClassification(65.1)).toBe("Старість");
    expect(ageClassification(75)).toBe("Старість");
  });

  test("should return Довголіття for 75.01 <= age <= 90", () => {
    expect(ageClassification(75.01)).toBe("Довголіття");
    expect(ageClassification(90)).toBe("Довголіття");
  });

  test("should return Рекорд for 90.01 <= age <= 122", () => {
    expect(ageClassification(90.01)).toBe("Рекорд");
    expect(ageClassification(122)).toBe("Рекорд");
  });

  test("should return null for age > 122", () => {
    expect(ageClassification(122.01)).toBeNull();
    expect(ageClassification(150)).toBeNull();
  });
});


