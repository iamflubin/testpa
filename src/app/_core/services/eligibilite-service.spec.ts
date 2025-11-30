import { TestBed } from '@angular/core/testing';

import { EligibiliteService } from './eligibilite-service';

describe('EligibiliteService', () => {
  let service: EligibiliteService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EligibiliteService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
