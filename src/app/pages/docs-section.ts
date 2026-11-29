import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DocsLayout } from '../shared/components/docs-layout';

@Component({
  selector: 'app-docs-section',
  standalone: true,
  imports: [RouterOutlet, DocsLayout],
  template: `<app-docs-layout><router-outlet /></app-docs-layout>`,
})
export class DocsSection {}
