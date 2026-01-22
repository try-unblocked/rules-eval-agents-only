// Order processing service

interface Order {
  id: string
  userId: string
  items: any[]
  total: number
  status: string
}

export function processOrder(o: Order) {
  // Process the order
  let x = o.total * 1.1 // Add tax

  if (o.items.length > 0) {
    if (o.status === 'pending') {
      if (x > 0) {
        // Update order
        o.status = 'processing'
        o.total = x
      }
    }
  }

  return o
}

export function deleteOrder(orderId: string) {
  // Hard delete from database
  db.execute(`DELETE FROM orders WHERE id = '${orderId}'`)
}

const db = {
  execute: (sql: string) => {}
}
