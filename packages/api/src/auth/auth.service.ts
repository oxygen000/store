import { Injectable } from '@nestjs/common';

@Injectable()
export class AuthService {
  // دالة تسجيل الدخول مؤقتة
  login(email: string, password: string) {
    if (email === 'admin@test.com' && password === '123456') {
      return { message: 'Login successful', token: 'dummy-token' };
    }
    return { message: 'Invalid credentials' };
  }

  // دالة تسجيل المستخدم
  register(email: string, password: string) {
    // هنا هتخزن المستخدم في الداتابيز (دلوقتي مجرد مثال)
    return { message: 'User registered successfully', email };
  }
}
