import OrderStatus from "../OrderStatus"

function Orders({ orders }) {
  return (
    <div>
      {orders.map((order) => (
        <div key={order.orderId}>
          <h3>Состояние заказа №{order.orderId}</h3>
          <OrderStatus orderId={order.orderId} status={order.status} />
        </div>
      ))}
    </div>
  )
}
export default Orders
