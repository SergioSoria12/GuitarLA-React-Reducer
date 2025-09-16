export type Guitar = { // Puede ser type o interface, es lo mismo
    id: number
    name: string
    image: string
    description: string
    price: number
}

export type CartItem = Guitar & {
    quantity: number
}

