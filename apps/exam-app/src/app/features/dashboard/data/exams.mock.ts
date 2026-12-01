import { QUESTION_BANK } from './questions.mock';
import type { Exam } from '../models/exam.model';

export const MOCK_EXAMS: readonly Exam[] = [
  { id: 'html', title: 'HTML Exam', description: 'Build the backbone of the web with HTML. Learn semantic elements, accessible pages, forms and media, and the foundations of web development.', questionCount: QUESTION_BANK['html'].length, durationMinutes: 20 },
  { id: 'css', title: 'CSS Exam', description: 'Unlock the power of Cascading Style Sheets. From selectors and the box model to Flexbox, Grid, animations and responsive design, build a solid foundation in CSS.', questionCount: QUESTION_BANK['css'].length, durationMinutes: 20 },
  { id: 'javascript', title: 'JavaScript Exam', description: 'Bring your web pages to life with JavaScript, DOM manipulation, asynchronous programming and APIs.', questionCount: QUESTION_BANK['javascript'].length, durationMinutes: 20 },
  { id: 'react', title: 'React Exam', description: 'Build dynamic, component-based user interfaces with React, state, props and hooks.', questionCount: QUESTION_BANK['react'].length, durationMinutes: 20 },
  { id: 'angular', title: 'Angular Exam', description: 'Explore TypeScript, dependency injection, RxJS and scalable single-page applications.', questionCount: QUESTION_BANK['angular'].length, durationMinutes: 20 },
  { id: 'vue', title: 'Vue Exam', description: 'Discover Vue.js, reactive interfaces, the Composition API and Vue Router.', questionCount: QUESTION_BANK['vue'].length, durationMinutes: 20 },
];
