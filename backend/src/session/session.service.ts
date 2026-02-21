import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CryptoService } from '../crypto/crypto.service';
import { CreateSessionDto } from './dto/create-session.dto';

@Injectable()
export class SessionService {
    constructor(
        private prisma: PrismaService,
        private crypto: CryptoService,
    ) {}

    async create(dto: CreateSessionDto) {
        // 1. Vérifie que la montre existe
        const asset = await this.prisma.asset.findUnique({
            where: { id: dto.assetId },
        });
        if (!asset) throw new NotFoundException('Montre introuvable');

        // 2. Génère un nonce aléatoire
        const nonce = this.crypto.generateNonce();

        // 3. Signe le nonce avec la clé privée
        const signature = this.crypto.sign(nonce);

        // 4. Calcule l'expiration : maintenant + 30 secondes
        const expiresAt = new Date(Date.now() + 30_000);

        // 5. Sauvegarde en base de données
        const session = await this.prisma.session.create({
            data: {
                assetId: dto.assetId,
                nonce,
                signature,
                expiresAt,
            },
        });

        // 6. Retourne l'URL qui sera encodée dans le QR code
        return {
            sessionId: session.id,
            verifyUrl: `http://localhost:3000/verify/${session.id}`,
            expiresAt: session.expiresAt,
        };
    }
}