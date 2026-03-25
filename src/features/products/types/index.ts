type Dimensions = {
    length: string
    width: string
    height: string
}

type InternalData = {
    id: number
    name: string
    slug: string
}

type Image = {
    id: number
    date_created: string
    date_created_gmt: string
    date_modified: string
    date_modified_gmt: string
    src: string
    name: string
    alt: string
}

type Attribute = {
    id: number
    name: string
    position: number
    visible: boolean
    variation: boolean
    options: string[]
}


export type TableItemType = {
    name: string
    type: string
    status: string
    featured: boolean
    description: string
    short_description: string
    sku: string
    price: string
    regular_price: string
    sale_price: string
    manage_stock: boolean
    stock_quantity: number
    stock_status: string
    backorders: string
    sold_individually: boolean
    weight: string
    dimensions: Dimensions
    reviews_allowed: boolean
    categories: InternalData[]
    tags: InternalData[]
    images: Image[]
    attributes: Attribute[]
    date_created: string;
    date_modified?: string;
}

export type ProductJSON = {
    name: string
    type: string
    status: string
    featured: boolean
    description: string
    short_description: string
    sku: string
    price: string
    regular_price: string
    sale_price: string
    manage_stock: boolean
    stock_quantity: number
    stock_status: string
    backorders: string
    sold_individually: boolean
    weight: string
    dimensions: Dimensions
    reviews_allowed: boolean
    categories: {id:number}[]
    tags: {id:number}[]
    images: {src:string}[]
}
