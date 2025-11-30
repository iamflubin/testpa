import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { accesGuard } from './acces-guard';

describe('accesGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => accesGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
