function normalize(value) {
  return String(value ?? '').trim().toLocaleLowerCase();
}

export function getProductCategories(products) {
  return [
    ...new Set(
      products
        .map((product) => product.category?.trim())
        .filter(Boolean),
    ),
  ].sort((first, second) => first.localeCompare(second));
}

export function filterProducts(products, searchQuery, category) {
  const query = normalize(searchQuery);

  return products.filter((product) => {
    const matchesCategory =
      !category || product.category?.trim() === category;

    if (!matchesCategory) {
      return false;
    }

    if (!query) {
      return true;
    }

    const searchableText = [
      product.name,
      product.category,
      product.description,
      ...(product.specifications ?? []).flatMap(({ label, value }) => [
        label,
        value,
      ]),
    ]
      .filter(Boolean)
      .join(' ')
      .toLocaleLowerCase();

    return searchableText.includes(query);
  });
}
