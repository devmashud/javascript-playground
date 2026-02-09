const items = [
  { id: 1, price: 1200, category: "electronics" },
  { id: 2, price: 200,  category: "grocery" },
  { id: 3, price: 800,  category: "electronics" },
  { id: 4, price: 150,  category: "grocery" },
  { id: 5, price: 400,  category: "fashion" },
  { id: 6, price: "300", category: "fashion" }, // invalid price, ignore
  { id: 7, price: 50,  category: null },         // invalid category, ignore
];

function getCategoryTotals(items) {
  // Guard: valid array?
  if (!Array.isArray(items) || items.length === 0) {
    return {};
  }

  const result = items.reduce((total, item) => {
    // Validation: price must be number
    if (typeof item?.price !== "number") return total;

    // Validation: category must be string
    if (typeof item?.category !== "string") return total;

    const cat = item.category;

    // Dynamic key: add price to the category
    total[cat] = (total[cat] || 0) + item.price;

    return total;
  }, {});

  return result;
}

// Tests
console.log(getCategoryTotals(items));
// { electronics: 2000, grocery: 350, fashion: 400 }

console.log(getCategoryTotals([]));      // {}
console.log(getCategoryTotals(null));    // {}
console.log(getCategoryTotals([{ price: 100, category: 123 }])); // {}
