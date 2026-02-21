export class CreateAssetDto {
    brand: string;
    model: string;
    serial: string;
    year?: number;
    description?: string;
    ownerId: string;
}