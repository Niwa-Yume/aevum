import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as crypto from 'crypto';

@Injectable()
export class CryptoService {
    private privateKey: string;
    private publicKey: string;

    constructor(private config: ConfigService) {
        // on lit les clés depuis le .env
        const privateKey = this.config.get<string>('ECDSA_PRIVATE_KEY');
        const publicKey = this.config.get<string>('ECDSA_PUBLIC_KEY');

        if (!privateKey || !publicKey) {
            throw new Error('Les clés ECDSA sont manquantes dans le .env');
        }

        this.privateKey = privateKey;
        this.publicKey = publicKey;
    }

    // Génère un nonce aléatoire
    generateNonce(): string {
        return crypto.randomBytes(32).toString('hex');
    }

    // Signe un nonce avec la clé privée
    sign(nonce: string): string {
        const sign = crypto.createSign('SHA256');
        sign.update(nonce);
        return sign.sign(this.privateKey, 'hex');
    }

    // Vérifie une signature avec la clé publique
    verify(nonce: string, signature: string): boolean {
        const verify = crypto.createVerify('SHA256');
        verify.update(nonce);
        return verify.verify(this.publicKey, signature, 'hex');
    }
}