export interface InvalidLogin {
  name: string;
  username: string;
  password: string;
  error: string;
}

export const invalidLogins: InvalidLogin[] = [
  { name: 'invalid username', username: 'wrongUser', password: 'Password123', error: 'Your username is invalid!' },
  { name: 'invalid password', username: 'student', password: 'wrongPass', error: 'Your password is invalid!' },
  { name: 'empty credentials', username: '', password: '', error: 'Your username is invalid!' },
];