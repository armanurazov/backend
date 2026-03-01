import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema()
export class Result extends Document {
  @Prop({ required: true, index: true })
  userId: string;

  @Prop({ default: null })
  readingRawScore: number;

  @Prop({ default: null })
  listeningRawScore: number;

  @Prop({ default: null })
  writingBand: number;

  @Prop({ type: Object, default: {} })
  details: any;  // for extra info like feedback or per-question answers
}

export const ResultSchema = SchemaFactory.createForClass(Result);