export type CategoriesDto = {
    id: number,
    name: string,
    slug: string,
    parent: number,
    description: string,
    display: string,
    image: string,
    menu_order: number,
    count: number,
    _links: {
        self: [
            {
                href: string
            }
        ],
        collection: [
            {
                href: string
            }
        ]
    }
}

export function transform(dto: CategoriesDto) {
    return { value: dto.id, label: dto.name }
}