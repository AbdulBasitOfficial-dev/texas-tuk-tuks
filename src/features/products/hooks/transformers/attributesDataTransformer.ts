export type AttributesDto = {
    id: number;
    name: string;
    slug: string;
    type: string;
    order_by: string;
    has_archives: boolean;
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

export function transform(dto: AttributesDto) {
    return {value: dto.id, label: dto.name}
}