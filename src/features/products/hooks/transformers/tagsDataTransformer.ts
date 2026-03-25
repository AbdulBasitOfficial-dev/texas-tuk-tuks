export type TagsDto = {
    id: number;
    name: string;
    slug: string;
    description: string;
    count: number,
    _links: {
        self: [
            {
                href: string;
            }
        ],
        collection: [
            {
                href: string;
            }
        ]
    }
}

export function transform(dto: TagsDto) {
    return { value: dto.id, label: dto.name }
}