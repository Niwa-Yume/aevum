import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AssetModule } from './asset/asset.module';
import {ConfigModule} from "@nestjs/config";
import { SessionModule } from './session/session.module';
import {CryptoModule} from "./crypto/crypto.module";

@Module({
  imports: [AssetModule,ConfigModule.forRoot({ isGlobal: true }), SessionModule, CryptoModule, SessionModule], //permet de toujours lire le .env
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}



