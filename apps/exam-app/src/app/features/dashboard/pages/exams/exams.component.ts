import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { PageHeaderComponent } from '../../../../shared/components/page-header/page-header.component';
import { ListFooterComponent } from '../../../../shared/components/list-footer/list-footer.component';
import { ExamCardComponent } from '../../components/exam-card/exam-card.component';
import { MOCK_DIPLOMAS } from '../../data/diplomas.mock';
import { MOCK_EXAMS } from '../../data/exams.mock';

@Component({
  selector: 'app-exams',
  imports: [PageHeaderComponent, ListFooterComponent, ExamCardComponent],
  templateUrl: './exams.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExamsComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly params = toSignal(this.route.paramMap, { initialValue: this.route.snapshot.paramMap });
  protected readonly diploma = computed(() => MOCK_DIPLOMAS.find(item => item.id === this.params().get('diplomaId')));
  protected readonly exams = computed(() => this.diploma()?.id === '7' ? MOCK_EXAMS : []);
  protected goBack(): void { void this.router.navigate(['/dashboard/diplomas']); }
  protected startExam(id: string): void { void this.router.navigate([id, 'questions'], { relativeTo: this.route }); }
}
