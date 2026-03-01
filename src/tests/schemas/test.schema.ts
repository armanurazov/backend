import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type TestDocument = Test & Document;

@Schema({ timestamps: true })
export class Test {
  @Prop({ required: true, unique: true, index: true })
  date: string;   // '2026-02-28'  ← this is how we identify today's test

  @Prop({ type: Object, required: true })
  reading: {
    passages: Array<{
      title?: string;
      text: string;
      imageUrls?: string[];               // ["/static/images/passage1-q5.png", ...]
      questions: Array<{
        number: number;
        type: string;                     // "multiple_choice", "true_false_not_given", "short_answer", "matching_headings", etc.
        question: string;
        options?: string[];               // only for choice-based questions
        answer: string | string[];        // single correct answer or array of correct ones
      }>;
    }>;
  };

  @Prop({ type: Object, required: true })
  listening: {
    sections: Array<{
      sectionNumber: number;            // 1,2,3,4
      audioUrl: string;                 // "/static/audio/2026-02-28-section1.mp3"
      questions: Array<{
        number: number;
        type: string;
        question: string;
        options?: string[];
        answer: string | string[];
      }>;
    }>;
  };

  @Prop({ type: Object, required: true })
  writing: {
    task1: {
      type: string;                     // "bar_chart", "line_graph", "process", "letter", etc.
      prompt: string;
      imageUrl?: string;
      minWords: number;                 // 150
    };
    task2: {
      prompt: string;
      minWords: number;                 // 250
    };
  };
}

export const TestSchema = SchemaFactory.createForClass(Test);