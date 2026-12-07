import {
  Controller,
  Get,
  Param,
  Query,
  Post,
  Body,
} from '@nestjs/common';
import { EventsService } from './events.service';
import { Event } from './interfaces/event.interface';

@Controller('events')
export class EventsController {
  constructor(private readonly eventsService: EventsService) {}

  @Get('upcoming')
  findUpcoming() {
    return this.eventsService.findUpcoming();
  }

  @Get()
  findAll(
    @Query()
    query: {
      category?: string;
      location?: string;
      isPublished?: string;
      sortBy?: string;
      order?: string;
      page?: string;
      limit?: string;
    },
  ) {
    return this.eventsService.findAll(query);
  }

  @Post()
  create(@Body() body: Omit<Event, 'id'>) {
    return this.eventsService.create(body);
  }

  @Get(':id/sessions')
  findEventSessions(@Param('id') id: string) {
    return this.eventsService.findEventSessions(id);
  }

  @Get(':id/sessions/:sessionId')
  findOneSession(
    @Param('id') id: string,
    @Param('sessionId') sessionId: string,
  ) {
    return this.eventsService.findOneSession(id, sessionId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.eventsService.findOne(id);
  }
}
