import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Test, TestDocument } from './schemas/test.schema';
import { OpenAI } from 'openai';
import { ResultsService } from '../results/results.service';  // ← ADD THIS IMPORT

@Injectable()
export class TestsService {
  constructor(
    @InjectModel(Test.name) private testModel: Model<TestDocument>,
    private resultsService: ResultsService,  // ← ADD THIS LINE
  ) {}

  async getTodaysTest() {
    const today = new Date().toISOString().split('T')[0]; // '2026-02-28'
    return this.testModel.findOne({ date: today }).exec();
  }

  async scoreReading(userId: string, userAnswers: Record<string, string | string[]>) {
    const test = await this.getTodaysTest();
    if (!test) throw new Error('No test found for today');

    let correct = 0;
    test.reading.passages.forEach((passage, pIdx) => {
      passage.questions.forEach((q) => {
        const key = `${pIdx}-${q.number}`;
        const userAns = userAnswers[key];
        if (userAns == null) return;
        if (Array.isArray(q.answer)) {
          if (Array.isArray(userAns) && userAns.sort().join().toUpperCase() === q.answer.sort().join().toUpperCase()) correct++;
        } else if (typeof userAns === 'string' && userAns.toUpperCase() === (q.answer as string).toUpperCase()) {
          correct++;
        }
      });
    });

    await this.resultsService.updateReadingScore(userId, correct);
    return { readingRawScore: correct };
  }

  async scoreListening(userId: string, userAnswers: Record<string, string | string[]>) {
    const test = await this.getTodaysTest();
    if (!test) throw new Error('No test found for today');

    let correct = 0;
    test.listening.sections.forEach((section, sIdx) => {
      section.questions.forEach((q) => {
        const key = `${sIdx}-${q.number}`;
        const userAns = userAnswers[key];
        if (userAns == null) return;
        if (Array.isArray(q.answer)) {
          if (Array.isArray(userAns) && userAns.sort().join().toUpperCase() === q.answer.sort().join().toUpperCase()) correct++;
        } else if (typeof userAns === 'string' && userAns.toUpperCase() === (q.answer as string).toUpperCase()) {
          correct++;
        }
      });
    });

    await this.resultsService.updateListeningScore(userId, correct);
    return { listeningRawScore: correct };
  }

  async scoreWriting(userId: string, task1: string, task2: string) {
    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

    const prompt = `Rate this IELTS Writing strictly (bands 0-9 overall). Task 1: ${task1 || '(empty)'}. Task 2: ${task2 || '(empty)'}. Return only the band number first, then short explanation.`;

    try {
      const completion = await openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [{ role: 'user', content: prompt }],
        max_tokens: 150,
        temperature: 0.4,
      });

      const text = completion.choices[0]?.message?.content || '';
      const bandMatch = text.match(/(\d(\.\d)?)/);
      const band = bandMatch ? parseFloat(bandMatch[0]) : 0;

      await this.resultsService.updateWriting(userId, band, text);
      return { writingBand: band, feedback: text };
    } catch (err) {
      console.error(err);
      throw new Error('Writing evaluation failed');
    }
  }
}