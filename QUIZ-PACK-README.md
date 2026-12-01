# Quiz UI integration
Extract at workspace root after dashboard-ui-pack.
Run npx nx build exam-app. Open /dashboard/diplomas/7/exams/css/questions.
Demo only: 5 CSS questions and 3 for each other frontend exam; card counts match. Timer 20 minutes. Unanswered counts as incorrect. Results in memory; refresh restarts. No backend grading, persistence, or route guard. Existing breadcrumb and layout untouched. Explore returns to exam list. Chart is SVG, no package.
