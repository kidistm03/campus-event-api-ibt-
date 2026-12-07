
import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { Event } from './interfaces/event.interface';
import { Session } from './interfaces/session.interface';

@Injectable()
export class EventsService {
  private events: Event[] = [
    {
      id: 'evt-101',
      title: 'Technology Conference',
      description: 'A conference about modern technology.',
      location: 'Main Hall',
      eventDate: '2026-12-20T09:00:00.000Z',
      category: 'technology',
      isPublished: true,
    },
    {
      id: 'evt-102',
      title: 'AI Workshop',
      description: 'Learn the basics of artificial intelligence.',
      location: 'Engineering Block',
      eventDate: '2026-12-25T09:00:00.000Z',
      category: 'technology',
      isPublished: true,
    },
    {
      id: 'evt-103',
      title: 'Football Competition',
      description: 'Interdepartmental football competition.',
      location: 'University Stadium',
      eventDate: '2027-01-10T08:00:00.000Z',
      category: 'sports',
      isPublished: true,
    },
    {
      id: 'evt-104',
      title: 'Music Festival',
      description: 'A campus music and entertainment festival.',
      location: 'Main Campus',
      eventDate: '2027-01-15T10:00:00.000Z',
      category: 'entertainment',
      isPublished: false,
    },
    {
      id: 'evt-105',
      title: 'Programming Meetup',
      description: 'A meetup for student programmers.',
      location: 'Engineering Block',
      eventDate: '2026-12-01T09:00:00.000Z',
      category: 'technology',
      isPublished: true,
    },
  ];

  private sessions: Session[] = [
    {
      id: 'ses-201',
      eventId: 'evt-101',
      title: 'Opening Session',
      startsAt: '2026-12-20T09:00:00.000Z',
      endsAt: '2026-12-20T10:00:00.000Z',
      room: 'Room 101',
    },
    {
      id: 'ses-202',
      eventId: 'evt-101',
      title: 'Technology Discussion',
      startsAt: '2026-12-20T10:30:00.000Z',
      endsAt: '2026-12-20T12:00:00.000Z',
      room: 'Room 102',
    },
    {
      id: 'ses-203',
      eventId: 'evt-102',
      title: 'Introduction to AI',
      startsAt: '2026-12-25T09:00:00.000Z',
      endsAt: '2026-12-25T10:30:00.000Z',
      room: 'Lab 1',
    },
    {
      id: 'ses-204',
      eventId: 'evt-102',
      title: 'Practical AI Session',
      startsAt: '2026-12-25T11:00:00.000Z',
      endsAt: '2026-12-25T13:00:00.000Z',
      room: 'Lab 2',
    },
  ];

  findAll(
    filters: {
      category?: string;
      location?: string;
      isPublished?: string;
      sortBy?: string;
      order?: string;
      page?: string;
      limit?: string;
    } = {},
  ) {
    const {
      category,
      location,
      isPublished,
      sortBy = 'eventDate',
      order = 'asc',
      page = '1',
      limit = '5',
    } = filters;

    let filteredEvents = [...this.events];

    if (category) {
      filteredEvents = filteredEvents.filter(
        (event) => event.category === category,
      );
    }

    if (location) {
      filteredEvents = filteredEvents.filter(
        (event) => event.location === location,
      );
    }

    if (isPublished !== undefined) {
      if (!['true', 'false'].includes(isPublished)) {
        throw new BadRequestException(
          'isPublished must be true or false',
        );
      }

      filteredEvents = filteredEvents.filter(
        (event) => String(event.isPublished) === isPublished,
      );
    }

    if (!['eventDate', 'title'].includes(sortBy)) {
      throw new BadRequestException(
        'sortBy must be eventDate or title',
      );
    }

    if (!['asc', 'desc'].includes(order)) {
      throw new BadRequestException(
        'order must be asc or desc',
      );
    }

    const pageNumber = Number(page);
    const limitNumber = Number(limit);

    if (
      !Number.isInteger(pageNumber) ||
      !Number.isInteger(limitNumber) ||
      pageNumber < 1 ||
      limitNumber < 1
    ) {
      throw new BadRequestException(
        'page and limit must be positive integers',
      );
    }

    filteredEvents.sort((a, b) => {
      const comparison =
        sortBy === 'title'
          ? a.title.localeCompare(b.title)
          : new Date(a.eventDate).getTime() -
            new Date(b.eventDate).getTime();

      return order === 'asc' ? comparison : -comparison;
    });

    const total = filteredEvents.length;
    const offset = (pageNumber - 1) * limitNumber;
    const items = filteredEvents.slice(
      offset,
      offset + limitNumber,
    );

    return {
      items,
      total,
      page: pageNumber,
      limit: limitNumber,
      totalPages: Math.ceil(total / limitNumber),
    };
  }

  findUpcoming(): Event[] {
    const now = new Date();

    return this.events.filter(
      (event) => new Date(event.eventDate) > now,
    );
  }

  findOne(id: string): Event {
    const event = this.events.find((event) => event.id === id);

    if (!event) {
      throw new NotFoundException(`Event with ID ${id} not found`);
    }

    return event;
  }

  findEventSessions(eventId: string): Session[] {
    this.findOne(eventId);

    return this.sessions.filter(
      (session) => session.eventId === eventId,
    );
  }

  findOneSession(eventId: string, sessionId: string): Session {
    this.findOne(eventId);

    const session = this.sessions.find(
      (session) =>
        session.id === sessionId && session.eventId === eventId,
    );

    if (!session) {
      throw new NotFoundException(
        `Session with ID ${sessionId} not found for event ${eventId}`,
      );
    }

    return session;
  }

  create(data: Omit<Event, 'id'>): Event {
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
      throw new BadRequestException('Invalid event data');
    }

    const requiredStrings = [
      data.title,
      data.description,
      data.location,
      data.eventDate,
      data.category,
    ];

    if (
      requiredStrings.some(
        (value) => typeof value !== 'string' || value.trim() === '',
      )
    ) {
      throw new BadRequestException(
        'All event fields must be provided',
      );
    }

    if (typeof data.isPublished !== 'boolean') {
      throw new BadRequestException(
        'isPublished must be a boolean',
      );
    }

    if (Number.isNaN(new Date(data.eventDate).getTime())) {
      throw new BadRequestException('eventDate must be a valid date');
    }

    const newEvent: Event = {
      id: `evt-${101 + this.events.length}`,
      ...data,
    };

    this.events.push(newEvent);

    return newEvent;
  }
}
