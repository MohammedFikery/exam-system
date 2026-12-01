# Dashboard UI integration pack

Extract into the repository root, not the apps directory. Review git diff before building.
Requires the previously implemented DiplomaCard, PageHeader, ListFooter, InfiniteScroll and Diploma model. Does not replace shared components or layout.

Routes: /dashboard/diplomas and /dashboard/diplomas/7/exams.
Mock only: no verified API contract. The seventh diploma uses a reused image as a placeholder. The six other images were extracted from page 12 of the supplied PDF. Only Frontend has sample exams. START displays an integration notice; quiz execution is outside this pack. Nested breadcrumb integration is pending because the pushed branch predates the local breadcrumb implementation. Account settings route is preserved from the pushed branch.

Run npx nx build exam-app and npx nx serve exam-app. Verify git diff, image loading, hover, navigation, back button, and end of list. No Angular build was executed in the packaging environment.

Deferred technical review: InfiniteScrollDirective after task acceptance.
