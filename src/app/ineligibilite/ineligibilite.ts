import { Component, computed, inject } from '@angular/core';
import { MotifIneligibilite } from '../_core/constants';
import { EligibiliteService } from '../_core/services/eligibilite-service';

@Component({
  selector: 'app-ineligibilite',
  imports: [],
  template: ` <p class="message-ineligibilite">{{ message() }}</p> `,
  styleUrl: './ineligibilite.scss',
})
export class Ineligibilite {
  private readonly motifIneligibilite = inject(EligibiliteService).motifIneligibilite;

  private readonly motifs: Record<MotifIneligibilite, string> = {
    AGE_INF_25: "Vous n'avez pas l'âge requis pour bénéficier de l'aide.",
    AGE_SUP_65: "Vous dépassez l'âge maximum pour bénéficier de l'aide.",
    RESIDENCE_FRANCE: 'Vous ne résidez pas en France.',
    STATUT_PROFESSIONNEL:
      "Votre situation professionnelle ne vous permet pas de bénéficier de l'aide.",
    SITUATION_LOGEMENT: "Votre situation de logement ne vous permet pas de bénéficier de l'aide.",
    RESSOURCES: "Vous n'avez pas suffisamment de ressources pour vous aider.",
  };

  protected readonly message = computed(() => {
    const motif = this.motifIneligibilite();
    return motif ? this.motifs[motif] : '';
  });
}
