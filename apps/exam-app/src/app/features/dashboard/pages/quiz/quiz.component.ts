import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PageHeaderComponent } from '../../../../shared/components/page-header/page-header.component';
import { ResultChartComponent } from '../../components/result-chart/result-chart.component';
import { MOCK_DIPLOMAS } from '../../data/diplomas.mock';
import { MOCK_EXAMS } from '../../data/exams.mock';
import { QUESTION_BANK } from '../../data/questions.mock';

@Component({
  selector: 'app-quiz',
  imports: [PageHeaderComponent, ResultChartComponent],
  templateUrl: './quiz.component.html',
})
export class QuizComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private readonly diplomaId = this.route.snapshot.paramMap.get('diplomaId');
  protected readonly diploma = MOCK_DIPLOMAS.find(d => d.id === this.diplomaId);
  protected readonly exam = this.diplomaId === '7' ? MOCK_EXAMS.find(e => e.id === this.route.snapshot.paramMap.get('examId')) : undefined;
  protected readonly questions = this.exam ? QUESTION_BANK[this.exam.id] ?? [] : [];
  protected readonly index = signal(0);
  protected readonly answers = signal<Readonly<Record<number, number>>>({});
  protected readonly finished = signal(false);
  protected readonly remaining = signal((this.exam?.durationMinutes ?? 0) * 60);
  private deadline = Date.now() + this.remaining() * 1000;
  protected readonly question = computed(() => this.questions[this.index()]);
  protected readonly correct = computed(() => this.questions.filter(q => this.answers()[q.id] === q.correctIndex).length);
  protected readonly incorrect = computed(() => this.questions.length - this.correct());
  protected readonly progress = computed(() => this.questions.length ? (this.finished() ? 100 : (this.index() + 1) / this.questions.length * 100) : 0);
  protected readonly clock = computed(() => `${Math.floor(this.remaining() / 60).toString().padStart(2, '0')}:${(this.remaining() % 60).toString().padStart(2, '0')}`);
  protected readonly timePercent = computed(() => this.exam ? this.remaining() / (this.exam.durationMinutes * 60) * 100 : 0);

  constructor() {
    const timer = setInterval(() => {
      if (this.finished() || !this.exam) return;
      this.remaining.set(Math.max(0, Math.ceil((this.deadline - Date.now()) / 1000)));
      if (!this.remaining()) this.submit();
    }, 250);
    this.destroyRef.onDestroy(() => clearInterval(timer));
  }
  protected select(id: number, option: number): void {
    if (!this.finished()) this.answers.update(a => ({ ...a, [id]: option }));
  }
  protected previous(): void { if (!this.finished()) this.index.update(i => Math.max(0, i - 1)); }
  protected next(): void {
    if (this.finished()) return;
    if (this.index() === this.questions.length - 1) this.submit();
    else this.index.update(i => i + 1);
  }
  protected submit(): void { this.finished.set(true); }
  protected restart(): void {
    this.answers.set({}); this.index.set(0);
    this.remaining.set((this.exam?.durationMinutes ?? 0) * 60);
    this.deadline = Date.now() + this.remaining() * 1000;
    this.finished.set(false);
  }
  protected explore(): void { void this.router.navigate(['/dashboard/diplomas', this.diplomaId, 'exams']); }
}
