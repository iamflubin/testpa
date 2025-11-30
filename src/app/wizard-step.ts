export interface WizardStep {
  next(): Promise<void>;
  previous(): Promise<void>;
}
