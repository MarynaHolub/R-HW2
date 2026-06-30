function ShoppingList({ products }) {
  if (!products || products.length === 0) {
    return <p>Список покупок пуст...</p>
  }
  return (
    <ul>
      {products.map((product) => (
        <li key={product.id}>
          {product.name} - {product.price}
        </li>
      ))}
    </ul>
  )
}
export default ShoppingList
