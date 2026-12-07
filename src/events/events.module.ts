// import the Module decorator from NestJS.
import { Module } from '@nestjs/common';
// bring our two files into this module.
import { EventsController } from './events.controller';
import { EventsService } from './events.service';

@Module({
  controllers: [EventsController],
  providers: [EventsService]
})
export class EventsModule {}
