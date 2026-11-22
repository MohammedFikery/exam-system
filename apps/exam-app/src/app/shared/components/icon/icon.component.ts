import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
} from "@angular/core";
import { LucideDynamicIcon } from "@lucide/angular";
import { APP_ICONS, type AppIconName } from "./icon.registry";

@Component({
  selector: "app-icon",
  standalone: true,
  imports: [LucideDynamicIcon],
  templateUrl: "./icon.component.html",
  styleUrl: "./icon.component.css",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IconComponent {
  readonly name = input.required<AppIconName>();
  readonly size = input<number>(24);
  readonly strokeWidth = input<number>(2);
  readonly color = input<string>("currentColor");
  readonly icon = computed(() => APP_ICONS[this.name()]);
}
