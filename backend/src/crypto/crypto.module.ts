import { Module } from '@nestjs/common';
import { CryptoService } from './crypto.service';

@Module({
    providers: [CryptoService],
    exports: [CryptoService], // on l'exporte pour que Session puisse l'utiliser
})
export class CryptoModule {}