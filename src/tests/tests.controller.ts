import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { TestsService } from './tests.service';
import { ResultsService } from '../results/results.service';  // ← ADD THIS IMPORT

@Controller()
export class TestsController {
  constructor(
    private readonly testsService: TestsService,
    private readonly resultsService: ResultsService,  // ← ADD THIS LINE
  ) {}

  @Get('tests/today')
  getTodaysTest() {
    return this.testsService.getTodaysTest();
  }

  @Post('submit/reading')
  async submitReading(@Body() body: { userId: string; answers: Record<string, any> }) {
    return this.testsService.scoreReading(body.userId, body.answers);
  }

  @Post('submit/listening')
  async submitListening(@Body() body: { userId: string; answers: Record<string, any> }) {
    return this.testsService.scoreListening(body.userId, body.answers);
  }

  @Post('submit/writing')
  async submitWriting(@Body() body: { userId: string; task1: string; task2: string }) {
    return this.testsService.scoreWriting(body.userId, body.task1, body.task2);
  }

  @Get('results/:userId')
  async getResults(@Param('userId') userId: string) {
    return this.resultsService.findByUserId(userId);
  }
}