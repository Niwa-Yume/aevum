import { Module } from '@nestjs/common';
import { SessionController } from './session.controller';
import { SessionService } from './session.service';
import { PrismaModule } from '../../prisma/prisma.module';
import { CryptoModule } from '../crypto/crypto.module';

@Module({
    imports: [PrismaModule, CryptoModule],
    controllers: [SessionController],
    providers: [SessionService],
})
export class SessionModule {}