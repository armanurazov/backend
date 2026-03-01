import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Result } from './schemas/result.schema';

@Injectable()
export class ResultsService {
  constructor(
    @InjectModel(Result.name) private resultModel: Model<Result>,
  ) {}

  async updateReadingScore(userId: string, score: number) {
    await this.resultModel.updateOne(
      { userId },
      { $set: { readingRawScore: score } },
      { upsert: true }
    );
  }

  async updateListeningScore(userId: string, score: number) {
    await this.resultModel.updateOne(
      { userId },
      { $set: { listeningRawScore: score } },
      { upsert: true }
    );
  }

  async updateWriting(userId: string, band: number, feedback: string) {
    await this.resultModel.updateOne(
      { userId },
      { $set: { writingBand: band, details: { writingFeedback: feedback } } },
      { upsert: true }
    );
  }

  async findByUserId(userId: string) {
    return this.resultModel.findOne({ userId });
  }
}