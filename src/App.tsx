import { useMemo, useState } from 'react'
import Header from './conponent/Header'
import Pagination from './conponent/Panigation'
import type { Product, NewProductInput } from './types'
import ProductForm from './conponent/ProductForm'
import ProductTable from './conponent/ProductTable'

function App() {
  const [products, setProducts] = useState<Product[]>([
    { id: crypto.randomUUID(), name: 'Laptop Dell XPS 13', price: 29990000, inStock: true },
    { id: crypto.randomUUID(), name: 'Chuột Logitech MX Master 3S', price: 2490000, inStock: false },
    { id: crypto.randomUUID(), name: 'Bàn phím Keychron K6', price: 2190000, inStock: true },
  ])
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(3)
  const totalItems = products.length
  const handleAdd = (input: NewProductInput) => {
    setProducts((prev) => [
      { id: crypto.randomUUID(), ...input },
      ...prev,
    ])
    setCurrentPage(1)
  }
  const handleToggle = (id: string) => {
    setProducts((prev) => prev.map(p => p.id === id ? { ...p, inStock: !p.inStock } : p))
  }
  const handleDelete = (id: string) => {
    setProducts((prev) => prev.filter(p => p.id !== id))
  }
  useMemo(() => { }, [currentPage, pageSize])
  return (
    <div className="container">
      <Header />
      <ProductForm onAdd={handleAdd} />
      <ProductTable products={products} onToggle={handleToggle} onDelete={handleDelete} />
      <Pagination
        totalItems={totalItems}
        pageSize={pageSize}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        onPageSizeChange={setPageSize}
      />
    </div>
  )
}

export default App
