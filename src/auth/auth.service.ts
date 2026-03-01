import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { TestCode } from './schemas/code.schema';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel('TestCode') private codeModel: Model<TestCode>,
    private jwtService: JwtService,
  ) {}

  async validateAndLogin(name: string, id: string, code: string) {
    const validCode = await this.codeModel.findOne({ code });
    if (!validCode) throw new Error('Invalid or expired code');
    const payload = { name, id };  // Store name and unique ID in JWT
    return { access_token: this.jwtService.sign(payload) };
  }
}