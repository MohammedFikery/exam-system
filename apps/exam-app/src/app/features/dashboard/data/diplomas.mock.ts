import type { Diploma } from '../models/diploma.model';

export const MOCK_DIPLOMAS: readonly Diploma[] = [
  { id: '1', title: 'Flutter Development', description: 'Discover Flutter and build cross-platform mobile applications.', imageUrl: '/images/diplomas/flutter.jpg' },
  { id: '2', title: 'AI & ML Development', description: 'Explore the foundations and frontiers of Artificial Intelligence, from machine learning and neural networks to natural language processing and computer vision. Gain practical insight into how AI systems are built, trained, and deployed across industries.', imageUrl: '/images/diplomas/ai.jpg' },
  { id: '3', title: 'Back-End Web Development', description: 'Become a professional Back-End Developer.', imageUrl: '/images/diplomas/backend.jpg' },
  { id: '4', title: 'Data Analysis', description: 'Become a professional Data Scientist.', imageUrl: '/images/diplomas/data-analysis.jpg' },
  { id: '5', title: 'Software Testing', description: 'Become a professional Software Tester.', imageUrl: '/images/diplomas/software-testing.jpg' },
  { id: '6', title: 'Cyber Security', description: 'Become a professional Cyber Security Engineer.', imageUrl: '/images/diplomas/cyber-security.jpg' },
  { id: '7', title: 'Frontend Development', description: 'Build responsive and accessible web applications.', imageUrl: '/images/diplomas/backend.jpg' },
];
