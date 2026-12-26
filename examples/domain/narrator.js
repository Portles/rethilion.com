// Static Pages build. Use a Turkish voice on the device, or show the written guide.
export class Narrator {
  #epoch = 0;
  #utterance = null;
  busy = false;

  stop() {
    this.#epoch++;
    this.busy = false;
    if (this.#utterance) {
      this.#utterance = null;
      window.speechSynthesis?.cancel();
    }
  }

  start(_index, step, describe, onLine, onEnd, onFailure) {
    this.stop();
    const synth = window.speechSynthesis;
    const voice = synth?.getVoices().find((v) => v.localService && /^tr(?:[-_]|$)/i.test(v.lang));
    if (!voice || !window.SpeechSynthesisUtterance) return onFailure();

    this.busy = true;
    const epoch = this.#epoch;
    const queue = describe ? [step.speech, step.description] : [step.speech];
    const next = () => {
      if (epoch !== this.#epoch) return;
      this.#utterance = null;
      if (!queue.length) {
        this.busy = false;
        onEnd();
        return;
      }
      const line = queue.shift();
      const current = new SpeechSynthesisUtterance(line);
      current.voice = voice;
      current.lang = voice.lang;
      current.onstart = () => {
        if (epoch === this.#epoch) onLine(line);
      };
      current.onend = next;
      current.onerror = () => {
        if (epoch === this.#epoch) onFailure();
      };
      this.#utterance = current;
      synth.speak(current);
    };
    next();
  }
}
