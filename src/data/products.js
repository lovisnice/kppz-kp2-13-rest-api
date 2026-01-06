let products = [
  {
    id: 1,
    name: "Espresso",
    description: "Класичний еспресо",
    price: 50,
    category: "coffee",
    inStock: true,
    quantity: 20,
    createdBy: 1,
    createdAt: new Date().toISOString()
  },
  {
    id: 2,
    name: "Cappuccino",
    description: "Еспресо + молочна піна",
    price: 70,
    category: "coffee",
    inStock: true,
    quantity: 15,
    createdBy: 2,
    createdAt: new Date().toISOString()
  },
  {
    id: 3,
    name: "Latte",
    description: "М’який смак з молоком",
    price: 75,
    category: "coffee",
    inStock: true,
    quantity: 12,
    createdBy: 2,
    createdAt: new Date().toISOString()
  },
  {
    id: 4,
    name: "Tea",
    description: "Чай чорний",
    price: 40,
    category: "tea",
    inStock: true,
    quantity: 30,
    createdBy: 3,
    createdAt: new Date().toISOString()
  },
  {
    id: 5,
    name: "Croissant",
    description: "Свіжа випічка",
    price: 55,
    category: "food",
    inStock: false,
    quantity: 0,
    createdBy: 1,
    createdAt: new Date().toISOString()
  }
];

function findById(id) {
  return products.find((p) => p.id === Number(id));
}

function create(data) {
  const newProduct = {
    id: products.length ? Math.max(...products.map((p) => p.id)) + 1 : 1,
    name: data.name,
    description: data.description || "",
    price: Number(data.price),
    category: data.category || "other",
    inStock: Boolean(data.inStock ?? true),
    quantity: Number(data.quantity ?? 0),
    createdBy: Number(data.createdBy),
    createdAt: new Date().toISOString()
  };
  products.push(newProduct);
  return newProduct;
}

function update(id, patch) {
  const p = findById(id);
  if (!p) return null;

  Object.assign(p, {
    name: patch.name ?? p.name,
    description: patch.description ?? p.description,
    price: patch.price !== undefined ? Number(patch.price) : p.price,
    category: patch.category ?? p.category,
    inStock: patch.inStock !== undefined ? Boolean(patch.inStock) : p.inStock,
    quantity: patch.quantity !== undefined ? Number(patch.quantity) : p.quantity
  });

  return p;
}

function remove(id) {
  const before = products.length;
  products = products.filter((p) => p.id !== Number(id));
  return products.length !== before;
}

function getByUser(userId) {
  return products.filter((p) => p.createdBy === Number(userId));
}

function getAll(query) {
  const { category, q, sort, page = 1, limit = 10 } = query;

  let result = [...products];

  if (category) {
    result = result.filter((p) => p.category === category);
  }

  if (q) {
    const s = String(q).toLowerCase();
    result = result.filter(
      (p) =>
        p.name.toLowerCase().includes(s) ||
        p.description.toLowerCase().includes(s)
    );
  }

  if (sort) {
    // sort=price_asc | price_desc | name_asc | name_desc
    const [field, dir] = String(sort).split("_");
    result.sort((a, b) => {
      if (!(field in a)) return 0;
      if (a[field] < b[field]) return dir === "desc" ? 1 : -1;
      if (a[field] > b[field]) return dir === "desc" ? -1 : 1;
      return 0;
    });
  }

  const p = Number(page) || 1;
  const l = Number(limit) || 10;
  const start = (p - 1) * l;

  return {
    total: result.length,
    page: p,
    limit: l,
    items: result.slice(start, start + l)
  };
}

module.exports = {
  findById,
  create,
  update,
  remove,
  getByUser,
  getAll
};
