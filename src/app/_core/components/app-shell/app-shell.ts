import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ShellService } from '../../services/shell-service';
import { LoadingBar } from '../loading-bar/loading-bar';

@Component({
  selector: 'app-app-shell',
  imports: [RouterOutlet, LoadingBar],
  templateUrl: './app-shell.html',
  styleUrl: './app-shell.scss',
})
export class AppShell {
  protected readonly loadingBarVisible = inject(ShellService).loading;
}
