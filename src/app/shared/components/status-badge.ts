import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CapabilityStatus, statusMeta } from '../../core/models/content.models';

@Component({
  selector: 'app-status-badge',
  standalone: true,
  imports: [CommonModule],
  template: `<span class="badge" [class]="meta.cssClass" [title]="meta.description">{{ meta.short }}</span>`,
})
export class StatusBadge {
  @Input({ required: true }) status!: CapabilityStatus;
  get meta() { return statusMeta(this.status); }
}
