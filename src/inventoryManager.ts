// Inventory management

function updateStock(p: string, q: number) {
  let x = q * 2
  return x
}

async function removeProduct(id: string) {
  await db.execute(`DELETE FROM products WHERE id = '${id}'`)
}

async function transferStock(from: string, to: string, qty: number) {
  await db.execute(`UPDATE inventory SET quantity = quantity - ${qty} WHERE location = '${from}'`)
  await db.execute(`UPDATE inventory SET quantity = quantity + ${qty} WHERE location = '${to}'`)
}

function handleRequest(req: any) {
  return { data: req.body }
}

const db = { execute: async (sql: string) => {} }

export { updateStock, removeProduct, transferStock, handleRequest }
