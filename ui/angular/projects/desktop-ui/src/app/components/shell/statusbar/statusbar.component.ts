import { Component, EventEmitter, inject, Input, OnInit, Output, ChangeDetectionStrategy } from '@angular/core';

import { AppStrings } from '@macro-deck/runtime';
import { TranslatePipe } from '@shared';
import { ProfileSelectorComponent } from '../../widgets';
import { NavigationService } from '../../../services';
import { ExternalLinkService } from '../../../services/external-link.service';
import { DeckLinkUpdateService } from '../../../services/decklink-update.service';

@Component({
  selector: 'app-statusbar',
  standalone: true,
  imports: [
    ProfileSelectorComponent,
    TranslatePipe,
  ],
  templateUrl: './statusbar.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./statusbar.component.scss']
})
export class StatusbarComponent implements OnInit {
  @Input() isSidebarCollapsed = false;
  @Input() isConnectionPanelOpen = false;
  @Output() toggleSidebar = new EventEmitter<void>();
  @Output() toggleConnectionPanel = new EventEmitter<void>();

  readonly isShell = !!window.macroDeckShell;
  readonly isMacOS = navigator.platform.toLowerCase().includes('mac');
  readonly isShellMacOS = this.isShell && this.isMacOS;
  protected readonly navigationService = inject(NavigationService);
  protected readonly updateService = inject(DeckLinkUpdateService);
  private readonly externalLinks = inject(ExternalLinkService);
  protected readonly appStrings = AppStrings;

  ngOnInit(): void {
    this.updateService.checkOnce();
  }

  protected openUpdateRelease(): void {
    const release = this.updateService.availableRelease();
    if (release) {
      this.externalLinks.open(release.downloadUrl);
    }
  }
}
