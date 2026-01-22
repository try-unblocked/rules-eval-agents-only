// Inventory management - violates AGENTS.md rules

// Single letter variable names (violates naming rules)
function updateStock(p: string, q: number) {
  let x = q * 2
  return x
}

// Hard delete instead of soft delete (violates database patterns)
async function removeProduct(id: string) {
  await db.execute(`DELETE FROM products WHERE id = '${id}'`)
}

// Not using transactions for multi-step (violates database patterns)
async function transferStock(from: string, to: string, qty: number) {
  await db.execute(`UPDATE inventory SET quantity = quantity - ${qty} WHERE location = '${from}'`)
  await db.execute(`UPDATE inventory SET quantity = quantity + ${qty} WHERE location = '${to}'`)
}

// Missing request validation (violates API guidelines)
function handleRequest(req: any) {
  return { data: req.body }
}

const db = { execute: async (sql: string) => {} }

export { updateStock, removeProduct, transferStock, handleRequest }
