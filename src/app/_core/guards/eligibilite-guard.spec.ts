import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { eligibiliteGuard } from './eligibilite-guard';

describe('eligibiliteGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) =>
    TestBed.runInInjectionContext(() => eligibiliteGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
