import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class TestCode extends Document {
  @Prop({ required: true, unique: true })
  code: string;

  @Prop({ expires: '24h' })  // Auto-expire after 24h
  createdAt: Date;
}

export const TestCodeSchema = SchemaFactory.createForClass(TestCode);