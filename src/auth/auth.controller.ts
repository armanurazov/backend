import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post()
  async login(@Body() body: { name: string; id: string; code: string }) {
    return this.authService.validateAndLogin(body.name, body.id, body.code);
  }
}