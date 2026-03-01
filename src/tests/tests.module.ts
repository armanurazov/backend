import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { TestsService } from './tests.service';
import { Test, TestSchema } from './schemas/test.schema';
import { TestsController } from './tests.controller';
import { ResultsModule } from '../results/results.module';  // ← ADD THIS IMPORT

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Test.name, schema: TestSchema }]),
    ResultsModule,  // ← ADD THIS LINE
  ],
  providers: [TestsService],
  exports: [TestsService],
  controllers: [TestsController],
})
export class TestsModule {}