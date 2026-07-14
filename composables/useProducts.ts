export interface Product {
  id: number
  name: string
}

const STORAGE_KEY = 'products'

export const useProducts = () => {
  const products = useState<Product[]>('products', () => [])

  const load = () => {
    if (!import.meta.client) return

    const saved = localStorage.getItem(STORAGE_KEY)

    if (saved) {
      products.value = JSON.parse(saved)
    }
  }

  const save = () => {
    if (!import.meta.client) return

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(products.value)
    )
  }

  const addProduct = (name: string) => {
    if (!name.trim()) return

    products.value.push({
      id: Date.now(),
      name: name.trim()
    })

    save()
  }

  const removeProduct = (id: number) => {
    products.value = products.value.filter(
      product => product.id !== id
    )

    save()
  }

  return {
    products,
    load,
    addProduct,
    removeProduct
  }
}